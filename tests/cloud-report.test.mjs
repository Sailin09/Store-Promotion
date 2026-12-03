import test from 'node:test';
import assert from 'node:assert/strict';
import {renderReport,fitGithubReport} from '../scripts/cloud-report.mjs';
const base={captured_at:'2026-10-23T13:35:00Z',baseline_at:'2026-10-23T06:45:08Z',baseline_total:62,accounts:[{account:'P1',handle:'icyndizhang',total:19,ready:55,pins:[{pin_id:'123',url:'https://wrong.example',shop:'Chtte',listing_id:'444',published_at:'2026-10-23T13:00:00Z'}],attempts:[]}],scheduler:[],requests:[]};
test('reports durable Pin IDs as canonical links and real deficits',()=>{
 const result=renderReport(base,[{shop:'Chtte',account:'P3',usable:1,deficit:2}]);
 assert.match(result,/https:\/\/www.pinterest.com\/pin\/123\//);
 assert.doesNotMatch(result,/wrong.example/);
 assert.match(result,/缺口 6 条/);
});
test('idle without real pins never reports success',()=>{
 const result=renderReport({...base,accounts:[{...base.accounts[0],pins:[],attempts:[{queue_id:'q',state:'uncertain',error:'timeout'}]}],requests:[{requested_at:'now',http_status:200,outcome:'idle'}]},[]);
 assert.match(result,/尚未确认新增 Pin/);assert.match(result,/uncertain/);assert.match(result,/idle/);
});

test('oversize issue keeps recent Pins, account totals and run evidence within the limit',()=>{
 const run='https://github.com/example/repo/actions/runs/123';
 const pins=Array.from({length:700},(_,i)=>({...base.accounts[0].pins[0],pin_id:String(i+1)}));
 const section=renderReport({...base,accounts:[{...base.accounts[0],pins}]},[]);
 const full=section+'\n'+section;
 const compact=fitGithubReport(full,run);
 assert.ok(compact.length<=64000);
 assert.equal(compact.split('实际新增 700 条').length,3);
 assert.ok(compact.includes('/pin/700/'));
 assert.ok(!compact.includes('/pin/1/'));
 assert.ok(compact.includes(run));
 assert.equal(fitGithubReport('short',run),'short');
});
