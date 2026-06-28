# e3i-command-center

E3I Command Center manages organizations, user profiles, projects, demands, demand relationships, E3I validations, Markdown documents, risks, decisions, and tasks.

## Database setup

The initial Supabase/PostgreSQL schema lives in [`db/migrations/20260628000000_initial_schema.sql`](db/migrations/20260628000000_initial_schema.sql). Example E3I data lives in [`db/seed.sql`](db/seed.sql).

### Run in the Supabase SQL Editor

1. Open your Supabase project dashboard.
2. Go to **SQL Editor**.
3. Paste and run the contents of `db/migrations/20260628000000_initial_schema.sql`.
4. Paste and run the contents of `db/seed.sql` to load example data.

### Run with the Supabase CLI

If this repository is linked to a Supabase project, you can run the migration and seed data with `psql` through the Supabase database connection string:

```bash
psql "$SUPABASE_DB_URL" -f db/migrations/20260628000000_initial_schema.sql
psql "$SUPABASE_DB_URL" -f db/seed.sql
```

For a local Supabase stack, copy or symlink the migration into your Supabase migrations folder and run:

```bash
supabase db reset
```

## Schema notes

- All application tables use UUID primary keys.
- Tables include `created_at` and `updated_at` timestamps, with triggers to refresh `updated_at` on updates.
- Foreign keys connect organizations, profiles, projects, demands, validations, documents, risks, decisions, and tasks.
- Status and priority columns use check constraints for MVP-safe values.
- Common filters have supporting indexes, including project/status, assignee/status, due date, and GIN indexes for tag arrays.
- Row Level Security is enabled on all application tables so policies can be added as authorization rules mature.
- Documents store Markdown in the `content_markdown` column.
- Tags are stored as `text[]` arrays for the MVP.
