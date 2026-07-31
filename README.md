# SapioOS Website

Marketing website + waitlist for [SapioOS](https://sapioos.com.au) — a CRM-led operating system for Australian NDIS providers.

## Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4
- **Database:** Supabase (Postgres) — `waitlist_signups` table
- **Email:** Resend (waitlist confirmation + internal notifications)
- **Hosting:** Vercel

## Local development

```bash
npm install
cp .env.example .env.local  # then fill in values
npm run dev
```

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Hero, problem, product features, positioning, waitlist |
| `/product` | Five-layer product deep-dive |
| `/why-sapio` | Honest comparison vs Lumary, ShiftCare, Brevity, etc. |
| `/pricing` | Tier preview + NFP note |
| `/security` | Data residency, RLS, audit log, consent versioning |
| `/about` | Why we built SapioOS |
| `/contact` | Contact form |
| `/legal/privacy` | Privacy policy |
| `/legal/terms` | Terms of service |

## API routes

- `POST /api/waitlist` — saves to Supabase + sends confirmation + internal notification
- `POST /api/contact` — sends email via Resend

## Database setup

Create a Supabase project (AU region recommended), then in SQL Editor:

```sql
create table public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null unique,
  name text,
  org text,
  role text,
  provider_size text,
  current_software text,
  biggest_pain text,
  source text default 'website',
  contacted_at timestamptz
);

create index waitlist_signups_created_at_idx on public.waitlist_signups (created_at desc);

alter table public.waitlist_signups enable row level security;
-- No public read/write policies — only the service role key can access this table from the API.
```

## Environment variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=
WAITLIST_FROM_EMAIL=hello@sapioos.com.au
WAITLIST_NOTIFY_EMAIL=kevinmalana@gmail.com
```

## Deploy

```bash
bash /root/.openclaw/secrets/deploy-prod.sh /root/.openclaw/workspace/sapio-website
```
