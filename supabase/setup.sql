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

create function public.drop_push(address text) returns void
language sql security definer set search_path = '' as $$ delete from public.push_devices where endpoint = address $$;
revoke execute on function public.drop_push(text) from public;
grant execute on function public.drop_push(text) to anon, authenticated;
create extension if not exists pg_net with schema extensions;

-- Study reminders: a random daytime moment after a person was last active. Three at most, then silence until they return.
alter table public.push_devices
  add column zone text not null default 'UTC',
  add column last_active timestamptz not null default now(),
  add column remind_at timestamptz,
  add column nudges int not null default 0,
  add column kind text not null default 'news';
create index push_devices_due on public.push_devices (remind_at) where remind_at is not null;

create function public.next_nudge(sent int, zone text) returns timestamptz
language plpgsql volatile set search_path = '' as $$
declare days int := case sent when 0 then 1 + floor(random() * 3) when 1 then 3 + floor(random() * 4) when 2 then 7 + floor(random() * 8) end;
begin
  if days is null then return null; end if;
  -- between 9 in the morning and 8 in the evening, where the person is
  return ((now() at time zone zone)::date + days + time '09:00' + random() * interval '11 hours') at time zone zone;
end $$;

-- Called when CodeIt opens on a device with notifications on: marks it active and starts the wait again.
create function public.save_push(address text, site text, zone text default 'UTC', remind boolean default false) returns void
language plpgsql security definer set search_path = '' as $$
declare z text := coalesce((select name from pg_catalog.pg_timezone_names where name = save_push.zone), 'UTC');
begin
  if not exists (select 1 from public.push_devices where endpoint = address) and (select count(*) from public.push_devices) >= 20000 then raise exception 'full'; end if;
  insert into public.push_devices as d (endpoint, site, zone, remind_at)
  values (address, save_push.site, z, case when remind then public.next_nudge(0, z) end)
  on conflict (endpoint) do update set zone = excluded.zone, last_active = now(), nudges = 0, remind_at = excluded.remind_at;
end $$;

-- Takes the reminders that are due, and plans the next one for each.
create function public.claim_nudges() returns setof text
language sql volatile set search_path = '' as $$
  update public.push_devices set kind = 'reminder', nudges = nudges + 1, remind_at = public.next_nudge(nudges + 1, zone)
  where endpoint in (select endpoint from public.push_devices where remind_at <= now() order by remind_at limit 500 for update skip locked)
  returning endpoint $$;

-- Lets a device ask which kind of message has just arrived.
create function public.push_kind(address text) returns text
language sql stable security definer set search_path = '' as $$ select kind from public.push_devices where endpoint = address $$;

revoke execute on function public.next_nudge(int, text), public.claim_nudges(), public.save_push(text, text, text, boolean), public.push_kind(text) from public, anon, authenticated;
grant execute on function public.next_nudge(int, text), public.claim_nudges() to service_role;
grant execute on function public.save_push(text, text, text, boolean), public.push_kind(text) to anon, authenticated;

create extension if not exists pg_cron;
-- Every ten minutes, wake the sender, but only if something is due.
select cron.schedule('codeit-reminders', '*/10 * * * *', $c$
  select net.http_post('https://azylqupclwrvojsnqfik.supabase.co/functions/v1/push', timeout_milliseconds := 60000)
  where exists (select 1 from public.push_devices where remind_at <= now()) $c$);

-- To notify everyone, after publishing (edit news.json first):
--   insert into public.push_sends default values;
--   select net.http_post('https://azylqupclwrvojsnqfik.supabase.co/functions/v1/push');
