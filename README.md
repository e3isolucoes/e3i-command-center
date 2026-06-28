# E3I Command Center

E3I Command Center is a professional command center for managing demands, projects, validations, documentation and impact using the E3I method: Evidence, Structure, Intelligence and Impact.

## Product intent

The product helps E3I transform ideas, client needs and business opportunities into validated, documented and traceable projects. It prioritizes clarity, traceability and business value for non-technical users and specialists.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui-style primitives
- Supabase/PostgreSQL
- Zod validation
- React Hook Form-ready dependencies

## Getting started

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run typecheck
npm run build
```

## Database

SQL migrations live in `db/migrations`. Core business data must be persisted in Supabase/PostgreSQL and must not rely on local storage.
