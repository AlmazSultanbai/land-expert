# Land Expert

Land Expert is a Next.js MVP for analyzing and prioritizing land plots for development.

## What is included

- dashboard with KPI cards and priority distribution
- editable plot registry
- plot detail page with score breakdown and recommendation
- configurable scoring weights and penalties
- CSV/XLSX import with column mapping
- Supabase-ready schema and client wiring

## Pages

- `/` dashboard
- `/plots` registry
- `/plots/[id]` plot details
- `/import` import workbench
- `/settings` scoring configuration

## Local run

```bash
npm install
npm run dev
```

## Environment

Copy `.env.example` to `.env.local` and fill:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Without these variables, the app runs on seeded local data and keeps edits in `localStorage`.

## Supabase

Database schema: [schema.sql](/Users/almaz/Downloads/Land_Expert/supabase/schema.sql)

## Deploy target

Target production domain:

- `land.confi.club`
