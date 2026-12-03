// Read public listing metadata only for explicitly configured, approved shop connections.
const { setTimeout: sleep } = require('node:timers/promises');

function shopConnections(raw) {
  let connections;
  try { connections = JSON.parse(raw); } catch { throw Error('invalid_etsy_shop_connections'); }
  if (!connections || Array.isArray(connections) || typeof connections !== 'object' ||
      !Object.keys(connections).length) throw Error('invalid_etsy_shop_connections');
  for (const config of Object.values(connections)) {
    if (!config || !/^[1-9]\d*$/.test(String(config.shop_id)) ||
        ![config.keystring, config.shared_secret].every(v => typeof v === 'string' && /^[^\s:]+$/.test(v))) {
      throw Error('invalid_etsy_shop_connections');
    }
  }
  return connections;
}

async function readApi(path, config) {
  const response = await fetch('https://api.etsy.com/v3/application/' + path, {
    headers: { 'x-api-key': config.keystring + ':' + config.shared_secret },
    redirect: 'error', signal: AbortSignal.timeout(15000)
  });
  if (!response.ok) {
    const error = Error('Etsy Open API HTTP ' + response.status);
    const retry = response.headers.get('retry-after');
    if (retry) error.retryAt = /^\d+$/.test(retry) ? Date.now() + Number(retry) * 1000 : Date.parse(retry);
    throw error;
  }
  if (!response.headers.get('content-type')?.includes('application/json')) throw Error('unexpected_api_response');
  return response.json();
}

function checkedUrl(raw, hosts) {
  try {
    const url = new URL(raw);
    if (url.protocol === 'https:' && hosts.includes(url.hostname) && !url.port && !url.username && !url.password) return url;
  } catch { /* Missing or invalid source evidence. */ }
}

async function captureApi(plan, known, connections, results, read = readApi, wait = sleep) {
  const eligible = plan.filter(r => Number.isInteger(r.usable) && r.usable < 7 && Object.hasOwn(connections,r.shop));
  eligible.sort((a,b) => a.usable - b.usable || a.shop.localeCompare(b.shop));
  const selected = [];
  while (eligible.length && selected.length < 5) {
    // Rotate accounts within each equal-stock tier.
    const tier = eligible[0].usable;
    for (const account of [...new Set(eligible.filter(r => r.usable === tier).map(r => r.account))]) {
      const pos = eligible.findIndex(r => r.account === account && r.usable === tier);
      selected.push(eligible.splice(pos,1)[0]);
      if (selected.length === 5) break;
    }
  }
  if (!selected.length) results.push({source:'etsy_open_api',status:'no_configured_shop_with_deficit'});
  let requests = 0;
  async function get(path, config) {
    if (requests++) await wait(12000);
    return read(path,config);
  }
  for (const {shop,account} of selected) {
    const config = connections[shop];
    const sid = String(config.shop_id);
    const seller = await get('shops/' + sid, config);
    if (String(seller.shop_id) !== sid || seller.shop_name?.toLowerCase() !== shop.toLowerCase()) {
      results.push({shop,account,source:'etsy_open_api',status:'shop_identity_mismatch'});
      continue;
    }
    const page = await get('shops/' + sid + '/listings/active?limit=100',config);
    if (!Array.isArray(page.results)) throw Error('invalid_api_listing_page');
    const candidate = page.results.find(row => String(row.shop_id) === sid && row.state === 'active' &&
      /^[1-9]\d*$/.test(String(row.listing_id)) && !known.has(String(row.listing_id)));
    if (!candidate) {
      results.push({shop,account,source:'etsy_open_api',status:'no_new_candidate_in_page'});
      continue;
    }
    const id = String(candidate.listing_id);
    const detail = await get('listings/' + id + '?includes=Images',config);
    const checkedAt = new Date().toISOString();
    const url = checkedUrl(detail.url,['etsy.com','www.etsy.com']);
    const original = (detail.images ?? detail.Images ?? []).filter(img => String(img.listing_id) === id && Number.isInteger(img.rank))
      .sort((a,b) => a.rank - b.rank)[0];
    const image = checkedUrl(original?.url_fullxfull,['i.etsystatic.com']);
    if (String(detail.shop_id) !== sid || String(detail.listing_id) !== id || detail.state !== 'active' ||
        !Number.isInteger(detail.quantity) || detail.quantity < 1 || !url || !new RegExp('^/listing/'+id+'(?:/|$)').test(url.pathname) ||
        !image || !detail.title) {
      results.push({shop,account,id,source:'etsy_open_api',status:'insufficient_listing_evidence',observed_at:checkedAt});
      continue;
    }
    results.push({shop,account,id,shop_id:sid,url:url.href,image:image.href,title:detail.title,
      description:detail.description,materials:detail.materials,has_variations:detail.has_variations,
      state:detail.state,quantity:detail.quantity,source:'etsy_open_api',observed_at:checkedAt,
      status:'awaiting_visual_and_seller_review',visual_verified:false});
    known.add(id);
  }
}

module.exports = {shopConnections, captureApi, readApi};
