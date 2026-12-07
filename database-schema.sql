-- 在 Supabase SQL Editor 中执行
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);
create table if not exists public.learning_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default '新学习会话',
  created_at timestamptz not null default now()
);
create table if not exists public.learning_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.learning_sessions(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','assistant')),
  content text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.knowledge_documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  storage_path text,
  created_at timestamptz not null default now()
);
create table if not exists public.model_usage (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  model text not null,
  input_tokens integer not null default 0,
  output_tokens integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.learning_sessions enable row level security;
alter table public.learning_messages enable row level security;
alter table public.knowledge_documents enable row level security;
alter table public.model_usage enable row level security;

create policy "profile read own" on public.profiles for select using (auth.uid() = id);
create policy "profile update own" on public.profiles for update using (auth.uid() = id);
create policy "profile insert own" on public.profiles for insert with check (auth.uid() = id);
create policy "sessions own all" on public.learning_sessions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "messages own all" on public.learning_messages for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "documents own all" on public.knowledge_documents for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "usage read own" on public.model_usage for select using (auth.uid() = user_id);

-- Automatically create profile rows for new accounts
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)));
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();
