const test = require('node:test');
const assert = require('node:assert/strict');
const {captureApi,shopConnections,readApi} = require('./capture-etsy-api.cjs');
const config = shopConnections('{"Example":{"shop_id":"12","keystring":"demo","shared_secret":"test"}}');
const route = {shop:'Example', account:'P4', usable:0};
const listing = {shop_id:12,listing_id:34,state:'active',quantity:2,title:'Test listing',
  url:'https://www.etsy.com/listing/34/test',images:[{listing_id:34,rank:1,url_fullxfull:'https://i.etsystatic.com/test.jpg'}]};
async function run(change={}, seller={shop_id:12,shop_name:'Example'}, known=new Set()) {
  const calls=[], results=[];
  await captureApi([route,{...route,shop:'Unconnected'}],known,config,results,async path=>{
    calls.push(path);
    if (path==='shops/12') return seller;
    if (path==='shops/12/listings/active?limit=100') return {results:[listing]};
    assert.equal(path,'listings/34?includes=Images');
    return {...listing,...change};
  },async()=>{});
  return {calls,results};
}
test('authorized exact shop and listing, original image, pending human review',async()=>{
  const {results,calls}=await run();assert.equal(calls.length,3);
  assert.equal(results[0].image,listing.images[0].url_fullxfull);
  assert.equal(results[0].visual_verified,false);
  assert.equal(results[0].status,'awaiting_visual_and_seller_review');
});
test('closed on wrong shop or listing, invalid URL, missing original, or no stock',async()=>{
  assert.equal((await run({}, {shop_id:13,shop_name:'Other'})).calls.length,1);
  for(const change of [{quantity:0},{listing_id:35},{state:'inactive'},{shop_id:99},{images:[]},{url:'https://www.etsy.com/listing/345/x'}]) {
    assert.equal((await run(change)).results[0].status,'insufficient_listing_evidence');
  }
  assert.equal((await run({},undefined,new Set(['34']))).calls.length,2);
});
test('authorization errors cannot switch shops or methods and Retry-After is retained',async(t)=>{
  let count=0;
  t.mock.method(global,'fetch',async(url,options)=>{
    count++; assert.ok(url.startsWith('https://api.etsy.com/v3/application/'));
    assert.equal(options.redirect,'error');
    return new Response('',{status:403,headers:{'retry-after':'172800'}});
  });
  await assert.rejects(captureApi([route,{...route,account:'P5'}],new Set(),config,[],readApi,async()=>{}),
    err=>err.message==='Etsy Open API HTTP 403' && err.retryAt>Date.now()+86400000);
  assert.equal(count,1);
});
test('malformed stored configuration fails without logging secret values',()=>{
  assert.throws(()=>shopConnections('do-not-print'),/^Error: invalid_etsy_shop_connections$/);
});
