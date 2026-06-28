create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  demand_id uuid not null references public.demands(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  document_type text not null check (document_type in ('user_story','acceptance_criteria','executive_summary','execution_plan','risk_matrix','requirements_document')),
  title text not null,
  content_markdown text not null,
  version integer not null default 1,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users(id)
);

create index if not exists documents_demand_id_created_at_idx on public.documents(demand_id, created_at desc);
create index if not exists documents_type_idx on public.documents(document_type);
