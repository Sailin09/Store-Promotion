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

test('capture waits through cooldown, then attempts exactly one storefront on a main-document refusal', async () => {
  const {readFileSync} = await import('node:fs');
  const {runInNewContext} = await import('node:vm');
  const path = await import('node:path');
  const source = readFileSync(new URL('../scripts/capture-etsy-stock.cjs',import.meta.url),'utf8');
  const visits = [];
  const legacy = {status:'stopped',shop:'ChicDecorHK',reason:'HTTP 403'};
  let prior = [{...legacy,retry_not_before:new Date(Date.now()+60000).toISOString()}];
  let saved;
  const files = {
    mkdirSync() {}, existsSync() {return true;}, readdirSync() {return ['cloud-run-1-1.json'];},
    readFileSync(file) {
      if (file.includes('/stock/')) return JSON.stringify({final:{captured_at:new Date().toISOString()},
        stock:plan.map(row=>({...row,known_listing_ids:[]}))});
      if (file.includes('/prior/')) return JSON.stringify(prior);
      return '{}';
    },
    writeFileSync(file, data) {assert.equal(file,'etsy-evidence/report.json'); saved=JSON.parse(data);},
  };
  const frame = {};
  let onResponse;
  const page = {
    mainFrame:()=>frame, on(event,fn) {if(event==='response') onResponse=fn;}, async route() {},
    async goto(url) {
      visits.push(url);
      const response = {url:()=>url, status:()=>403, headers:()=>({}), request:()=>({
        isNavigationRequest:()=>true,frame:()=>frame,resourceType:()=>'document'})};
      onResponse(response);
      return response;
    },
  };
  const modules = {'node:fs':files,'node:path':path,'./etsy-storefront-order.cjs':order,
    'playwright-core':{chromium:{launch:async()=>({newPage:async()=>page,close:async()=>{}})}}};
  const run = () => runInNewContext(source,{require:id=>modules[id],URL,console:{log(){},error:assert.fail},
    process:{env:{RUNNER_TEMP:'/fixtures'}},setTimeout});
  await run();
  assert.deepEqual(visits,[]);
  assert.equal(saved.at(-1).retry_not_before,prior[0].retry_not_before);
  prior = [{...legacy,retry_not_before:new Date(Date.now()-1000).toISOString()}];
  await run();
  assert.deepEqual(visits,['https://www.etsy.com/shop/NngGoods']);
  assert.equal(saved[0].main_document,true);
  assert.equal(saved[0].shop,'NngGoods');
  assert.ok(Date.parse(saved[0].retry_not_before) >= Date.parse(saved[0].refused_at)+86400000);
  assert.deepEqual(saved.find(s=>s.status==='storefront_visits').shops,['ChicDecorHK','NngGoods']);
});
