-- ============================================================
-- My Space App — Supabase Schema
-- Run this in the Supabase SQL Editor (supabase.com → your project → SQL Editor)
-- ============================================================

create table if not exists books (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  author text,
  status text not null default 'want_to_read'
    check (status in ('want_to_read', 'reading', 'read')),
  rating integer check (rating >= 1 and rating <= 5),
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists movies (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  director text,
  year integer check (year >= 1900 and year <= 2100),
  status text not null default 'want_to_watch'
    check (status in ('want_to_watch', 'watched')),
  rating integer check (rating >= 1 and rating <= 5),
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists recipes (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  category text,
  ingredients text,
  instructions text,
  created_at timestamptz not null default now()
);

create table if not exists jokes (
  id uuid default gen_random_uuid() primary key,
  content text not null,
  created_at timestamptz not null default now()
);

create table if not exists questions (
  id uuid default gen_random_uuid() primary key,
  content text not null,
  category text,
  created_at timestamptz not null default now()
);

create table if not exists quotes (
  id uuid default gen_random_uuid() primary key,
  content text not null,
  author text,
  source text,
  source_type text default 'book'
    check (source_type in ('book', 'movie', 'other')),
  created_at timestamptz not null default now()
);

-- ============================================================
-- Disable Row Level Security (personal app — no auth needed)
-- ============================================================

alter table books disable row level security;
alter table movies disable row level security;
alter table recipes disable row level security;
alter table jokes disable row level security;
alter table questions disable row level security;
alter table quotes disable row level security;
