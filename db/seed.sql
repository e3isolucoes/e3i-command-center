-- Example E3I Command Center seed data.
-- Run after the initial schema migration. User profile rows are omitted because
-- public.user_profiles.id references auth.users(id), which is created by Supabase Auth.

insert into public.organizations (id, name, slug, description, tags)
values (
  '11111111-1111-1111-1111-111111111111',
  'E3I Demo Organization',
  'e3i-demo',
  'Example organization for exploring effectiveness, efficiency, and integration workflows.',
  array['demo', 'e3i']
);


insert into public.projects (id, organization_id, owner_id, name, description, status, start_date, target_date, tags)
values (
  '33333333-3333-3333-3333-333333333333',
  '11111111-1111-1111-1111-111111111111',
  null,
  'Command Center MVP',
  'Initial operating picture for tracking demands, validations, risks, decisions, and tasks.',
  'active',
  '2026-06-01',
  '2026-09-30',
  array['mvp', 'command-center']
);

insert into public.demands (id, project_id, created_by, assigned_to, title, description, demand_type, priority, status, source, acceptance_criteria, tags)
values
  (
    '44444444-4444-4444-4444-444444444444',
    '33333333-3333-3333-3333-333333333333',
    null,
    null,
    'Unified demand intake',
    'Capture mission demands with consistent status, priority, ownership, and validation metadata.',
    'capability',
    'high',
    'approved',
    'Stakeholder workshop',
    'Users can create, filter, and review demands by project, status, and priority.',
    array['intake', 'effectiveness']
  ),
  (
    '55555555-5555-5555-5555-555555555555',
    '33333333-3333-3333-3333-333333333333',
    null,
    null,
    'Markdown decision records',
    'Maintain lightweight decision and planning documents in Markdown.',
    'requirement',
    'medium',
    'in_progress',
    'Architecture review',
    'Published documents render Markdown and remain linked to related demands.',
    array['documents', 'integration']
  );

insert into public.demand_relationships (source_demand_id, target_demand_id, relationship_type, description)
values (
  '55555555-5555-5555-5555-555555555555',
  '44444444-4444-4444-4444-444444444444',
  'depends_on',
  'Decision records depend on the common demand intake model.'
);

insert into public.e3i_validations (demand_id, validator_id, effectiveness_score, efficiency_score, integration_score, overall_status, findings, recommendations, validated_at, tags)
values (
  '44444444-4444-4444-4444-444444444444',
  null,
  5,
  4,
  4,
  'conditional',
  'The intake model supports core mission outcomes and has clear integration points.',
  'Add dashboard metrics after the MVP workflow is stable.',
  now(),
  array['e3i', 'validation']
);

insert into public.documents (id, organization_id, project_id, demand_id, author_id, title, content_markdown, status, tags)
values (
  '66666666-6666-6666-6666-666666666666',
  '11111111-1111-1111-1111-111111111111',
  '33333333-3333-3333-3333-333333333333',
  '55555555-5555-5555-5555-555555555555',
  null,
  'E3I MVP Operating Note',
  '# E3I MVP Operating Note\n\nThis document captures the initial operating model for demand review, validation, and decision tracking.\n\n## E3I Focus\n\n- Effectiveness: demand outcomes are explicit.\n- Efficiency: ownership and status are visible.\n- Integration: documents, risks, decisions, and tasks link back to demands.',
  'published',
  array['markdown', 'operating-model']
);

insert into public.risks (id, project_id, demand_id, owner_id, title, description, probability, impact, status, mitigation_plan, tags)
values (
  '77777777-7777-7777-7777-777777777777',
  '33333333-3333-3333-3333-333333333333',
  '44444444-4444-4444-4444-444444444444',
  null,
  'Unclear validation criteria',
  'Teams may interpret E3I validation scoring inconsistently without shared examples.',
  3,
  4,
  'monitoring',
  'Publish example validations and review criteria during onboarding.',
  array['validation', 'process']
);

insert into public.decisions (id, project_id, demand_id, decided_by, title, context, decision, status, decided_at, tags)
values (
  '88888888-8888-8888-8888-888888888888',
  '33333333-3333-3333-3333-333333333333',
  '55555555-5555-5555-5555-555555555555',
  null,
  'Use Markdown for MVP documents',
  'The MVP needs portable, low-friction document storage that can evolve later.',
  'Store document bodies as Markdown text in the documents table.',
  'approved',
  now(),
  array['documents', 'mvp']
);

insert into public.tasks (id, project_id, demand_id, assigned_to, created_by, title, description, status, priority, due_date, tags)
values (
  '99999999-9999-9999-9999-999999999999',
  '33333333-3333-3333-3333-333333333333',
  '44444444-4444-4444-4444-444444444444',
  null,
  null,
  'Review demand intake workflow',
  'Confirm required filters and status transitions with pilot users.',
  'todo',
  'high',
  '2026-07-15',
  array['pilot', 'workflow']
);
