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
