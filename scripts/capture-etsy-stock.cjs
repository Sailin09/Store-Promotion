// Manual evidence capture only. A reviewer must inspect the saved listing and image before ingest.
const { captureApi, shopConnections, readApi } = require('./capture-etsy-api.cjs');
const fs = require('node:fs');
const path = require('node:path');
const out = 'etsy-evidence';
const base = 'operations/replenishment';
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
async function main() {
  fs.mkdirSync(out,{recursive:true});
  const latest = fs.readdirSync(base).filter(f=>/^cloud-run-\d+-\d+\.json$/.test(f)).sort().pop();
  const record = JSON.parse(fs.readFileSync(path.join(base,latest)));
  const stock = JSON.parse(fs.readFileSync(path.join(process.env.RUNNER_TEMP,'stock','report.json')));
  const plan = stock.stock;
  const age = Date.now() - Date.parse(stock.final?.captured_at);
  if (!Array.isArray(plan) || !plan.length || !Number.isFinite(age) || age < 0 || age > 86400000 ||
      !plan.every(row => Array.isArray(row.known_listing_ids))) throw Error('fresh_plan_required');
  const priorFile = path.join(process.env.RUNNER_TEMP,'prior','report.json');
  const prior = fs.existsSync(priorFile) ? JSON.parse(fs.readFileSync(priorFile)) : [];
  const cooldowns = [...prior.map(row=>row.retry_not_before), record.discovery?.prior_etsy_cooldown?.retry_not_before,
    record.discovery?.retry_not_before, record.etsy_access?.retry_not_before,record.discovery?.etsy_retry_not_before,record.retry_not_before].filter(x=>x!=null);
  if (cooldowns.some(x => !Number.isFinite(Date.parse(x)))) throw Error('invalid_retry_not_before');
  const retryAt = cooldowns.sort((a,b) => Date.parse(b)-Date.parse(a))[0];
  if (retryAt != null) {
    const cutoff = Date.parse(retryAt);
    if (!Number.isFinite(cutoff)) throw Error('invalid_retry_not_before');
    if (Date.now() < cutoff) {
      const report = [...prior.filter(row=>row.status!=='cooldown'), {status:'cooldown',retry_not_before:retryAt}];
      fs.writeFileSync(path.join(out,'report.json'), JSON.stringify(report,null,2));
      console.log(JSON.stringify(report));
      return;
    }
  }
  const known = new Set(plan.flatMap(r=>r.known_listing_ids.map(String)));
  const seen = new Map();
  for (const row of prior) {
    const records = row.status === 'recent_observations' ? row.listings : [row];
    for (const item of records) {
      if (!/^\d+$/.test(item.id) || !item.observed_at ||
          Date.parse(item.observed_at) < Date.now() - 30 * 86400000 || !Number.isFinite(Date.parse(item.observed_at))) continue;
      known.add(String(item.id));
      seen.set(String(item.id), {id:String(item.id), observed_at:item.observed_at, run_id:item.run_id});
    }
  }
  const results = [];
  let sourceRequested = false;
  let browser;
  let blocked;
  let refusedResource;
  let sourceRetryAt = 0;
  try {
    if (process.env.ETSY_SHOP_CONNECTIONS) {
      const connections = shopConnections(process.env.ETSY_SHOP_CONNECTIONS);
      await captureApi(plan,known,connections,results, async (path, config) => {
        sourceRequested = true;
        return readApi(path,config);
      });
      return;
    }
    const { chromium } = require('playwright-core');
    browser = await chromium.launch({channel:'chrome',headless:true});
    const page = await browser.newPage();
    page.on('response',r=>{
      const host = new URL(r.url()).hostname;
      if ((host === 'etsy.com' || host.endsWith('.etsy.com')) && [403,429].includes(r.status())) {
        const retryAfter=r.headers()['retry-after'];
        if (retryAfter) {
          const at=/^\d+$/.test(retryAfter)?Date.now()+Number(retryAfter)*1000:Date.parse(retryAfter);
          if (Number.isFinite(at)) sourceRetryAt=Math.max(sourceRetryAt,at);
        }
        if (blocked) return;
        blocked='HTTP '+r.status();
        refusedResource={host,resource_type:r.request().resourceType(),navigation:r.request().isNavigationRequest()};
      }
    });
    await page.route('**/*',route=>blocked ? route.abort() : route.continue());
    async function visit(url, listing=false) {
      if (blocked) throw Error(blocked);
      sourceRequested = true;
      const response = await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000});
      const body = await page.locator('body').innerText({timeout:10000});
      if (blocked || /verify you are human|captcha|access denied|enable javascript and disable any ad blocker|security challenge/i.test(body)) throw Error(blocked||'access_or_challenge');
      if (listing && [404,410].includes(response?.status())) return null;
      if (!response?.ok()) throw Error('document_http_'+(response?.status()??'unavailable'));
      return body;
    }
    for (const shop of ['ChicDecorHK','NngGoods','PearlsTreasuresArt','NinaJiaStudio','QuGifts']) {
      const route = plan.find(r=>r.shop===shop && ['P4','P5'].includes(r.account));
      if (!route || route.usable>=7) continue;
      await visit('https://www.etsy.com/shop/'+shop);
      const links=await page.locator('a[href*="/listing/"]').evaluateAll(nodes=>nodes.map(n=>n.href));
      const candidate=links.map(x=>new URL(x)).find(x=>x.hostname==='www.etsy.com' && /^\/listing\/\d+\//.test(x.pathname) && !known.has(x.pathname.split('/')[2]));
      if (!candidate) {results.push({shop,status:'no_candidate'});continue;}
      await delay(12000);
      const url=candidate.origin+candidate.pathname;
      const id=candidate.pathname.split('/')[2];
      const body=await visit(url,true);
      if (body===null) {
        results.push({shop,id,url,status:'listing_unavailable',observed_at:new Date().toISOString()});
        known.add(id);
        await delay(12000);
        continue;
      }
      const image=await page.locator('meta[property="og:image"]').first().getAttribute('content',{timeout:5000});
      await page.screenshot({path:path.join(out,id+'.png')});
      fs.writeFileSync(path.join(out,id+'.txt'),body);
      if (blocked) throw Error(blocked);
      results.push({shop,id,url,final_url:page.url(),image,observed_at:new Date().toISOString(),status:'awaiting_visual_and_seller_review'});
      known.add(id);
      await delay(12000);
    }
    if (blocked) throw Error(blocked);
  } catch (e) {
    const retry=new Date(Math.max(Date.now()+86400000,sourceRetryAt,Number.isFinite(e.retryAt)?e.retryAt:0)).toISOString();
    const source=process.env.ETSY_SHOP_CONNECTIONS?'etsy_open_api':'etsy_web';
    const reason = source === 'etsy_open_api' ? (/^(Etsy Open API HTTP \d{3}|invalid_etsy_shop_connections|invalid_api_listing_page|unexpected_api_response)$/.test(e.message) ? e.message : 'api_read_failed') : (blocked || e.message.split('\n')[0]);
    results.push({status:sourceRequested?'stopped':'setup_failed',source,reason,...refusedResource,
      ...(sourceRequested ? {retry_not_before:retry} : {})});
    process.exitCode=1;
  } finally {
    for (const row of results) if (row.id && row.observed_at) row.run_id = process.env.GITHUB_RUN_ID;
    if (seen.size) results.push({status:'recent_observations',listings:[...seen.values()]});
    console.log(JSON.stringify(results.map(({description,materials,listings,...summary})=>summary)));
    fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(results,null,2));
    await browser?.close();
  }
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
