-- CodeIt accounts: one private row of progress for each person.
create table if not exists public.progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  items      jsonb not null default '{}'::jsonb check (jsonb_typeof(items) = 'object' and pg_column_size(items) < 500000),
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;
revoke all on public.progress from anon, authenticated;
grant select, insert, update on public.progress to authenticated;

-- Row level security: each person reaches only their own row.
create policy "read own progress"   on public.progress for select to authenticated using ((select auth.uid()) = user_id);
create policy "add own progress"    on public.progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "change own progress" on public.progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create or replace function public.touch_progress() returns trigger
language plpgsql set search_path = '' as $$ begin new.updated_at = now(); return new; end $$;
create or replace trigger touch_progress before update on public.progress for each row execute function public.touch_progress();

-- Lets a signed-in person delete their own account. Their progress goes with it.
create or replace function public.delete_my_account() returns void
language sql security definer set search_path = '' as $$ delete from auth.users where id = (select auth.uid()) $$;
revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- Notifications. A device that opts in leaves only its delivery address: no name, no account.
create table public.push_devices (
  endpoint   text primary key check (length(endpoint) < 1000 and endpoint ~ '^https://(fcm\.googleapis\.com|web\.push\.apple\.com|updates\.push\.services\.mozilla\.com|[a-z0-9.-]+\.notify\.windows\.com)/'),
  site       text not null check (length(site) < 200),
  created_at timestamptz not null default now()
);
-- One row for each notification. The words come from the site's own news.json.
create table public.push_sends (
  id         bigint generated always as identity primary key,
  site       text not null default 'https://www.codeit.diy',
  created_at timestamptz not null default now(),
  sent_at    timestamptz,
  delivered  int, removed int, failed int
);
-- The key that proves a notification is from CodeIt. The send function makes it; nobody else can read it.
create table public.push_key (only_one boolean primary key default true check (only_one), public_key text not null, private_jwk jsonb not null);

alter table public.push_devices enable row level security;
alter table public.push_sends enable row level security;
alter table public.push_key enable row level security;
revoke all on public.push_devices, public.push_sends, public.push_key from anon, authenticated;
grant select, insert, update, delete on public.push_devices, public.push_sends, public.push_key to service_role;

create function public.save_push(address text, site text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.push_devices) >= 20000 then raise exception 'full'; end if;
  insert into public.push_devices (endpoint, site) values (address, save_push.site) on conflict (endpoint) do nothing;
end $$;
create function public.drop_push(address text) returns void
language sql security definer set search_path = '' as $$ delete from public.push_devices where endpoint = address $$;
revoke execute on function public.save_push(text, text), public.drop_push(text) from public;
grant execute on function public.save_push(text, text), public.drop_push(text) to anon, authenticated;
create extension if not exists pg_net with schema extensions;

-- To notify everyone, after publishing (edit news.json first):
--   insert into public.push_sends default values;
--   select net.http_post('https://azylqupclwrvojsnqfik.supabase.co/functions/v1/push');
