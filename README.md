# E3I Command Center

Professional web application shell for E3I Soluções to manage demands, projects, validations, documentation, risks, decisions, tasks and relationships between demands.

## Stack

- Next.js App Router with TypeScript
- Tailwind CSS and shadcn/ui conventions
- Supabase client preparation for PostgreSQL-backed persistence
- React Hook Form and Zod-ready validation structure
- Lucide React icons and Recharts dependency for future analytics

## E3I method

The product architecture is organized around the four E3I phases:

1. Evidence
2. Structure
3. Intelligence
4. Impact

The current implementation intentionally avoids fake business logic. Dashboard metrics use neutral placeholders until Supabase tables, row-level security policies and application workflows are defined.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` and you will be redirected to `/dashboard`.

## Environment variables

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

The Supabase browser client in `lib/supabase/client.ts` validates that these values exist before creating a client.

## Project structure

```text
app/
  (app)/                 Authenticated application shell and module routes
  globals.css            Tailwind theme tokens and brand identity
components/
  dashboard/             Dashboard-specific reusable blocks
  layout/                App shell, sidebar and navigation configuration
  states/                Empty, loading and error state components
  ui/                    shadcn-style primitives
lib/
  supabase/              Supabase integration boundary
  validations/           Zod schemas for form validation
```

## Current modules

- Dashboard
- Projects
- Demands
- Validations
- Documents
- Risks
- Decisions
- Settings

## How to evolve

1. Model the PostgreSQL schema in Supabase for organizations, profiles, demands, projects, validations, documents, risks, decisions, tasks and demand relationships.
2. Enable Supabase row-level security before exposing live data.
3. Add server-side data access boundaries under `lib/` or route-specific data modules.
4. Build forms with React Hook Form and Zod schemas in `lib/validations`.
5. Replace placeholder dashboard values with query-backed metrics and Recharts visualizations.
6. Keep shared UI primitives in `components/ui` and domain-specific components close to their modules.
