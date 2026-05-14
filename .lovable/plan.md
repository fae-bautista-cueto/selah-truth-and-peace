## Goal

Send an email to **faemariam90@gmail.com** whenever:
1. Someone joins the waitlist
2. Someone sends a message to the "Ask Selah" chatbot

## Heads up about "default sender"

Lovable Emails always sends from your own verified subdomain (e.g. `notify.yourdomain.com`) — there isn't a shared default sender. So the very first step is a quick one-time email-domain setup dialog where you pick a domain and add 2 NS records at your registrar. Until DNS verifies (can take minutes to a few hours), I'll still scaffold everything; emails will start flowing automatically once verification completes.

If you don't have a domain handy, an alternative is to **skip email entirely** and instead show new signups + chat messages inside an in-app admin page you log into. Tell me if you'd prefer that route — otherwise I'll proceed with email.

## Plan (assuming email path)

### 1. Email infrastructure
- Open the email setup dialog so you can configure a sender subdomain.
- Set up the email queue + tables (suppression, send log, unsubscribe tokens).
- Scaffold the transactional email server route + unsubscribe page.

### 2. Two notification email templates
Create two React Email templates in `src/lib/email-templates/`:
- `waitlist-signup-notification.tsx` — "New waitlist signup: <email>" with timestamp.
- `chat-message-notification.tsx` — "New question on Ask Selah" showing the visitor's message (truncated if long) and timestamp.

Register both in `registry.ts`.

### 3. Wire the waitlist trigger
In `src/lib/landing/waitlist.functions.ts`, after a successful insert, send the waitlist notification to `faemariam90@gmail.com` (idempotency key: `waitlist-notify-<signup-id>` so retries don't double-send). Failures to send are logged but do not break signup.

### 4. Wire the chatbot trigger
In `src/routes/api/chat.ts`, before streaming the AI response, fire-and-forget a notification email containing the latest user message. Idempotency key based on a hash of message + timestamp. Done server-side so the user's chat experience isn't blocked.

> Note: you chose **every user message** — this can get noisy if traffic picks up. I'll add a tiny safety cap (skip notification if the same visitor sends >10 messages in 5 min) to protect your inbox from runaway loops. Say the word if you'd rather have zero throttling.

### 5. Admin recipient
Hardcode `faemariam90@gmail.com` as the notify address (single constant in a shared config file) so it's easy to change later.

## Files touched

- New: `src/lib/email-templates/waitlist-signup-notification.tsx`
- New: `src/lib/email-templates/chat-message-notification.tsx`
- New: `src/lib/email/send.ts` (helper)
- New: `src/lib/email/admin.ts` (admin email constant + tiny rate-limiter)
- New: `src/routes/unsubscribe.tsx` (required by the email system)
- Edit: `src/lib/email-templates/registry.ts`
- Edit: `src/lib/landing/waitlist.functions.ts`
- Edit: `src/routes/api/chat.ts`
- Plus auto-generated infra (queue tables, server routes for send/unsubscribe/suppression).

## What you'll need to do

1. When the setup dialog appears, enter a domain you own and add 2 NS records at your registrar.
2. That's it — once DNS verifies, both notifications go live automatically.

Ready to build, or want the in-app admin page alternative instead?