const GRAPH = 'https://graph.facebook.com/v27.0';
const FACEBOOK = 'https://www.facebook.com';
const ROOT = 'https://czexstqnkogfvqyjvatr.supabase.co/functions/v1/facebook-pages';
const CALLBACK = ROOT + '/callback';
const COOKIE = '__Host-store-fb-state';
const permissions = ['pages_show_list', 'pages_read_engagement', 'pages_manage_posts'];
function response(text, status = 200, extra = {}) {
  return new Response(text, {status, headers: {'Content-Type':'text/plain; charset=utf-8',
    'Cache-Control':'no-store', 'Referrer-Policy':'no-referrer', ...extra}});
}
const cookie = (state, age) => COOKIE+'='+state+'; Max-Age='+age+'; Path=/; HttpOnly; Secure; SameSite=Lax';
export function verifiedProof(job, post) {
  if (post.id !== job.post || post.from?.id !== job.page || post.is_published !== true ||
      !Number.isFinite(Date.parse(post.created_time))) return false;
  try {
    const u = new URL(post.permalink_url);
    return u.protocol==='https:' && ['www.facebook.com','facebook.com'].includes(u.hostname) && u.pathname!=='/';
  } catch { return false; }
}

export function handler(env, request = fetch) {
  async function json(url, init = {}) {
    const res = await request(url, {...init, redirect:'error', signal:AbortSignal.timeout(15000)});
    if (!res.ok) throw new Error('Remote request failed');
    return await res.json();
  }
  const bearer = token => ({Authorization:'Bearer '+token});
  function rpc(name, data={}) {
    const key=env('SUPABASE_SERVICE_ROLE_KEY');
    return json(env('SUPABASE_URL')+'/rest/v1/rpc/'+name,{method:'POST',
      headers:{...bearer(key),apikey:key,'Content-Type':'application/json'},body:JSON.stringify(data)});
  }
  // PostgREST returns an empty body for void RPCs.
  async function save(name, data) {
    const key=env('SUPABASE_SERVICE_ROLE_KEY');
    const res=await request(env('SUPABASE_URL')+'/rest/v1/rpc/'+name,{method:'POST',
      headers:{...bearer(key),apikey:key,'Content-Type':'application/json'},body:JSON.stringify(data),
      redirect:'error',signal:AbortSignal.timeout(15000)});
    if (!res.ok) throw new Error('Saving failed');
  }
  function exchange(params) {
    return json(GRAPH+'/oauth/access_token?'+new URLSearchParams({
      client_id:env('META_APP_ID'),client_secret:env('META_APP_SECRET'),...params}));
  }
  async function connect(code) {
    const short=await exchange({code,redirect_uri:CALLBACK});
    if (!short.access_token) throw new Error('Code exchange failed');
    const long=await exchange({grant_type:'fb_exchange_token',fb_exchange_token:short.access_token});
    if (!long.access_token) throw new Error('Token exchange failed');
    const headers=bearer(long.access_token);
    const granted=await json(GRAPH+'/me/permissions',{headers});
    if (!permissions.every(p=>granted.data?.some(g=>g.permission===p && g.status==='granted')))
      return response('Meta 尚未授予所需的主页读取和发帖权限。',403);
    const connected=[];
    let after;
    do {
      const params=new URLSearchParams({fields:'id,tasks,access_token',limit:'100'});
      if (after) params.set('after',after);
      const result=await json(GRAPH+'/me/accounts?'+params,{headers});
      for (const page of result.data) {
        if (!page.access_token || !page.tasks?.some(s=>['CREATE_CONTENT','PROFILE_PLUS_CREATE_CONTENT'].includes(s))) continue;
        const handle=await rpc('facebook_expected_handle',{p_page:page.id});
        if (!handle) continue;
        const self=await json(GRAPH+'/me?fields=id,username',{headers:bearer(page.access_token)});
        if (self.id!==page.id || self.username?.toLowerCase()!==handle.toLowerCase()) continue;
        await save('facebook_connect_page',{p_handle:handle,p_page:page.id,p_token:page.access_token});
        connected.push(handle);
      }
      const next=result.paging?.next ? result.paging?.cursors?.after : null;
      if (next && next===after) throw new Error('Pagination did not advance');
      after=next;
    } while (after);
    return response(connected.length?'本次已核实并连接：'+connected.join('、')+'。':'未找到匹配且可发布的主页。',connected.length?200:403,
      {'Set-Cookie':cookie('',0)});
  }
  async function tick() {
    for (const job of await rpc('facebook_pending_receipts')) {
      try {
        const post=await json(GRAPH+'/'+job.post+'?fields=id,from,is_published,permalink_url,created_time',{headers:bearer(job.token)});
        if (verifiedProof(job,post)) await save('facebook_confirm',{p_variant:job.variant,p_post:post.id,p_time:post.created_time,p_url:post.permalink_url});
      } catch { /* Keep the reservation for a read-only reconciliation. */ }
    }
    const job=await rpc('facebook_claim');
    if (!job) return response('idle');
    if (Date.now()<Date.parse(job.slot) || Date.now()>=Date.parse(job.slot)+60000) return response('slot closed; held');
    // Never retry a POST: the committed reservation blocks the page and shop even if the response is lost.
    const posted=await json(GRAPH+'/'+job.page+'/feed',{method:'POST',headers:bearer(job.token),
      body:new URLSearchParams({message:job.text,link:job.link,published:'true'})});
    if (!new RegExp('^'+job.page+'_[0-9]+$').test(posted.id)) throw new Error('Unverified receipt');
    await save('facebook_record_receipt',{p_variant:job.variant,p_post:posted.id});
    return response('receipt saved; verification pending');
  }
  return async req=>{
    const url=new URL(req.url);
    const path=url.pathname.split('/').pop();
    try {
      if (path==='tick' && req.method==='POST') {
        const key=env('SUPABASE_SERVICE_ROLE_KEY');
        if (!key || req.headers.get('Authorization')!=='Bearer '+key) return response('Forbidden',403);
        return await tick();
      }
      if (req.method!=='GET' || !['connect','callback','status'].includes(path)) return response('Not found',404);
      const configured=/^\d+$/.test(env('META_APP_ID')) && Boolean(env('META_APP_SECRET'));
      if (path==='status') return response(configured?'Meta application configured':'Meta application configuration pending');
      if (!configured) return response('等待配置 Meta 应用。',503);
      if (path==='connect') {
        const state=crypto.randomUUID()+crypto.randomUUID();
        const params=new URLSearchParams({client_id:env('META_APP_ID'),redirect_uri:CALLBACK,response_type:'code',state});
        if (env('META_LOGIN_CONFIG_ID')) params.set('config_id',env('META_LOGIN_CONFIG_ID'));
        else params.set('scope',permissions.join(','));
        return response('',302,{Location:FACEBOOK+'/v27.0/dialog/oauth?'+params,'Set-Cookie':cookie(state,600)});
      }
      const state=url.searchParams.get('state');
      const stored=req.headers.get('Cookie')?.split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);
      if (!state || state!==stored || !/^[0-9a-f-]{72}$/.test(state)) return response('授权会话无效，请重新开始。',400);
      if (!url.searchParams.get('code')) return response('本次未完成授权。',400,{'Set-Cookie':cookie('',0)});
      return await connect(url.searchParams.get('code'));
    } catch {
      return response('操作未能确认，请检查连接或云端回执。',502);
    }
  };
}
