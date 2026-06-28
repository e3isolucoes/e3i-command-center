# e3i-command-center

## Supabase configuration

The application persists projects, demands, validations, documents, risks, decisions and tasks in Supabase/PostgreSQL.

Create a local `.env.local` file with the public Supabase project URL and anonymous key:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

Do not commit real Supabase credentials to the repository.
