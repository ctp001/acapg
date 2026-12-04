-- ScorePath database schema for Supabase (PostgreSQL).
-- Run once in Supabase Dashboard → SQL Editor → New query → paste → Run.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  target_score int check (target_score between 400 and 1600),
  test_date date,
  created_at timestamptz not null default now()
);

create table if not exists public.attempts (
  id text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in ('full', 'module', 'set', 'continuous')),
  ref_id text not null,
  title text not null,
  started_at timestamptz not null,
  completed_at timestamptz not null,
  answers jsonb not null default '{}',
  times jsonb not null default '{}',
  modules jsonb not null default '[]',
  question_ids jsonb not null default '[]',
  correct int not null,
  total int not null,
  rw_score int,
  math_score int,
  total_score int
);
create index if not exists attempts_user_idx on public.attempts (user_id, completed_at);

create table if not exists public.saved_questions (
  user_id uuid not null references auth.users (id) on delete cascade,
  question_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

create table if not exists public.vocab_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  word text not null,
  status text not null check (status in ('new', 'learning', 'mastered')),
  updated_at timestamptz not null default now(),
  primary key (user_id, word)
);

-- Signed-in users may use these tables through the API (row-level security below
-- still limits each user to their own rows). Anonymous visitors get nothing.
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.profiles, public.attempts, public.saved_questions, public.vocab_progress to authenticated;
revoke all on public.profiles, public.attempts, public.saved_questions, public.vocab_progress from anon;

-- Row-level security: every user can only see and change their own rows.
alter table public.profiles enable row level security;
alter table public.attempts enable row level security;
alter table public.saved_questions enable row level security;
alter table public.vocab_progress enable row level security;

drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "own attempts" on public.attempts;
create policy "own attempts" on public.attempts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own saved" on public.saved_questions;
create policy "own saved" on public.saved_questions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own vocab" on public.vocab_progress;
create policy "own vocab" on public.vocab_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Create a profile row automatically when someone signs up.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
