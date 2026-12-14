import {spawnSync} from 'node:child_process';
import {readFileSync,writeFileSync,appendFileSync,mkdirSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

function sevenItemDeficit(route) {
 return Math.max(0, 7 - route.usable);
}

// Keep the downloadable evidence complete; GitHub issue bodies and comments are size-limited.
export function fitGithubReport(body, run, limit=64000) {
 if (body.length <= limit) return body;
 const notice = `较早的 Pin 明细见[本次运行的完整报告](${run})。\n`;
 const lines = body.split('\n');
 const reduced = lines.filter(line => !line.startsWith('- [Pin '));
 let length = reduced.join('\n').length + notice.length;
 if (length > limit) return notice + '完整的账号、库存和调度明细已保存到运行产物。';
 // Retain recent Pin rows in every account section while keeping room for metadata.
 const recent = new Set();
 for (let i = 0; i < lines.length; i++) {
  if (!lines[i].startsWith('- [Pin ')) continue;
  let end = i;
  while (end + 1 < lines.length && lines[end + 1].startsWith('- [Pin ')) end++;
  for (let j = end; j >= Math.max(i, end - 6); j--) {
   if (length + lines[j].length + 1 <= limit) {
    recent.add(j);
    length += lines[j].length + 1;
   }
  }
  i = end;
 }
 return notice + lines.filter((line, i) => !line.startsWith('- [Pin ') || recent.has(i)).join('\n');
}

export function renderReport(report, stock, recovery=[], coverage=null) {
 stock=stock.map(route=>({...route,deficit:sevenItemDeficit(route)}));
 const lines=['# Pinterest 云端运行报告',`核验时间：${report.captured_at}`,`发布基线：${report.baseline_at}，累计 ${report.baseline_total} 条。`,''];
 for(const a of report.accounts) {
  lines.push(`## ${a.account} · ${a.handle}`,`实际新增 ${a.pins.length} 条；累计 ${a.total} 条；待发布 ${a.ready} 条。`);
  if(!a.pins.length) lines.push('尚未确认新增 Pin；不能以工作流成功代替发布成功。');
  for(const p of a.pins) {
   const url=/^\d+$/.test(p.pin_id||'') ? `https://www.pinterest.com/pin/${p.pin_id}/` : null;
   lines.push(url ? `- [Pin ${p.pin_id}](${url}) · ${p.shop} · 商品 ${p.listing_id} · ${p.published_at}` : '- 发布记录缺少有效 Pin ID，链接未确认。');
  }
  for(const a1 of a.attempts) lines.push(`- 未完成尝试：${a1.queue_id}，${a1.state}，${a1.error||'无错误代码'}。`);
  lines.push('');
 }
 const deficit=stock.reduce((n,x)=>n+x.deficit,0);
 lines.push('## 素材库存',`${stock.length} 条店铺/账号路线，可用 ${stock.reduce((n,x)=>n+x.usable,0)} 条，按每店/账号路线 7 条目标计算，缺口 ${deficit} 条。`);
 for(const s of stock.filter(s=>s.deficit>0)) lines.push(`- ${s.shop} / ${s.account}：可用 ${s.usable}，待补 ${s.deficit}。`);
 lines.push('新品发现与图片核验由独立的 ChatGPT 云端补货任务负责；本报告仅检查库存和发布。定时任务配置及首次实际入库验证状态见 operations/replenishment/cloud-automation-audit-20261023.json；未经图片核验的商品不会入队。', '');
 lines.push('## 未来7天排程覆盖');
 if(!coverage||coverage.status!=='simulated') lines.push('无法核实：本次未能读取并模拟当前可用复核队列。');
 else {
  lines.push(`条件模拟时间：${coverage.as_of}；覆盖日期（北京时间）：${coverage.dates.join('、')}。期内已发布 ${coverage.actual_slots} 条，预计可排 ${coverage.scheduled_slots} 条；模拟为条件预测，不是发布承诺。`);
  for(const [account,x] of Object.entries(coverage.accounts)) lines.push(`- ${account}：预计覆盖 ${x.covered_days}/7 天，模拟可排 ${x.publish_slots} 条（${x.days.join('、')||'无'}）。`);
  for(const route of stock) {const x=coverage.shops.find(y=>y.account===route.account&&y.shop===route.shop);lines.push(`- 店铺 ${route.account} / ${route.shop}：实际 ${x?.actual_slots||0} 条、预计 ${x?.publish_slots||0} 条，覆盖 ${x?.days.length||0}/7 天；当前可用素材 ${route.usable}，目标缺口 ${route.deficit}。`);}
  lines.push(`同优先级与创建时间并列候选 ${coverage.ambiguous_tie_items} 条；并列顺序仅按固定名称顺序模拟。发布器仍会实时复核账号、图板和图片，调度延迟或核验变化会减少实际覆盖。`);
 }
 lines.push('', '## 调度与恢复');
 for(const s of report.scheduler) lines.push(`- 发布调度：${s.active?'启用':'停用'}，${s.schedule}。`);
 for(const r of report.requests.slice(0,10)) lines.push(`- ${r.requested_at}：HTTP ${r.http_status??'待完成'}，${r.outcome??'待完成'}，${r.reason??'无附加原因'}。`);
 for(const r of recovery) lines.push(`- ${r}`);
 lines.push('未知失败或结果不确定的发布尝试保留现场，不清除去重记录；需进一步排查的情况会在本报告保留。');
 return lines.join('\n')+'\n';
}

function sql(query) {
 const r=spawnSync('psql',['--dbname',process.env.SUPABASE_DB_URL,'-X','-Atq','-v','ON_ERROR_STOP=1'],{input:query,encoding:'utf8',timeout:60000});
 if(r.status!==0) throw new Error('Cloud report database query failed');
 return r.stdout.trim();
}
function runCoverage() {
 const r=spawnSync(process.execPath,['scripts/simulate-pinterest-coverage.mjs'],{encoding:'utf8',timeout:90000});
 if(r.status!==0)return {status:'unavailable'};
 for(const line of r.stdout.split(String.fromCharCode(10)).reverse()) if(line.startsWith('{')) { try{return JSON.parse(line)} catch {} }
 return {status:'unavailable'};
}
async function main() {
 const report=JSON.parse(sql('select public.pinterest_cloud_report();'));
 const stock=sql(readFileSync(new URL('./replenishment-plan.sql',import.meta.url),'utf8')).split('\n').filter(l=>l.startsWith('{')).map(l=>JSON.parse(l).replenishment_plan);
 let coverage=runCoverage();
 const recovery=[];
 const evening=process.env.REPORT_MODE==='evening';
 let reportDay=null;
 let snapshot=null;
 if(evening) {
  reportDay=sql("select to_char((now() at time zone 'Asia/Shanghai')::date - case when (now() at time zone 'Asia/Shanghai')::time < time '21:35' then 1 else 0 end, 'YYYY-MM-DD');");
  sql('select public.capture_pinterest_evening_report();');
  const reportKey=reportDay+'-evening';
  const raw=sql("select report from public.pinterest_cloud_reports where report_key='"+reportKey+"';");
  if(raw) snapshot=JSON.parse(raw);
  else recovery.push('数据库未找到 '+reportKey+' 定时快照；本报告改用 '+report.captured_at+' 的实时读取，不冒充 21:35 快照。');
  if(snapshot && !report.scheduler.some(s=>s.active && s.schedule==='*/5 * * * *')) {
   const result=spawnSync(process.execPath,['scripts/install-pinterest-scheduler.mjs'],{encoding:'utf8',timeout:120000});
   recovery.push(result.status===0?'已恢复发布调度，原有发布门槛保持不变。':'发布调度恢复失败，需要进一步排查。');
  }
  if(snapshot && report.accounts.some(a=>a.pins.length===0 || a.attempts.length>0)) {
   const result=spawnSync(process.execPath,['scripts/run-pinterest-publisher.mjs'],{encoding:'utf8',timeout:300000});
   const outcomes=result.stdout.split('\n').filter(l=>l.startsWith('{')).flatMap(l=>{try{return [JSON.parse(l)]}catch{return []}});
   recovery.push('执行一次受现有门槛保护的补偿检查：'+(result.status===0?'调用完成':'失败或结果不确定')+'。');
   for(const o of outcomes) recovery.push(JSON.stringify(o));
  }
 }
 const final=evening?JSON.parse(sql('select public.pinterest_cloud_report();')):report;
 if(evening&&snapshot&&recovery.length)coverage=runCoverage();
 let body=renderReport(snapshot||final,stock,recovery,coverage);
 if(snapshot) body+='\n---\n## 补偿检查后的实时结果\n'+renderReport(final,stock,[],coverage);
 let facebook=null;
 body+='\n## Facebook 主页（北京时间，昨日及今日）\n';
 try {
  facebook=JSON.parse(sql(readFileSync(new URL('./facebook-report.sql',import.meta.url),'utf8')));
  for(const page of facebook){
   const waiting = page.enabled ? '' : ` · 待授权草稿 ${page.awaiting_authorization} 条（其中复核有效 ${page.reviewed_waiting} 条）`;
   body+=`- ${page.handle} · ${page.slot} · ${page.enabled?'已连接':'等待授权'}${waiting} · 已核实 ${page.posts.length} 条 · 待核实 ${page.held} 条\n`;
   for(const post of page.posts) body+=`  - [${post.local_time} · ${post.id}](${post.url})\n`;
  }
 } catch { body+='Facebook 发布历史暂时无法核实。\n'; }
 const run=`https://github.com/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`;
 body+=`\n[本次云端运行](${run})\n`;
 mkdirSync('cloud-output',{recursive:true});
 writeFileSync('cloud-output/report.md',body);
 writeFileSync('cloud-output/report.json',JSON.stringify({snapshot,final,stock,recovery,coverage,facebook},null,2));
 if(process.env.GITHUB_STEP_SUMMARY)appendFileSync(process.env.GITHUB_STEP_SUMMARY,body);
 const title=evening?`Pinterest ${reportDay} 21:35 发布复核`:'Pinterest 云端库存与运行状态';
 const headers={Authorization:`Bearer ${process.env.GITHUB_TOKEN}`,Accept:'application/vnd.github+json','Content-Type':'application/json','X-GitHub-Api-Version':'2022-11-28'};
 const base=`https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/issues`;
 // Search all authors: Actions creates issues as github-actions[bot].
 const all=await fetch(base+'?state=all&per_page=100',{headers});
 if(!all.ok)throw new Error('Cannot read cloud report issue');
 const issue=(await all.json()).find(x=>x.title===title&&!x.pull_request);
 const deficit=stock.reduce((n,x)=>n+sevenItemDeficit(x),0);
 const marker=`<!-- stock-deficit:${deficit} -->`;
 body=fitGithubReport(body,run)+'\n'+marker+'\n';
 const response=await fetch(issue?`${base}/${issue.number}`:base,{method:issue?'PATCH':'POST',headers,body:JSON.stringify({title,body,state:'open'})});
 if(!response.ok)throw new Error('Cannot save cloud report issue');
 const saved=await response.json();console.log(JSON.stringify({report_url:saved.html_url,mode:process.env.REPORT_MODE,deficit:stock.reduce((n,x)=>n+sevenItemDeficit(x),0)}));
 if(issue && !evening && deficit>0 && !issue.body?.includes(marker)) {
  const notification=await fetch(`${base}/${saved.number}/comments`,{method:'POST',headers,body:JSON.stringify({body:`库存缺口变为 ${deficit} 条，需要补充已核验素材。\n\n${body}`})});
  if(!notification.ok)throw new Error('Cannot notify stock deficit');
 }
 if(evening&&final.accounts.some(a=>a.pins.length===0||a.attempts.some(t=>['failed','uncertain'].includes(t.state))))process.exitCode=1;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href) main().catch(()=>{console.error('Cloud report failed; inspect workflow steps. No credentials logged.');process.exitCode=1;});
