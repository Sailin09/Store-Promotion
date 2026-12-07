-- Route new Pinterest stock by the approved shop and merchandise categories.
create function public.pinterest_merchandise_account(shop_name text, category text, product_type text, title text)
returns text language sql immutable set search_path = '' as $$
  select case
    when shop_name = 'Chtte' then 'P1'
    when concat_ws(' ', replace(product_type, '_', ' '), category)
         ~* '\m(make[ -]?up|cosmetic|toiletry|small[ -]storage)[ -]+(bags?|pouches|pouch|cases?|organizers?)\M|化妆包|小收纳包'
      or (concat_ws(' ', category, product_type) ~* 'bag|pouch|accessor|organizer|包'
          and title ~* '\m(make[ -]?up|cosmetic|toiletry|small[ -]storage)[ -]+(bags?|pouches|pouch|cases?|organizers?)\M|化妆包|小收纳包')
      then 'P2'
  end
$$;

-- Keep existing mappings for unrelated products, including shoulder bags at NinaJiaStudio.
with targets as (
  select s.id as shop_id, public.pinterest_merchandise_account(s.shop_name,p.category,p.product_type,p.title) as account
  from public.shops s join public.products p on p.shop_id=s.id where s.status='active'
  union select id,'P1' from public.shops where shop_name='Chtte'
  union select id,'P2' from public.shops where shop_name='NinaJiaStudio'
)
insert into public.shop_social_accounts (shop_id,social_account_id,platform,active)
select distinct t.shop_id,a.id,'pinterest'::public.platform_type,true from targets t
join public.social_accounts a on a.platform='pinterest' and a.account_name=t.account
on conflict (shop_id,social_account_id,platform) do update set active=true;

update public.shop_social_accounts m set active=false,is_default=false
from public.shops s,public.social_accounts a
where s.id=m.shop_id and s.shop_name='Chtte' and a.id=m.social_account_id
  and m.platform='pinterest' and a.platform='pinterest' and a.account_name='P3';

-- A change of account requires a fresh board review. Leave attempted, historical
-- and manually paused rows alone, and never assign an old review to a new owner.
with moved as (
  update public.publish_queue q set social_account_id=a.id, status='draft', scheduled_at=null, updated_at=now()
  from public.products p join public.shops s on s.id=p.shop_id
  join public.social_accounts a on a.platform='pinterest'
   and a.account_name=public.pinterest_merchandise_account(s.shop_name,p.category,p.product_type,p.title)
  where q.product_id=p.id and q.shop_id=s.id and q.platform='pinterest'
    and q.status in ('draft','ready','scheduled') and q.social_account_id<>a.id
    and not exists(select 1 from public.pinterest_publish_attempts x where x.queue_id=q.id)
    and not exists(select 1 from public.publish_history h where h.content_variant_id=q.content_variant_id)
  returning q.id
)
delete from public.pinterest_publish_reviews r using moved where r.queue_id=moved.id;

create function public.check_pinterest_merchandise_account() returns trigger
language plpgsql set search_path='' as $$
declare required_account text;
begin
  select public.pinterest_merchandise_account(s.shop_name,p.category,p.product_type,p.title)
    into required_account from public.products p join public.shops s on s.id=p.shop_id
    where p.id=new.product_id and s.id=new.shop_id;
  if required_account is not null and not exists (
    select 1 from public.social_accounts a where a.id=new.social_account_id
    and a.platform='pinterest' and a.account_name=required_account
  ) then raise exception 'Pinterest merchandise requires account %',required_account; end if;
  return new;
end $$;
create trigger check_pinterest_merchandise_account
before insert or update of product_id,shop_id,social_account_id,platform,status on public.publish_queue
for each row when (new.platform='pinterest' and new.social_account_id is not null and new.status in ('draft','ready','scheduled'))
execute function public.check_pinterest_merchandise_account();
