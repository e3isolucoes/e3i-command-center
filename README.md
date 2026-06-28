# e3i-command-center

React + Supabase command center for managing E3I demands.

## Setup

1. Install dependencies with `npm install`.
2. Create Supabase tables by running `supabase/demands.sql` in the Supabase SQL editor.
3. Add `.env.local` with:

```bash
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

4. Start the app with `npm run dev`.
