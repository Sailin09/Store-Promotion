with waiting as (
 select f.handle,c.id
 from public.facebook_pages f
 join public.content_variants c
   on split_part(c.board_or_category,E'\nFacebook Page: ',2)='https://www.facebook.com/'||f.handle
 where not f.enabled and c.platform='facebook' and c.status='draft'
 and not exists(select 1 from public.facebook_deliveries d where d.variant_id=c.id)
 and not exists(select 1 from public.publish_history h
                where h.platform='facebook' and h.content_variant_id=c.id and h.publish_status='published')
), reviewed as (
 select w.handle, count(*) as total
 from waiting w
 join public.facebook_draft_reviews r on r.variant_id=w.id and r.handle=w.handle
 join public.facebook_review_source src on src.variant_id=w.id and src.handle=w.handle and src.snapshot=r.snapshot
 group by w.handle
)
select coalesce(jsonb_agg(to_jsonb(x) order by x.slot),'[]') from (
 select p.handle,p.enabled,to_char(p.local_slot,'HH24:MI') slot,
 (select count(*) from waiting w where w.handle=p.handle) awaiting_authorization,
 coalesce((select total from reviewed where handle=p.handle),0) reviewed_waiting,
 (select count(*) from public.facebook_deliveries d where d.handle=p.handle and d.published_at is null) held,
 (select coalesce(jsonb_agg(jsonb_build_object('id',h.external_post_id,'url',h.external_url,
 'local_time',to_char(h.published_at at time zone 'Asia/Shanghai','YYYY-MM-DD HH24:MI:SS')) order by h.published_at),'[]')
 from public.publish_history h where h.platform='facebook' and h.social_account_id=p.account_id and h.publish_status='published'
 and h.published_at>=(((now() at time zone 'Asia/Shanghai')::date - 1)::timestamp at time zone 'Asia/Shanghai')
 and h.published_at<=now()) posts
 from public.facebook_pages p
) x;
