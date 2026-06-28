create extension if not exists "pgcrypto";

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.demands (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  origin text not null,
  demand_type text not null check (demand_type in ('internal','client','commercial','product','automation','documentation','strategic')),
  problem text not null,
  expected_impact text not null,
  priority text not null check (priority in ('low','medium','high','critical')),
  effort text not null check (effort in ('small','medium','large','initiative')),
  status text not null check (status in ('captured','triage','diagnosis','prioritized','planned','in_progress','validation','documented','delivered','monitored','archived')),
  requester_name text not null,
  tags text[] not null default '{}',
  project_id uuid not null references public.projects(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists demands_status_idx on public.demands(status);
create index if not exists demands_type_idx on public.demands(demand_type);
create index if not exists demands_project_idx on public.demands(project_id);
