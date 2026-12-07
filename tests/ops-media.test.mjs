import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {matchesListing, opsMedia} from '../supabase/functions/pinterest-publisher/ops-media.mjs';
test('matches a bare, trailing slash or named listing by its entire ID',()=>{
  for(const path of ['/listing/123','/listing/123/','/listing/123/knob']) assert.ok(matchesListing('https://www.etsy.com'+path,'123'));
  for(const url of ['https://www.etsy.com/listing/1234','https://www.etsy.com.evil.test/listing/123','http://www.etsy.com/listing/123']) assert.equal(matchesListing(url,'123'),false);
});
test('reads only the fixed private object and rejects changed contents or a login page',async()=>{
  const data=Buffer.from([255,216,255,1,255,217]);
  const hash=createHash('sha256').update(data).digest('hex');
  const url='https://erp.proprintcraft.com/products/images/'+hash+'/';
  const media=await opsMedia(url,'https://db.example','test',async(path,init)=>{
    assert.equal(path,'https://db.example/storage/v1/object/authenticated/promotion-ops-originals/'+hash);
    assert.equal(init.redirect,'error');
    return new Response(data);
  });
  assert.equal(media.content_type,'image/jpeg');
  assert.deepEqual(Buffer.from(media.data,'base64'),data);
  await assert.rejects(opsMedia(url,'https://db.example','test',async()=>new Response('login')),/image_unavailable/);
  await assert.rejects(opsMedia(url+'?next=elsewhere','https://db.example','test'),/image_source/);
});
