# Huurbaken

Website for **Huurbaken**, a fictional German company that buys rented homes and buildings directly from their owners.
Primary goal: **property owners leave their details so Huurbaken can contact them.**

Built for the Marstark 24-Hour Build Challenge. Everything (logo, copy, illustration) is original. Test data only.

- **Live:** _add your HTTPS URL here_
- **Languages:** Dutch (default) and English, with a language switch that keeps you on the same page (`/nl/...`, `/en/...`)
- **Pages:** Home (hero + lead form, why, how it works, what we buy, FAQ, CTA), About, Contact (full lead form), Privacy

## Stack

Next.js 16 (App Router, TypeScript) · Tailwind CSS 4 · Zod (shared client/server validation) · self-hosted fonts via Fontsource · deployable on Vercel or Netlify.

## Brand identity

**Logo:** a house with a glowing window and light rays, a *baken* (beacon) for landlords who want to sell.
Files in `public/`: `logo.svg` (mark + wordmark), `logo-white.svg` (for dark backgrounds), `logo-mark.svg` (mark only).
Favicon: `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`, `public/icon-192.png`, `public/icon-512.png`.

| Name | Hex | Use |
|---|---|---|
| Baken Navy | `#0F2A43` | Primary, text, header/hero |
| Navy deep | `#091C2E` | Footer |
| Beacon Amber | `#F4A62A` | Primary buttons, accents |
| Amber deep | `#C9820B` | Wordmark accent on light backgrounds |
| Canal Teal | `#2B7A78` | Secondary accent, eyebrows |
| Paper | `#F8F5EF` | Page background |
| Ink | `#1D2A38` | Body text |

**Fonts:** *Fraunces* (headings, a warm serif that feels established) and *Inter* (body/UI). Both open source (SIL OFL).

## Lead form

`components/LeadForm.tsx` validates on the client and `app/api/leads/route.ts` validates again on the server with the same Zod schema (`lib/schema.ts`).
Spam protection: hidden honeypot field and a small per-IP rate limit. Accessible: labels, `aria-invalid`, focus on first error, live success state.

Every valid lead is logged server-side (`[lead] {...}`). Optionally set environment variables (see `.env.example`) to also:

- **Store in Supabase:** create the table below and set `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`
- **Email a notification via Resend:** set `RESEND_API_KEY` + `LEADS_TO_EMAIL` (+ `LEADS_FROM_EMAIL`)

```sql
create table leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  name text, email text, phone text, city text, address text,
  property_type text, units int, message text, locale text
);
alter table leads enable row level security; -- inserts happen with the service role key only
```

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000  (redirects to /nl or /en by browser language)
npm run build && npm start
```

## Deploy (Netlify)

Live at https://huurbaken.netlify.app. Build settings come from `netlify.toml`; Netlify detects Next.js automatically (API route and proxy included).

1. Push this repo to GitHub.
2. In Netlify, import the repo (Add new project → Import an existing project → GitHub).
3. Optionally add the env vars from `.env.example` under Site configuration → Environment variables, then deploy. HTTPS is automatic.

## SEO and quality

Per-language metadata, `hreflang` alternates, canonical URLs, `sitemap.xml`, `robots.txt`, Organization and FAQ JSON-LD, semantic HTML, skip link, visible focus states, reduced-motion support, responsive from 320 px up.
