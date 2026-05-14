## Got the Supabase URL — here's what's next

Thanks! I've noted your project URL: `https://bxepxgmijozzstqmnxgc.supabase.co`

Before I can wire up the mirror, I still need two things from you:

### 1. Confirm the mirror tables exist
Did you run the SQL block from Step 2 of the plan in your new Supabase project's **SQL Editor**? It creates `waitlist_signups_mirror` and `contact_messages_mirror` with RLS enabled. If not, please run it now and reply "tables done".

### 2. The service_role key
The URL alone isn't enough — I also need the **service_role key** (the secret one, not the anon key). You'll find it in your Supabase project at:
**Project Settings → API → Project API keys → `service_role` (click "Reveal")**

⚠️ Treat it like a password. Once you have it ready, I'll pop the secrets dialog so you can paste both values securely (`MIRROR_SUPABASE_URL` and `MIRROR_SUPABASE_SERVICE_ROLE_KEY`). The URL never gets hardcoded — both go into encrypted server-only env vars.

### Then I'll ship Steps 4–5
- Create `src/lib/mirror/mirror-client.server.ts` (separate admin client for your project)
- Edit `waitlist.functions.ts` and `contact.functions.ts` to fire-and-forget upsert into the mirror tables, keyed on `source_id` (idempotent, won't duplicate on retry)
- You submit a test signup + contact message → confirm rows land in your Supabase Table Editor

---

**Reply with:**
- "tables done" (if you've run the SQL), or "need the SQL again" and I'll repaste it
- Then I'll trigger the secrets dialog for the service_role key
