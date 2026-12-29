"""Manual intake. No publishing or reactivation of existing listings."""
from pathlib import Path
import hashlib
import json
import os
import re
import shutil
import subprocess
import tempfile


def query(sql, items, apply=False):
    result = subprocess.run(
        ['psql', os.environ['SUPABASE_DB_URL'], '-XqAt', '-v', 'ON_ERROR_STOP=1',
         '-v', 'items='+json.dumps(items), '-v', 'apply='+str(apply).lower()],
        input=sql, text=True, capture_output=True, timeout=90)
    if result.returncode:
        raise ValueError('Database rejected request. Check identity, mappings and schema.')
    return json.loads(result.stdout.strip())


def check(ok):
    if not ok:
        raise ValueError('Invalid request or conflicting records')


def registry(items, apply):
    check(1 <= len(items) <= 200)
    for r in items:
        check(set(r) == {'code','name','account','category'})
        check(re.fullmatch('SHOP-[0-9]{3}', r['code']) and int(r['code'][5:]) >= 31)
        check(re.fullmatch('[A-Za-z0-9]{2,30}', r['name']))
        check(r['account'] in (None, 'P1','P2','P3','P4','P5'))
        check(r['category'] is None or (isinstance(r['category'],str) and 0 < len(r['category']) <= 100))
    check(len(set(r['name'].lower() for r in items)) == len(set(r['code'] for r in items)) == len(items))
    sql = Path('scripts/ops_registry.sql').read_text()
    result = query(sql, items, apply)
    check(result['matched'] == len(items))
    if apply:
        verify = query(sql, items)
        check(verify == result)
    print('REGISTRY',json.dumps(result))


def audit(ids):
    check(len(set(ids)) == len(ids) and all(re.fullmatch('[0-9]{5,20}', i) for i in ids))
    return query("""
    with asked as (select jsonb_array_elements_text(:'items'::jsonb) as lid)
    select json_build_object(
    'registered',(select count(*) from public.shops),
    'products',(select count(*) from public.products),
    'history',(select count(*) from public.publish_history),
    'found',count(distinct p.etsy_listing_id),
    'queued',count(q.id),
    'ready',count(*) filter(where q.status in ('ready','scheduled') and r.snapshot=public.pinterest_publish_snapshot(q.id)),
    'drafts',(select count(*) from public.content_variants v join public.products p on p.id=v.product_id
     join asked on lid=p.etsy_listing_id where v.platform='facebook' and v.status='draft'),
    'published',count(*) filter(where q.status='published'))
    from asked join public.products p on p.etsy_listing_id=lid
    left join public.publish_queue q on q.product_id=p.id and q.platform='pinterest'
    left join public.pinterest_publish_reviews r on r.queue_id=q.id;
    """,ids)


def stock(items):
    check(1 <= len(items) <= 20)
    ids = [r['listing_id'] for r in items]
    images = []
    for r in items:
        check(r['visual_verified'] is True and r['available'] is True and len(r['evidence'].strip())>=30)
        check(re.fullmatch('[A-Za-z0-9]{2,30}',r['shop']) and re.fullmatch('[a-zA-Z0-9_]+',r['handle']))
        check(r['board_name'] and re.fullmatch('[0-9]+',r['board_id']) and r['facebook_draft'])
        check(re.fullmatch('https://www[.]etsy[.]com/listing/'+re.escape(r['listing_id'])+'(/[a-zA-Z0-9_-]+)?/?',r['source_url']))
        match=re.fullmatch(r'https://i[.]etsystatic[.]com/[a-zA-Z0-9_./-]+/il_[a-zA-Z0-9]+[.]([0-9]+)_[a-zA-Z0-9]+[.](?:jpe?g|png|webp)',r['image_url'])
        check(match and '..' not in r['image_url'])
        images.append(match[1])
    check(len(set(images))==len(items))
    before = audit(ids)
    print('BEFORE',json.dumps(before),flush=True)
    if before['found']:
        check(before['found']==len(ids)==before['queued'])
        return
    conflicts=query("""
    with sources as (select primary_image_url as url from public.products
        union all select image_url from public.content_variants
        union all select jsonb_array_elements_text(original_image_urls) from public.products
        where jsonb_typeof(original_image_urls)='array')
    select count(*) from sources where substring(url from '/il_[a-zA-Z0-9]+[.]([0-9]+)_')
        in (select jsonb_array_elements_text(:'items'::jsonb));
    """,images)
    check(not conflicts)
    # Use the original approved ingestion logic, with only this run's batch.
    with tempfile.TemporaryDirectory() as temp:
        root = Path(temp)
        for path in ['scripts/ingest-replenishment.mjs','scripts/replenishment-batch.mjs',
                     'supabase/functions/pinterest-publisher/ops-media.mjs']:
            (root/path).parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(path,root/path)
        target=root/'operations/replenishment'
        target.mkdir(parents=True)
        data=json.dumps(items).encode()
        name='batch-ops-'+hashlib.sha256(data).hexdigest()[:32]+'.json'
        (target/name).write_bytes(data)
        process=subprocess.run(['node','scripts/ingest-replenishment.mjs'],cwd=root,
                               capture_output=True,text=True,timeout=720)
        for line in process.stdout.splitlines():
            if line.startswith('{'):
                r=json.loads(line)
                if r.get('status')=='blocked':
                    print('Blocked row',ids.index(r['listing_id'])+1, r['reason'] if r['reason'] in (
                        'Source verification expired','Live account verification failed','Image unavailable',
                        'Owned public Board verification failed','Database validation or ingestion failed') else 'validation failed')
                if 'pending' in r:
                    print('Intake',r['inserted'],r['failed'],r['pending'])
        result=audit(ids)
        print('RESULT',json.dumps(result))
        check(process.returncode==0 and result['found']==result['queued']==result['ready']==result['drafts']==len(ids))


if __name__=='__main__':
    request=json.loads(Path(os.environ['GITHUB_EVENT_PATH']).read_text())['inputs']
    operation=request['operation']
    items=json.loads(request['payload'])
    check(type(items) is list)
    if operation in ('preview','register'):
        registry(items,operation=='register')
    elif operation=='audit':
        print('AUDIT',json.dumps(audit(items)))
    elif operation=='stock':
        stock(items)
    else:
        raise ValueError('Unknown operation')
