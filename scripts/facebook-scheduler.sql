-- The slot guard is checked again inside facebook_claim at execution time.
create or replace function public.tick_facebook_pages() returns void language plpgsql security definer set search_path='' as $$
declare credential text; local_time time:=date_trunc('minute',now() at time zone 'Asia/Shanghai')::time;
begin
 if not exists(select 1 from public.facebook_pages where enabled and local_slot=local_time)
 and not exists(select 1 from public.facebook_deliveries where post_id is not null and published_at is null) then return; end if;
 select decrypted_secret into strict credential from vault.decrypted_secrets where name='pinterest_scheduler_service_role';
 perform net.http_post(url:='https://czexstqnkogfvqyjvatr.supabase.co/functions/v1/facebook-pages/tick',
  headers:=jsonb_build_object('Content-Type','application/json','Authorization','Bearer '||credential),
  body:='{}'::jsonb,timeout_milliseconds:=50000);
end $$;
revoke all on function public.tick_facebook_pages() from public, anon, authenticated, service_role;
select cron.schedule('store-promotion-facebook-pages','*/5 * * * *','select public.tick_facebook_pages();');
