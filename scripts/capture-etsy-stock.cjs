// Manual evidence capture only. A reviewer must inspect the saved listing and image before ingest.
const fs = require('node:fs');
const path = require('node:path');
const {noteVisit, visitHistory, orderedRoutes} = require('./etsy-storefront-order.cjs');
const out = 'etsy-evidence';
const base = 'operations/replenishment';
// The manifest contains discovery leads only. Reviewers verify the live seller and original image.
function listingId(raw) {
  if (typeof raw !== 'string') return null;
  try {
    const url = new URL(raw);
    if (url.origin !== 'https://www.etsy.com' || url.username || url.password || url.search || url.hash) return null;
    return url.pathname.match(/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?listing\/([1-9]\d*)(?:\/[a-z0-9-]*)?\/?$/)?.[1] || null;
  } catch {
    return null;
  }
}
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
  const history = visitHistory(prior);
  const results = [];
  const leads = JSON.parse(fs.readFileSync(path.join(base,'listing-leads.json')));
  if (!Array.isArray(leads) || !leads.every(lead => lead && typeof lead.id === 'string' &&
      listingId(lead.url) === lead.id && typeof lead.shop === 'string' && ['P4','P5'].includes(lead.account))) {
    throw Error('invalid_listing_leads');
  }
  if (new Set(leads.map(lead => lead.id)).size !== leads.length) throw Error('duplicate_listing_lead');
  const routes = orderedRoutes(plan, history);
  const work = [];
  for (const {shop,account} of routes) {
    const lead = leads.find(item => item.shop === shop && item.account === account && !known.has(item.id));
    if (lead) work.push(lead);
    else results.push({shop,account,status:'no_new_listing_lead'});
  }
  let sourceRequested = false;
  let browser;
  let blocked;
  let refusedResource;
  let sourceRetryAt = 0;
  let progress = {stage:'browser_setup'};
  try {
    if (!work.length) return;
    const { chromium } = require('playwright-core');
    browser = await chromium.launch({channel:'chrome',headless:true});
    const page = await browser.newPage();
    page.on('response',r=>{
      const host = new URL(r.url()).hostname;
      const request = r.request();
      let mainDocument = false;
      if (request.isNavigationRequest()) {
        try { mainDocument = request.frame() === page.mainFrame(); } catch { mainDocument = null; }
      }
      if (mainDocument) progress.main_document_status = r.status();
      if ((host === 'etsy.com' || host.endsWith('.etsy.com')) && [403,429].includes(r.status())) {
        const retryAfter=r.headers()['retry-after'];
        if (retryAfter) {
          const at=/^\d+$/.test(retryAfter)?Date.now()+Number(retryAfter)*1000:Date.parse(retryAfter);
          if (Number.isFinite(at)) sourceRetryAt=Math.max(sourceRetryAt,at);
        }
        if (blocked) return;
        blocked='HTTP '+r.status();
        refusedResource={...progress,host,http_status:r.status(),resource_type:request.resourceType(),
          navigation:request.isNavigationRequest(),main_document:mainDocument,refused_at:new Date().toISOString()};
      }
    });
    await page.route('**/*',route=>blocked ? route.abort() : route.continue());
    async function visit(url) {
      if (blocked) throw Error(blocked);
      progress.stage = 'listing_navigation';
      delete progress.main_document_status;
      noteVisit(history, progress.shop);
      sourceRequested = true;
      const response = await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000});
      if (response) progress.main_document_status = response.status();
      if (blocked) throw Error(blocked);
      progress.stage = 'listing_content';
      const body = await page.locator('body').innerText({timeout:10000});
      if (blocked) throw Error(blocked);
      if (/verify you are human|captcha|access denied|enable javascript and disable any ad blocker|security challenge/i.test(body)) {
        progress.challenge_detected = true;
        throw Error('access_or_challenge');
      }
      if ([404,410].includes(response?.status())) return null;
      if (!response?.ok()) throw Error('document_http_'+(response?.status()??'unavailable'));
      return body;
    }
    for (const {shop,account,id,url} of work) {
      if (blocked) throw Error(blocked);
      progress = {shop,account,listing_id:id,stage:'listing_navigation'};
      const body=await visit(url);
      if (body===null) {
        results.push({shop,id,url,status:'listing_unavailable',observed_at:new Date().toISOString()});
        known.add(id);
        await delay(12000);
        continue;
      }
      if (listingId(page.url().split(/[?#]/)[0]) !== id) {
        results.push({shop,account,id,url,status:'listing_identity_mismatch',observed_at:new Date().toISOString()});
        known.add(id);
        await delay(12000);
        continue;
      }
      progress.stage = 'listing_original_image';
      const image=await page.locator('meta[property="og:image"]').first().getAttribute('content',{timeout:5000});
      progress.stage = 'listing_screenshot';
      await page.screenshot({path:path.join(out,id+'.png')});
      progress.stage = 'save_evidence';
      fs.writeFileSync(path.join(out,id+'.txt'),body);
      if (blocked) throw Error(blocked);
      results.push({shop,id,url,final_url:page.url(),image,observed_at:new Date().toISOString(),status:'awaiting_visual_and_seller_review'});
      known.add(id);
      await delay(12000);
    }
    if (blocked) throw Error(blocked);
  } catch (e) {
    const retry=new Date(Math.max(Date.now()+86400000,sourceRetryAt)).toISOString();
    const reason = blocked || e.message.split('\n')[0];
    results.push({status:sourceRequested?'stopped':'setup_failed',source:'etsy_web',reason,...refusedResource,
      ...(!refusedResource ? progress : {}), ...(sourceRequested ? {retry_not_before:retry} : {})});
    process.exitCode=1;
  } finally {
    for (const row of results) if (row.id && row.observed_at) row.run_id = process.env.GITHUB_RUN_ID;
    if (history.length) results.push({status:'storefront_visits',shops:history});
    if (seen.size) results.push({status:'recent_observations',listings:[...seen.values()]});
    console.log(JSON.stringify(results.map(({description,materials,listings,...summary})=>summary)));
    fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(results,null,2));
    await browser?.close();
  }
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
