## Goal

Mirror every new **waitlist signup** and **contact message** from Lovable Cloud into your own Supabase project, so you have a copy you control and can query/export from your own dashboard.

The Lovable Cloud database stays the source of truth (the app keeps writing there). Your Supabase project gets a real-time copy via a fire-and-forget server-side write right after each Lovable Cloud insert.

## Step 1 — You: create your Supabase project (~3 min)

1. Go to **https://supabase.com** → sign up / log in.
2. Click **New Project**.
   - Name: `selah-mirror` (or anything).
   - Database password: generate a strong one and save it somewhere safe.
   - Region: pick whatever's closest to you.
3. Wait ~1 minute for it to provision.
4. In the left sidebar, click the **gear icon (Project Settings) → API**. You'll need two values from this page in Step 3:
   - **Project URL** (looks like `https://abcd1234.supabase.co`)
   - **service_role** key (under "Project API keys" — click reveal). ⚠️ Treat this like a password.

## Step 2 — You: create the two mirror tables

In your new Supabase project, click **SQL Editor → New query**, paste this, and click **Run**:

```sql
create table public.waitlist_signups_mirror (
  id uuid primary key default gen_random_uuid(),
  source_id uuid unique,            -- the original Lovable Cloud row id
  email text not null,
  created_at timestamptz not null default now()
);

create table public.contact_messages_mirror (
  id uuid primary key default gen_random_uuid(),
  source_id uuid unique,
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- RLS on; only the service role (which we'll use server-side) can write.
alter table public.waitlist_signups_mirror enable row level security;
alter table public.contact_messages_mirror enable row level security;
```

The `source_id unique` constraint makes the mirror **idempotent** — if a write retries, it won't duplicate.

## Step 3 — Me: store your credentials securely

Once Steps 1–2 are done, I'll request two secrets via the secrets dialog:
- `MIRROR_SUPABASE_URL` — your Project URL
- `MIRROR_SUPABASE_SERVICE_ROLE_KEY` — your service_role key

These are stored encrypted and only available to server code — never sent to the browser.

## Step 4 — Me: build the mirror

- New file `src/lib/mirror/mirror-client.server.ts` — creates a separate Supabase admin client pointed at your project, using the secrets from Step 3. Server-only filename so it can never leak into the bundle.
- Edit `src/lib/landing/waitlist.functions.ts` — after the successful insert into Lovable Cloud, fire-and-forget an upsert into `waitlist_signups_mirror` keyed on `source_id`. Errors are logged but don't break the user's signup.
- Edit `src/lib/landing/contact.functions.ts` — same pattern for `contact_messages_mirror`.
- Both writes use `.upsert({ ... }, { onConflict: 'source_id' })` so retries are safe.

## Step 5 — Verification

After deploy, I'll:
1. Submit a test waitlist signup and a test contact message from the live site.
2. Ask you to refresh **Table Editor → waitlist_signups_mirror** and **contact_messages_mirror** in your Supabase dashboard to confirm both rows landed.

## What this gives you

- Your own Supabase dashboard with full SQL Editor / Table Editor / CSV export.
- Independent backup of every signup + message.
- No change to how the app currently works — Lovable Cloud stays primary.

## What this is NOT

- Not a migration off Lovable Cloud (the app still uses it).
- Not a two-way sync (your Supabase is read/export-only; if you edit a row there it doesn't flow back).
- Not retroactive — only data created **after** Step 4 ships gets mirrored. (If you also want to backfill the existing rows, say so and I'll add a one-shot script.)

---

When you're ready, complete Step 1 and Step 2, then say "done" and I'll request the two secrets and ship the rest.