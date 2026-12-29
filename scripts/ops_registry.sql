begin;
set local lock_timeout='10s';
select pg_advisory_xact_lock(1617125,13);
create temp table incoming(
 code text primary key check(code ~ '^SHOP-[0-9]{3}$'),
 name text unique not null check(name ~ '^[a-zA-Z0-9]{2,30}$'),
 account text check(account ~ '^P[1-5]$'),
 category text
) on commit drop;
insert into incoming select * from jsonb_to_recordset(:'items'::jsonb)
 as t(code text,name text,account text,category text);
do $$
begin
 if exists(select from incoming i join public.shops s on lower(s.shop_name)=lower(i.name) or s.shop_code=i.code
    where (s.shop_code,s.shop_name)<>(i.code,i.name) or s.status<>'active')
 or exists(select from incoming group by lower(name) having count(*)>1)
 then raise exception 'shop mismatch'; end if;
end $$;
insert into public.shops(shop_code,shop_name,etsy_shop_url,primary_category)
select code,name,'https://www.etsy.com/shop/'||name,category from incoming
on conflict(shop_code) do nothing;
insert into public.promotion_rules(shop_id,platform,rule_name,max_posts_per_day,min_gap_hours,evergreen_reuse_days)
select s.id,p::public.platform_type,'default-organic',1,24,45 from incoming i
join public.shops s on s.shop_code=i.code cross join unnest(array['pinterest','facebook']) p
on conflict(shop_id,platform,rule_name) do nothing;
insert into public.shop_social_accounts(shop_id,social_account_id,platform,active,is_default,mapped_at)
select s.id,a.id,'pinterest',true,true,now() from incoming i
join public.shops s on s.shop_code=i.code
join public.social_accounts a on a.account_name=i.account and a.platform='pinterest' and a.active
join public.pinterest_oauth_credentials c on c.social_account_id=a.id and lower(c.pinterest_username)=lower(a.handle)
where not exists(select from public.shop_social_accounts m where m.shop_id=s.id and m.platform='pinterest')
on conflict do nothing;
do $$
begin
 if exists(select from incoming i join public.shops s on s.shop_code=i.code
    where s.shop_name<>i.name or (i.account is not null and not exists(
      select from public.shop_social_accounts m join public.social_accounts a on a.id=m.social_account_id
      join public.pinterest_oauth_credentials c on c.social_account_id=a.id and lower(c.pinterest_username)=lower(a.handle)
      where m.shop_id=s.id and m.active and m.platform='pinterest' and a.account_name=i.account and a.active)))
 then raise exception 'mapping mismatch'; end if;
end $$;
select json_build_object('matched',count(*),'routed',count(account),'shops',(select count(*) from public.shops),
 'routes',(select count(*) from public.shop_social_accounts where active and platform='pinterest'),
 'history',(select count(*) from public.publish_history),'products',(select count(*) from public.products),
 'queue',(select count(*) from public.publish_queue))
from incoming i join public.shops s on s.shop_code=i.code and s.shop_name=i.name;
\if :apply
commit;
\else
rollback;
\endif
