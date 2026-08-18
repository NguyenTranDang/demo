# LSBAI — Local Brand Scaling AI

An AI-powered lead conversion system for local roofing companies. This repo is the
**master demo**, configured for a fictional company, **Summit Roofing Co.** (San Antonio, TX),
built so the same codebase can be reconfigured for real clients later by editing one file.

Visitor → Landing Page → AI Roofing Assistant → Lead Qualification → Lead Created →
Business Notification → Appointment Booking → Business Dashboard.

## Runs with zero configuration

Every feature works out of the box with no API keys set, via **Demo Mode fallbacks**:

| Feature | With real keys | Without keys (Demo Mode) |
|---|---|---|
| AI Assistant | OpenAI (`gpt-4o-mini`), full conversational qualification | Rule-based scripted qualification flow, same UI |
| Lead storage | Supabase Postgres | In-memory store (seeded with sample leads), per server process |
| Business notification email | Resend | Skipped, shown in UI as "Demo Mode" |
| Appointment booking | Real Calendly URL | Placeholder Calendly URL |

This means you can clone, `npm install`, `npm run dev`, and demo the entire flow —
landing page → chat → lead capture → dashboard → booking — in under three minutes,
before configuring anything.

## Project structure

```
app/
  page.tsx                 Landing page
  layout.tsx                Root layout, fonts, metadata
  globals.css                Base styles, roofline motif CSS
  dashboard/page.tsx         Business dashboard (client-rendered)
  api/
    chat/route.ts            AI assistant endpoint (OpenAI or demo fallback)
    leads/route.ts            List + create leads
    leads/[id]/route.ts        Update lead status
    leads/demo/route.ts        "Create Demo Lead" button endpoint

components/
  landing/                  Website sections (Hero, Services, FAQ, etc.)
  ai-assistant/              Floating chat widget + qualification UI
  dashboard/                  Stats cards, pipeline view, leads table

config/
  business.ts                MASTER CONFIG — business name, services, FAQ, colors, Calendly URL, etc.
  knowledge-base.ts            AI-facing knowledge base derived from business.ts

lib/
  ai/
    system-prompt.ts          OpenAI system prompt builder
    openai-client.ts           OpenAI SDK wrapper, structured JSON output
    demo-assistant.ts          Rule-based fallback assistant
  supabase.ts                 Supabase client (null when unconfigured)
  demo-store.ts                 In-memory lead store + seed data
  leads.ts                       Unified leads data-access layer
  notify.ts                       Resend email notification helper

types/
  lead.ts, chat.ts             Shared TypeScript types

supabase/schema.sql           Database schema + RLS policies
.env.example                  All environment variables
```

## Reconfiguring for a new client

Everything client-specific — business name, location, services, FAQ, reviews, brand
colors, Calendly URL — lives in **`config/business.ts`**. The AI's knowledge base
(`config/knowledge-base.ts`) is derived automatically from that same file, so the
website and the AI assistant always stay in sync.

To turn this into "Elite Roofing" in Houston: edit the values in `config/business.ts`
only. No other file should ever need a business name, city, or service hardcoded into it.

## Local development

```bash
npm install
cp .env.example .env.local   # optional — the app runs without this
npm run dev
```

Visit `http://localhost:3000` for the website and `http://localhost:3000/dashboard`
for the business dashboard.

## Environment variables

See `.env.example`. All are optional — set only the ones for the services you want live:

- `OPENAI_API_KEY` — enables the real conversational AI assistant (`gpt-4o-mini`)
- `SUPABASE_URL`, `SUPABASE_ANON_KEY` — enables persistent lead storage
- `RESEND_API_KEY`, `LEAD_NOTIFICATION_EMAIL`, `RESEND_SENDING_DOMAIN` — enables real
  email notifications on new leads
- `NEXT_PUBLIC_CALENDLY_URL` — your real Calendly scheduling link

Secret keys (`OPENAI_API_KEY`, `SUPABASE_ANON_KEY`, `RESEND_API_KEY`) are only ever read
in server-side API routes (`app/api/**/route.ts`) and are never bundled into client-side
JavaScript.

## Supabase setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor to create the `leads` table, indexes, and
   row-level-security policies.
3. Copy the project URL and anon key into `SUPABASE_URL` / `SUPABASE_ANON_KEY`.

The RLS policies in `schema.sql` are scoped for a single-tenant demo (anon insert/select/
update). Before onboarding a second real client on shared infrastructure, add a
`business_id` column and switch to authenticated, tenant-scoped policies — see the
comment in `schema.sql`.

## Resend setup

1. Verify a sending domain in Resend (or use their test domain while developing).
2. Set `RESEND_API_KEY`, `RESEND_SENDING_DOMAIN`, and `LEAD_NOTIFICATION_EMAIL`
   (the business owner's inbox).

## Calendly setup

Set `NEXT_PUBLIC_CALENDLY_URL` to the business's real Calendly event link. It's used
both in the "Schedule an Estimate" button after a lead is captured and in `config/business.ts`
as the fallback default.

## Deploying to Vercel

```bash
npm i -g vercel   # if you don't already have it
vercel
```

Or connect the repo in the Vercel dashboard. Then add the environment variables from
`.env.example` under Project Settings → Environment Variables. No variables are required
for the initial deploy — the app will run fully in Demo Mode until you add them.

## Demo script (under 3 minutes)

1. Land on the homepage — note the trust indicators and the two CTAs.
2. Click **"Talk to Our AI Assistant"** (bottom-right widget opens).
3. Type: *"I need a new roof."*
4. Answer the assistant's short follow-up questions (property type, ZIP, urgency, name,
   phone, email) — it asks one at a time, never a form dump.
5. Watch the **"🔥 Lead Captured"** confirmation appear, with the option to schedule an
   estimate via Calendly or defer.
6. Open **`/dashboard`** in a new tab — the new lead appears at the top of the table,
   and the stats/pipeline update.
7. Optionally click **"Create Demo Lead"** on the dashboard to show a second lead
   without going through the chat again.

## Error handling

- Invalid/missing lead fields are rejected server-side with clear messages
  (`app/api/leads/route.ts`).
- AI API failures fall back to the rule-based demo assistant rather than breaking the chat.
- Supabase/Resend failures are logged and fall back to demo behavior rather than
  crashing the request.
- The dashboard shows loading skeletons, an empty state, and inline error banners.
