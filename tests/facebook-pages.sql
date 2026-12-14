begin;
insert into public.facebook_pages(handle,local_slot,page_id) values ('fixture','08:10','1234');
do $$ begin
 if public.facebook_expected_handle('1234') is distinct from 'fixture' or exists(select 1 from public.facebook_pages where enabled)
 then raise exception 'New pages must await authorization'; end if;
 if public.facebook_claim() is not null then raise exception 'Disconnected worker claimed a draft'; end if;
 if has_function_privilege('anon','public.facebook_claim()','execute') or
 has_function_privilege('authenticated','public.facebook_connect_page(text,text,text)','execute') or
 has_function_privilege('anon','public.facebook_pending_receipts()','execute') or
 has_table_privilege('anon','public.facebook_review_source','select')
 then raise exception 'Private operations exposed'; end if;
 if exists(select 1 from public.facebook_draft_reviews) then raise exception 'Unassigned fixtures entered Facebook route'; end if;
end $$;
create schema vault;
create table vault.decrypted_secrets(id uuid primary key,decrypted_secret text);
do $$
declare product public.products; q public.publish_queue; v uuid; account uuid; job jsonb; token_id uuid:=gen_random_uuid();
begin
 select * into strict q from public.publish_queue where platform='pinterest' and social_account_id is not null limit 1;
 select * into strict product from public.products where id=q.product_id;
 update public.products set primary_image_url='https://i.etsystatic.com/test.jpg',listing_status='active' where id=product.id;
 update public.content_variants set image_url='https://i.etsystatic.com/test.jpg' where id=q.content_variant_id;
 insert into public.pinterest_publish_reviews(queue_id,board_id,snapshot,listing_checked_at,source_url)
 values(q.id,'1234',public.pinterest_publish_snapshot(q.id),now(),product.etsy_url);
 select id into strict v from public.content_variants where product_id=product.id and platform='facebook' limit 1;
 update public.content_variants set image_url='https://i.etsystatic.com/test.jpg',board_or_category=E'Home\nFacebook Page: https://www.facebook.com/fixture',body='Reviewed Facebook draft' where id=v;
 insert into public.facebook_draft_reviews select variant_id,handle,snapshot from public.facebook_review_source;
 insert into public.social_accounts(platform,account_name) values('facebook','test-fixture') returning id into account;
 insert into vault.decrypted_secrets values(token_id,'fixture-only');
 update public.facebook_pages set account_id=account,token_secret=token_id,enabled=true,local_slot=date_trunc('minute',now() at time zone 'Asia/Shanghai')::time;
 update public.content_variants set body='Changed' where id=v;
 if public.facebook_claim() is not null then raise exception 'Changed draft claimed'; end if;
 update public.content_variants set body='Reviewed Facebook draft' where id=v;
 job:=public.facebook_claim();
 if job->>'variant' is distinct from v::text or public.facebook_claim() is not null then raise exception 'Invalid or repeated claim'; end if;
 perform public.facebook_record_receipt(v,'1234_567');
 if jsonb_array_length(public.facebook_pending_receipts())<>1 then raise exception 'Receipt missing'; end if;
 perform public.facebook_confirm(v,'1234_567',now(),'https://www.facebook.com/fixture/posts/567');
 perform public.facebook_confirm(v,'1234_567',now(),'https://www.facebook.com/fixture/posts/567');
 if (select count(*) from public.publish_history where content_variant_id=v)<>1 then raise exception 'Invalid publication history'; end if;
end $$;
\ir ../scripts/facebook-report.sql
rollback;
