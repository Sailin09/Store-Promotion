import test from 'node:test';
import assert from 'node:assert/strict';
import {handler,verifiedProof} from '../supabase/functions/facebook-pages/pages.mjs';
const env=k=>({META_APP_ID:'1234',META_APP_SECRET:'fixture',SUPABASE_SERVICE_ROLE_KEY:'local-test'}[k]||'');
test('anonymous calls cannot publish and a forged callback cannot exchange a code',async()=>{
 const h=handler(env,()=>assert.fail('unexpected request'));
 assert.equal((await h(new Request('https://example.com/tick',{method:'POST'}))).status,403);
 assert.equal((await h(new Request('https://example.com/callback?state=no&code=no'))).status,400);
 const start=await h(new Request('https://example.com/connect'));
 assert.equal(new URL(start.headers.get('Location')).hostname,'www.facebook.com');
 assert.match(start.headers.get('Set-Cookie'),/HttpOnly; Secure; SameSite=Lax/);
});
test('publication proof requires the actual published post, owner, permalink and time',()=>{
 const job={post:'123_456',page:'123'};
 const proof={id:'123_456',from:{id:'123'},is_published:true,created_time:'2026-12-12T00:10:00Z',permalink_url:'https://www.facebook.com/example/posts/456'};
 assert.equal(verifiedProof(job,proof),true);
 for(const bad of [{from:{id:'456'}},{is_published:false},{id:'123_789'},{created_time:''},{permalink_url:'https://example.org/post'}])
  assert.equal(verifiedProof(job,{...proof,...bad}),false);
});
