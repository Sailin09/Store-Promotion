// Ops originals are privately staged by digest. Only the configured Supabase project
// receives its service credential. Pinterest receives verified image bytes.
const opsPattern = /^https:\/\/erp\.proprintcraft\.com\/products\/images\/([0-9a-f]{64})\/$/;
export const opsDigest = url => opsPattern.exec(url)?.[1];
export function matchesListing(value, id) {
  if (!/^\d+$/.test(id)) return false;
  try {
    const url = new URL(value);
    const path = '/listing/' + id;
    return url.origin === 'https://www.etsy.com' && !url.username && !url.password &&
      !url.hash && (url.pathname === path || url.pathname.startsWith(path + '/'));
  } catch { return false; }
}
export async function opsMedia(url, project, key, fetcher = fetch) {
  const hash = opsDigest(url);
  if (!hash || !project || !key) throw new Error('image_source');
  const response = await fetcher(project + '/storage/v1/object/authenticated/promotion-ops-originals/' + hash, {
    headers: { apikey: key, Authorization: 'Bearer ' + key }, redirect: 'error',
    signal: AbortSignal.timeout(15000)
  });
  const limit = 8 * 1024 * 1024;
  if (!response.ok || !response.body || Number(response.headers.get('content-length')) > limit)
    throw new Error('image_unavailable');
  const chunks = [];
  let length = 0;
  const reader = response.body.getReader();
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    length += value.length;
    if (length > limit) { await reader.cancel(); throw new Error('image_unavailable'); }
    chunks.push(value);
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  if (Array.from(digest, b => b.toString(16).padStart(2, '0')).join('') !== hash)
    throw new Error('image_unavailable');
  let mime;
  if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) mime = 'image/jpeg';
  if ([137,80,78,71,13,10,26,10].every((n,i) => bytes[i] === n)) mime = 'image/png';
  if (!mime) throw new Error('image_unavailable');
  const parts = [];
  for (let i = 0; i < bytes.length; i += 16384)
    parts.push(String.fromCharCode(...bytes.subarray(i, i + 16384)));
  return { source_type: 'image_base64', content_type: mime, data: btoa(parts.join('')), is_standard: true };
}
