-- Approved Facebook draft destinations and daily local-time slots.
create table public.facebook_pages (
  handle text primary key,
  local_slot time not null unique,
  account_id uuid unique references public.social_accounts(id),
  page_id text unique check (page_id ~ '^[0-9]+$'),
  token_secret uuid,
  enabled boolean not null default false
);

create table public.facebook_draft_reviews (
  variant_id uuid primary key references public.content_variants(id),
  handle text not null references public.facebook_pages(handle),
  snapshot jsonb not null
);
create table public.facebook_deliveries (
  variant_id uuid primary key references public.facebook_draft_reviews(variant_id),
  handle text not null references public.facebook_pages(handle),
  local_day date not null,
  shop_id uuid not null references public.shops(id),
  product_id uuid not null references public.products(id),
  page_id text not null,
  started_at timestamptz not null default now(),
  post_id text unique,
  published_at timestamptz,
  unique(handle,local_day)
);
alter table public.facebook_pages enable row level security;
alter table public.facebook_draft_reviews enable row level security;
alter table public.facebook_deliveries enable row level security;
revoke all on public.facebook_pages,public.facebook_draft_reviews,public.facebook_deliveries from public,anon,authenticated,service_role;

create view public.facebook_review_source with (security_invoker=true) as
select c.id as variant_id,f.handle,p.id product_id,p.shop_id,
 jsonb_build_object('title',c.title,'body',c.body,'link',c.destination_url,'image',c.image_url,
 'category',c.board_or_category,'listing',p.etsy_listing_id,'product_title',p.title,'shop',p.shop_id,
 'review',review.snapshot,'checked_at',review.listing_checked_at,'reviewed_at',review.reviewed_at) snapshot
from public.content_variants c join public.products p on p.id=c.product_id and p.shop_id=c.shop_id
join public.shops s on s.id=p.shop_id and s.status='active'
join public.facebook_pages f on split_part(c.board_or_category,E'\nFacebook Page: ',2)='https://www.facebook.com/'||f.handle
join lateral (
 select r.* from public.publish_queue q join public.pinterest_publish_reviews r on r.queue_id=q.id
 where q.shop_id=p.shop_id and q.product_id=p.id and q.platform='pinterest'
 and r.snapshot=public.pinterest_publish_snapshot(q.id) and r.source_url=c.destination_url
 and r.snapshot->>'image_url'=c.image_url
 and r.listing_checked_at between now()-interval '30 days' and now()
 and r.reviewed_at between now()-interval '30 days' and now()
 order by r.listing_checked_at desc,r.reviewed_at desc,q.id limit 1
) review on true
where c.platform='facebook' and c.status='draft' and p.listing_status='active'
and c.image_url=p.primary_image_url and length(trim(c.body))>0 and c.destination_url=p.etsy_url
and p.etsy_listing_id ~ '^[0-9]+$' and p.etsy_url ~ ('^https://www[.]etsy[.]com/listing/'||p.etsy_listing_id||'(/[a-zA-Z0-9_-]+)?/?$')
and not exists(select 1 from public.publish_queue fq where fq.content_variant_id=c.id and (fq.platform<>'facebook' or fq.status<>'draft' or fq.social_account_id is not null));
revoke all on public.facebook_review_source from public,anon,authenticated,service_role;
-- The operator seeds verified page IDs, slots and reviewed inventory inside the private database.
create function public.facebook_expected_handle(p_page text) returns text
language sql stable security definer set search_path='' as $$
 select handle from public.facebook_pages where page_id=p_page
$$;
revoke all on function public.facebook_expected_handle(text) from public,anon,authenticated;
grant execute on function public.facebook_expected_handle(text) to service_role;

create function public.facebook_connect_page(p_handle text,p_page text,p_token text) returns void
language plpgsql security definer set search_path='' as $$
declare f public.facebook_pages; acct uuid; secret uuid;
begin
 select * into strict f from public.facebook_pages where handle=p_handle for update;
 if p_page is null or p_page !~ '^[0-9]+$' or length(coalesce(p_token,''))<20
 or (f.page_id is not null and f.page_id<>p_page) then raise exception 'Invalid page identity'; end if;
 if f.token_secret is null then
   select vault.create_secret(p_token,'facebook_page_'||p_handle) into secret;
 else
   perform vault.update_secret(f.token_secret,p_token);
   secret:=f.token_secret;
 end if;
 insert into public.social_accounts(platform,account_name,display_name,handle,external_account_id,profile_url,account_status,active)
 values('facebook',p_handle,p_handle,p_handle,p_page,'https://www.facebook.com/'||p_handle,'authorized',true)
 on conflict(platform,account_name) do update set account_status='authorized',external_account_id=excluded.external_account_id
 where social_accounts.external_account_id is null or social_accounts.external_account_id=excluded.external_account_id
 returning id into strict acct;
 update public.facebook_pages set account_id=acct,page_id=p_page,token_secret=secret,enabled=true where handle=p_handle;
end $$;

