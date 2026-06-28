create extension if not exists pgcrypto;

create type project_status as enum ('planned', 'active', 'on_hold', 'completed', 'cancelled');
create type project_priority as enum ('low', 'medium', 'high', 'critical');

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) >= 2),
  description text not null check (char_length(description) >= 10),
  objective text not null check (char_length(objective) >= 10),
  client_name text not null check (char_length(client_name) >= 2),
  status project_status not null default 'planned',
  priority project_priority not null default 'medium',
  start_date date not null,
  due_date date not null,
  owner_id uuid not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint projects_due_date_after_start_date check (due_date >= start_date)
);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger projects_set_updated_at
before update on public.projects
for each row execute function public.set_updated_at();

alter table public.projects enable row level security;
create policy "Authenticated users can manage projects"
on public.projects for all
to anon, authenticated
using (true)
with check (true);
