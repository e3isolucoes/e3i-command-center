# E3I Command Center Architecture

The application uses the Next.js App Router with TypeScript, Tailwind CSS, shadcn/ui-style primitives, Supabase and Zod.

## Data persistence

Core business records must be persisted in Supabase/PostgreSQL. Local storage is not used for demands, projects, validations, documents or impact records.

## Initial domains

- Demands: client needs and business opportunities.
- Projects: structured initiatives with ownership and milestones.
- Validations: experiments, decision criteria and approvals.
- Documents: traceable evidence, decisions and impact narratives.
