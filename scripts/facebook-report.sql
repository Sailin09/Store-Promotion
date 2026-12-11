select coalesce(jsonb_agg(to_jsonb(x) order by x.slot),'[]') from (
 select p.handle,p.enabled,to_char(p.local_slot,'HH24:MI') slot,
 (select count(*) from public.facebook_deliveries d where d.handle=p.handle and d.published_at is null) held,
 (select coalesce(jsonb_agg(jsonb_build_object('id',h.external_post_id,'url',h.external_url,
 'local_time',to_char(h.published_at at time zone 'Asia/Shanghai','YYYY-MM-DD HH24:MI:SS')) order by h.published_at),'[]')
 from public.publish_history h where h.platform='facebook' and h.social_account_id=p.account_id and h.publish_status='published'
 and h.published_at>=(((now() at time zone 'Asia/Shanghai')::date - 1)::timestamp at time zone 'Asia/Shanghai')
 and h.published_at<=now()) posts
 from public.facebook_pages p
) x;