create function public.facebook_claim() returns jsonb language plpgsql security definer set search_path='' as $$
declare f public.facebook_pages; v record; stamp timestamp:=now() at time zone 'Asia/Shanghai'; token text;
begin
 perform pg_advisory_xact_lock(1617125,61);
 select fp.* into f from public.facebook_pages fp join public.social_accounts sa on sa.id=fp.account_id and sa.active
 where fp.enabled and date_trunc('minute',stamp)::time=fp.local_slot
 and not exists(select 1 from public.facebook_deliveries d where d.handle=fp.handle and (d.local_day=stamp::date or d.published_at is null));
 if f.handle is null then return null; end if;
 select src.* into v from public.facebook_review_source src join public.facebook_draft_reviews r using(variant_id,handle)
 join public.promotion_rules pr on pr.shop_id=src.shop_id and pr.platform='facebook' and pr.rule_name='default-organic'
 where src.handle=f.handle and r.snapshot=src.snapshot and pr.enabled and pr.max_posts_per_day>=1
 and not exists(select 1 from public.facebook_deliveries d where d.variant_id=src.variant_id or (d.shop_id=src.shop_id and d.published_at is null))
 and not exists(select 1 from public.publish_history h where h.platform='facebook' and (
    (h.shop_id=src.shop_id and h.published_at>now()-make_interval(hours=>greatest(24,pr.min_gap_hours))) or
    (h.product_id=src.product_id and h.published_at>now()-make_interval(days=>greatest(45,pr.evergreen_reuse_days))) or
    h.content_variant_id=src.variant_id or (h.social_account_id=f.account_id and (h.published_at at time zone 'Asia/Shanghai')::date=stamp::date)))
 order by (src.snapshot->>'checked_at')::timestamptz,src.variant_id limit 1;
 if not found then return null; end if;
 select decrypted_secret into strict token from vault.decrypted_secrets where id=f.token_secret;
 insert into public.facebook_deliveries(variant_id,handle,local_day,shop_id,product_id,page_id)
 values(v.variant_id,f.handle,stamp::date,v.shop_id,v.product_id,f.page_id);
 return jsonb_build_object('variant',v.variant_id,'page',f.page_id,'token',token,'text',v.snapshot->>'body','link',v.snapshot->>'link','slot',date_trunc('minute',now()));
end $$;

create function public.facebook_record_receipt(p_variant uuid,p_post text) returns void language plpgsql security definer set search_path='' as $$
begin
 update public.facebook_deliveries set post_id=p_post where variant_id=p_variant and p_post ~ ('^'||page_id||'_[0-9]+$') and (post_id is null or post_id=p_post);
 if not found then raise exception 'Receipt mismatch'; end if;
end $$;

create function public.facebook_pending_receipts() returns jsonb language plpgsql security definer set search_path='' as $$
begin return (select coalesce(jsonb_agg(jsonb_build_object('variant',d.variant_id,'page',d.page_id,'post',d.post_id,'token',s.decrypted_secret)),'[]'::jsonb)
 from public.facebook_deliveries d join public.facebook_pages f on f.handle=d.handle and f.page_id=d.page_id and f.enabled
 join vault.decrypted_secrets s on s.id=f.token_secret where d.published_at is null and d.post_id is not null); end $$;

create function public.facebook_confirm(p_variant uuid,p_post text,p_time timestamptz,p_url text) returns void
language plpgsql security definer set search_path='' as $$
declare d public.facebook_deliveries; acct uuid;
begin
 select * into strict d from public.facebook_deliveries where variant_id=p_variant for update;
 if d.post_id is distinct from p_post or p_post is null or p_url is null or p_url !~ '^https://(www[.])?facebook[.]com/[^[:space:]]+$'
 or p_time is null or p_time<d.started_at-interval '2 minutes' or p_time>now()+interval '2 minutes' then raise exception 'Invalid proof'; end if;
 if d.published_at is not null then return; end if;
 select account_id into strict acct from public.facebook_pages where page_id=d.page_id;
 insert into public.publish_history(shop_id,product_id,content_variant_id,platform,social_account_id,published_at,external_post_id,external_url,publish_status)
 values(d.shop_id,d.product_id,p_variant,'facebook',acct,p_time,p_post,p_url,'published');
 update public.facebook_deliveries set published_at=p_time where variant_id=p_variant;
 update public.content_variants set status='archived' where id=p_variant and platform='facebook';
 update public.publish_queue set status='published',updated_at=now() where content_variant_id=p_variant and platform='facebook' and status='draft';
end $$;
revoke all on function public.facebook_connect_page(text,text,text),public.facebook_claim(),public.facebook_record_receipt(uuid,text),public.facebook_pending_receipts(),public.facebook_confirm(uuid,text,timestamptz,text) from public,anon,authenticated;
grant execute on function public.facebook_connect_page(text,text,text),public.facebook_claim(),public.facebook_record_receipt(uuid,text),public.facebook_pending_receipts(),public.facebook_confirm(uuid,text,timestamptz,text) to service_role;
