-- Initial Supabase/PostgreSQL schema for E3I Command Center.
-- Run this migration in the Supabase SQL Editor or via the Supabase CLI.

create extension if not exists "pgcrypto";

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  organization_id uuid references public.organizations(id) on delete set null,
  display_name text not null,
  email text not null,
  role text not null default 'member',
  title text,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint user_profiles_role_check check (role in ('owner', 'admin', 'member', 'viewer'))
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  owner_id uuid references public.user_profiles(id) on delete set null,
  name text not null,
  description text,
  status text not null default 'active',
  start_date date,
  target_date date,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint projects_status_check check (status in ('planning', 'active', 'on_hold', 'completed', 'archived')),
  constraint projects_date_order_check check (target_date is null or start_date is null or target_date >= start_date)
);

create table public.demands (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  created_by uuid references public.user_profiles(id) on delete set null,
  assigned_to uuid references public.user_profiles(id) on delete set null,
  title text not null,
  description text,
  demand_type text not null default 'capability',
  priority text not null default 'medium',
  status text not null default 'draft',
  source text,
  acceptance_criteria text,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint demands_type_check check (demand_type in ('capability', 'requirement', 'constraint', 'dependency', 'assumption')),
  constraint demands_priority_check check (priority in ('low', 'medium', 'high', 'critical')),
  constraint demands_status_check check (status in ('draft', 'proposed', 'approved', 'in_progress', 'validated', 'rejected', 'deferred'))
);

create table public.demand_relationships (
  id uuid primary key default gen_random_uuid(),
  source_demand_id uuid not null references public.demands(id) on delete cascade,
  target_demand_id uuid not null references public.demands(id) on delete cascade,
  relationship_type text not null,
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint demand_relationships_type_check check (relationship_type in ('depends_on', 'blocks', 'duplicates', 'relates_to', 'refines', 'conflicts_with')),
  constraint demand_relationships_not_self_check check (source_demand_id <> target_demand_id),
  constraint demand_relationships_unique unique (source_demand_id, target_demand_id, relationship_type)
);

create table public.e3i_validations (
  id uuid primary key default gen_random_uuid(),
  demand_id uuid not null references public.demands(id) on delete cascade,
  validator_id uuid references public.user_profiles(id) on delete set null,
  effectiveness_score integer,
  efficiency_score integer,
  integration_score integer,
  overall_status text not null default 'pending',
  findings text,
  recommendations text,
  validated_at timestamptz,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint e3i_effectiveness_score_check check (effectiveness_score is null or effectiveness_score between 1 and 5),
  constraint e3i_efficiency_score_check check (efficiency_score is null or efficiency_score between 1 and 5),
  constraint e3i_integration_score_check check (integration_score is null or integration_score between 1 and 5),
  constraint e3i_validations_status_check check (overall_status in ('pending', 'pass', 'conditional', 'fail'))
);

create table public.documents (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  project_id uuid references public.projects(id) on delete cascade,
  demand_id uuid references public.demands(id) on delete set null,
  author_id uuid references public.user_profiles(id) on delete set null,
  title text not null,
  content_markdown text not null,
  status text not null default 'draft',
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint documents_status_check check (status in ('draft', 'review', 'published', 'archived'))
);

create table public.risks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  demand_id uuid references public.demands(id) on delete set null,
  owner_id uuid references public.user_profiles(id) on delete set null,
  title text not null,
  description text,
  probability integer not null default 3,
  impact integer not null default 3,
  status text not null default 'open',
  mitigation_plan text,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint risks_probability_check check (probability between 1 and 5),
  constraint risks_impact_check check (impact between 1 and 5),
  constraint risks_status_check check (status in ('open', 'monitoring', 'mitigated', 'accepted', 'closed'))
);

create table public.decisions (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  demand_id uuid references public.demands(id) on delete set null,
  decided_by uuid references public.user_profiles(id) on delete set null,
  title text not null,
  context text,
  decision text not null,
  status text not null default 'proposed',
  decided_at timestamptz,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint decisions_status_check check (status in ('proposed', 'approved', 'rejected', 'superseded'))
);

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  demand_id uuid references public.demands(id) on delete set null,
  assigned_to uuid references public.user_profiles(id) on delete set null,
  created_by uuid references public.user_profiles(id) on delete set null,
  title text not null,
  description text,
  status text not null default 'todo',
  priority text not null default 'medium',
  due_date date,
  completed_at timestamptz,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint tasks_status_check check (status in ('todo', 'in_progress', 'blocked', 'done', 'cancelled')),
  constraint tasks_priority_check check (priority in ('low', 'medium', 'high', 'critical'))
);

create index organizations_slug_idx on public.organizations(slug);
create index user_profiles_organization_id_idx on public.user_profiles(organization_id);
create index user_profiles_email_idx on public.user_profiles(email);
create index projects_organization_id_status_idx on public.projects(organization_id, status);
create index projects_owner_id_idx on public.projects(owner_id);
create index demands_project_id_status_idx on public.demands(project_id, status);
create index demands_assigned_to_idx on public.demands(assigned_to);
create index demands_priority_idx on public.demands(priority);
create index demands_tags_gin_idx on public.demands using gin(tags);
create index demand_relationships_source_idx on public.demand_relationships(source_demand_id);
create index demand_relationships_target_idx on public.demand_relationships(target_demand_id);
create index e3i_validations_demand_id_idx on public.e3i_validations(demand_id);
create index e3i_validations_status_idx on public.e3i_validations(overall_status);
create index documents_organization_id_idx on public.documents(organization_id);
create index documents_project_id_idx on public.documents(project_id);
create index documents_demand_id_idx on public.documents(demand_id);
create index documents_tags_gin_idx on public.documents using gin(tags);
create index risks_project_id_status_idx on public.risks(project_id, status);
create index risks_owner_id_idx on public.risks(owner_id);
create index decisions_project_id_status_idx on public.decisions(project_id, status);
create index decisions_demand_id_idx on public.decisions(demand_id);
create index tasks_project_id_status_idx on public.tasks(project_id, status);
create index tasks_assigned_to_status_idx on public.tasks(assigned_to, status);
create index tasks_due_date_idx on public.tasks(due_date);

create trigger set_organizations_updated_at
before update on public.organizations
for each row execute function public.set_updated_at();

create trigger set_user_profiles_updated_at
before update on public.user_profiles
for each row execute function public.set_updated_at();

create trigger set_projects_updated_at
before update on public.projects
for each row execute function public.set_updated_at();

create trigger set_demands_updated_at
before update on public.demands
for each row execute function public.set_updated_at();

create trigger set_demand_relationships_updated_at
before update on public.demand_relationships
for each row execute function public.set_updated_at();

create trigger set_e3i_validations_updated_at
before update on public.e3i_validations
for each row execute function public.set_updated_at();

create trigger set_documents_updated_at
before update on public.documents
for each row execute function public.set_updated_at();

create trigger set_risks_updated_at
before update on public.risks
for each row execute function public.set_updated_at();

create trigger set_decisions_updated_at
before update on public.decisions
for each row execute function public.set_updated_at();

create trigger set_tasks_updated_at
before update on public.tasks
for each row execute function public.set_updated_at();

alter table public.organizations enable row level security;
alter table public.user_profiles enable row level security;
alter table public.projects enable row level security;
alter table public.demands enable row level security;
alter table public.demand_relationships enable row level security;
alter table public.e3i_validations enable row level security;
alter table public.documents enable row level security;
alter table public.risks enable row level security;
alter table public.decisions enable row level security;
alter table public.tasks enable row level security;
