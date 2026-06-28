create extension if not exists "pgcrypto";

create table if not exists demands (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  business_owner text not null,
  evidence_summary text not null,
  expected_impact text not null,
  status text not null default 'capturing',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table demands enable row level security;
