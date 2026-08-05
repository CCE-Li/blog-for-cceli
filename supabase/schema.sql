-- Blog CMS schema for Supabase.
-- Run this in Supabase SQL Editor after creating your project.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  role text not null default 'reader' check (role in ('reader', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  content text,
  summary text,
  cover text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  tags text[] not null default '{}',
  category text,
  pinned boolean not null default false
);

create table if not exists public.media (
  id uuid primary key default gen_random_uuid(),
  bucket text not null default 'images',
  path text not null,
  url text,
  alt text,
  mime_type text,
  size_bytes bigint,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (bucket, path)
);

create table if not exists public.site_config (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

create index if not exists posts_published_at_idx on public.posts (published, pinned desc, published_at desc, created_at desc);
create index if not exists posts_tags_idx on public.posts using gin (tags);
create index if not exists posts_search_idx on public.posts using gin (
  to_tsvector('simple', coalesce(title, '') || ' ' || coalesce(summary, '') || ' ' || coalesce(content, ''))
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists set_posts_updated_at on public.posts;
create trigger set_posts_updated_at
before update on public.posts
for each row execute function public.set_updated_at();

drop trigger if exists set_site_config_updated_at on public.site_config;
create trigger set_site_config_updated_at
before update on public.site_config
for each row execute function public.set_updated_at();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.media enable row level security;
alter table public.site_config enable row level security;

drop policy if exists "profiles read own" on public.profiles;
create policy "profiles read own"
on public.profiles
for select
to authenticated
using (id = auth.uid() or public.is_admin());

drop policy if exists "profiles admin write" on public.profiles;
create policy "profiles admin write"
on public.profiles
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "posts public read published" on public.posts;
create policy "posts public read published"
on public.posts
for select
to anon, authenticated
using (published = true or public.is_admin());

drop policy if exists "posts admin write" on public.posts;
create policy "posts admin write"
on public.posts
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "media public read" on public.media;
create policy "media public read"
on public.media
for select
to anon, authenticated
using (true);

drop policy if exists "media admin write" on public.media;
create policy "media admin write"
on public.media
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "site_config public read" on public.site_config;
create policy "site_config public read"
on public.site_config
for select
to anon, authenticated
using (true);

drop policy if exists "site_config admin write" on public.site_config;
create policy "site_config admin write"
on public.site_config
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());
