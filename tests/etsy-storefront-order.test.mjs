import test from 'node:test';
import assert from 'node:assert/strict';
import order from '../scripts/etsy-storefront-order.cjs';
const {noteVisit, visitHistory, orderedRoutes} = order;
const plan = [['ChicDecorHK','P4'],['NngGoods','P5'],['PearlsTreasuresArt','P4'],
  ['NinaJiaStudio','P5'],['QuGifts','P4']].map(([shop,account]) => ({shop,account,usable:0}));

test('first eligible run after the legacy P4 refusal selects a P5 deficit', () => {
  const history = visitHistory([{status:'stopped',shop:'ChicDecorHK',reason:'HTTP 403'},
    {status:'cooldown'}, {status:'setup_failed',shop:'NngGoods'}]);
  assert.deepEqual(history, ['ChicDecorHK']);
  assert.equal(orderedRoutes(plan,history)[0].shop, 'NngGoods');
});

test('successive eligible runs rotate both accounts and shops, without consuming unvisited turns', () => {
  let history = [];
  const actual = [];
  for (let run = 0; run < 5; run++) {
    const first = orderedRoutes(plan,history)[0];
    actual.push(first.shop);
    noteVisit(history,first.shop);
    history = visitHistory([{status:'storefront_visits',shops:history}, {status:'cooldown'}]);
  }
  assert.deepEqual(actual,plan.map(row => row.shop));
});

test('empty shops precede low stock and only exact eligible routes enter the order', () => {
  const rows = [
    {...plan[0],usable:7}, {...plan[1],usable:2}, {...plan[2],account:'P5'},
    {...plan[3],usable:null}, plan[4],
  ];
  assert.deepEqual(orderedRoutes(rows, ['ChicDecorHK']).map(r=>r.shop), ['QuGifts','NngGoods']);
});

test('capture waits through cooldown, then attempts exactly one supplied listing on a main-document refusal', async () => {
  const {readFileSync} = await import('node:fs');
  const {runInNewContext} = await import('node:vm');
  const path = await import('node:path');
  const source = readFileSync(new URL('../scripts/capture-etsy-stock.cjs',import.meta.url),'utf8');
  const visits = [];
  const legacy = {status:'stopped',shop:'ChicDecorHK',reason:'HTTP 403'};
  let prior = [{...legacy,retry_not_before:new Date(Date.now()+60000).toISOString()}];
  let saved;
  let httpStatus = 403;
  const evidenceFiles = [];
  let leads = [
    {account:'P4',shop:'ChicDecorHK',id:'100',url:'https://www.etsy.com/listing/100/example'},
    {account:'P5',shop:'NngGoods',id:'101',url:'https://www.etsy.com/listing/101/example'},
  ];
  let knownIds = [];
  const files = {
    mkdirSync() {}, existsSync() {return true;}, readdirSync() {return ['cloud-run-1-1.json'];},
    readFileSync(file) {
      if (file.includes('/stock/')) return JSON.stringify({final:{captured_at:new Date().toISOString()},
        stock:plan.map(row=>({...row,known_listing_ids:knownIds}))});
      if (file.endsWith('listing-leads.json')) return JSON.stringify(leads);
      if (file.includes('/prior/')) return JSON.stringify(prior);
      return '{}';
    },
    writeFileSync(file, data) {
      if (file === 'etsy-evidence/report.json') saved=JSON.parse(data);
      else evidenceFiles.push(file);
    },
  };
  const frame = {};
  let onResponse;
  const page = {
    mainFrame:()=>frame, on(event,fn) {if(event==='response') onResponse=fn;}, async route() {},
    url:()=>visits.at(-1), locator:()=>({innerText:async()=>'Example listing',
      first:()=>({getAttribute:async()=>'https://example.invalid/test-image'})}),
    screenshot:async({path})=>evidenceFiles.push(path),
    async goto(url) {
      visits.push(url);
      const response = {url:()=>url, status:()=>httpStatus, ok:()=>httpStatus===200, headers:()=>({}), request:()=>({
        isNavigationRequest:()=>true,frame:()=>frame,resourceType:()=>'document'})};
      onResponse(response);
      return response;
    },
  };
  const modules = {'node:fs':files,'node:path':path,'./etsy-storefront-order.cjs':order,
    'playwright-core':{chromium:{launch:async()=>({newPage:async()=>page,close:async()=>{}})}}};
  const run = () => runInNewContext(source,{require:id=>modules[id],URL,console:{log(){},error:assert.fail},
    process:{env:{RUNNER_TEMP:'/fixtures'}},setTimeout:fn=>fn()});
  await run();
  assert.deepEqual(visits,[]);
  assert.equal(saved.at(-1).retry_not_before,prior[0].retry_not_before);
  prior = [{...legacy,retry_not_before:new Date(Date.now()-1000).toISOString()}];
  await run();
  assert.deepEqual(visits,['https://www.etsy.com/listing/101/example']);
  const refusal = saved.find(row=>row.status==='stopped');
  assert.equal(refusal.stage,'listing_navigation');
  assert.equal(refusal.main_document,true);
  assert.equal(refusal.shop,'NngGoods');
  assert.ok(Date.parse(refusal.retry_not_before) >= Date.parse(refusal.refused_at)+86400000);
  assert.deepEqual(saved.find(s=>s.status==='storefront_visits').shops,['ChicDecorHK','NngGoods']);
  knownIds = ['100','101'];
  await run();
  assert.equal(visits.length,1);
  assert.equal(saved.filter(row=>row.status==='no_new_listing_lead').length,5);
  httpStatus = 200;
  knownIds = ['100'];
  await run();
  assert.equal(saved.find(row=>row.id==='101').status,'awaiting_visual_and_seller_review');
  assert.deepEqual(evidenceFiles,['etsy-evidence/101.png','etsy-evidence/101.txt']);
  leads = [{...leads[0],id:'200',url:'https://www.etsy.com/listing/201/other'}];
  await assert.rejects(run(), /invalid_listing_leads/);
});
