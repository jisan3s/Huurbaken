# Huurbaken

Website for **Huurbaken**, a fictional German company (Huurbaken GmbH, Berlin) that buys rented homes and buildings directly from their owners, through its own office in Amsterdam.
Primary goal: **property owners leave their details so Huurbaken can contact them.**

Built for the Marstark 24-Hour Build Challenge. Everything (logo, copy, illustration) is original. Test data only.

- **Live:** https://huurbaken.netlify.app (redirects to `/nl` or `/en` by browser language)
- **Repository:** https://github.com/jisan3s/Huurbaken
- **Languages:** Dutch (default) and English, with a language switch that keeps you on the same page (`/nl/...`, `/en/...`)
- **Company and market:** German company as the brief specifies, with a Netherlands office in Amsterdam; buys rented homes and buildings throughout the Netherlands
- **Pages:** Home (hero + lead form, why, how it works, what we buy, FAQ, CTA), About, Contact (full lead form), Privacy, Company details (German Impressum plus Dutch KvK branch), branded 404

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
| Amber deep | `#9A6204` | Wordmark accent and icons on light backgrounds (4.7:1 on Paper) |
| Canal Teal | `#246A68` | Secondary accent, eyebrows (5.2:1 on Paper 2) |
| Paper | `#F8F5EF` | Page background |
| Ink | `#1D2A38` | Body text |

**Fonts:** *Fraunces* (headings, a warm serif that feels established) and *Inter* (body/UI). Both open source (SIL OFL).

## Lead form

`components/LeadForm.tsx` validates on the client and `app/api/leads/route.ts` validates again on the server with the same Zod schema (`lib/schema.ts`).
Spam protection: hidden honeypot field and a small per-IP rate limit. Accessible: labels, `aria-invalid`, focus on first error, live success state.

### Where leads go

The API route is the single entry point: it validates, rate-limits, then delivers each lead to every channel that applies.

| Channel | Setup | Result |
|---|---|---|
| **Netlify Forms** (default on Netlify) | Netlify UI → Forms → **Enable form detection**, redeploy. Then Forms → Notifications → add an email notification. | Every lead is listed under Forms → `lead` and emailed to the business. Form definition: `public/__forms.html`. |
| Resend email (optional) | `RESEND_API_KEY` + `LEADS_TO_EMAIL` (+ `LEADS_FROM_EMAIL`) | Formatted notification email per lead |
| Supabase (optional) | Create the table below, set `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` | Row in the `leads` table |

The owner only sees "we have received your request" when at least one channel accepted the lead; otherwise the form shows an error so no lead is silently lost. Every lead is also logged server-side (`[lead] {...}`). In local development no channel applies, so leads are only logged. Set `NETLIFY_FORMS=off` to skip Netlify Forms.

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

Per-page titles and meta descriptions, `hreflang` alternates (nl, en, x-default), canonical URLs, `sitemap.xml`, `robots.txt`, Organization and FAQ JSON-LD, semantic HTML, skip link, visible focus states, reduced-motion support, responsive from 320 px up.
Lighthouse (production build): Accessibility 100, Best Practices 100, SEO 100; Performance 96–100.

## Key decisions

- **Form first.** The lead form sits in the hero on every screen size: the site exists to collect owner details, so the shortest path wins (4 required fields + consent). The contact page has the longer form for owners who want a sharper offer.
- **One validation schema** (`lib/schema.ts`) shared by browser and server, so error messages and rules can never drift apart.
- **Honest delivery.** The success message is only shown when the lead reached the business (see *Where leads go*).
- **Static where possible.** All pages are pre-rendered per language; only the lead API runs on the server.
- **Language in the URL** (`/nl`, `/en`) rather than a cookie, so every page is shareable and indexable in both languages; the switch keeps you on the same page and scroll position.
- **Original brand.** Beacon-house logo, Fraunces + Inter, navy/amber palette chosen to feel established and calm for a large financial decision; all colours used for text meet WCAG AA.

## How it was built

I built Huurbaken with an AI coding agent (Claude Code). The agent wrote and refactored most of the code; I set the direction, made the product calls and decided when something was done. Nothing counted as finished until it was verified in a real browser and on the live deploy.

**How I worked**

1. **Build** a feature with the agent, in small reviewable steps.
2. **Verify** it the way a visitor would: in a real browser, in both languages, at 390 px, 768 px and desktop, with the keyboard, and on the live Netlify site, not only locally.
3. **Review** the whole site against the brief by having the agent audit it in three roles: a property owner, a QA engineer and a hiring reviewer, scoring each and listing issues by severity, with "could not verify" instead of guesses.
4. **Fix** the top issues, re-test, and commit each fix separately with a message that explains why.

**What that loop caught**

- **Leads were not reaching the business.** The form showed "received" while leads only went to a server log. Leads now go to Netlify Forms, and the success message only appears when a lead was actually accepted. Verified with a test lead in the Netlify dashboard.
- **Navigation jumped to the wrong section.** Opening About or switching language scrolled halfway down the page. The root cause was a `scroll-padding-top` (80 px) larger than the sticky header (72 px), which made Next.js treat each new page as off-screen. Fixed at the source, not patched per link.
- **Accessibility gaps** a quick look would miss: low-contrast brand colours, English screen-reader labels on Dutch pages, no Escape on the mobile menu, focus lost after submitting. Lighthouse accessibility went from 97 to 100.
- **Unknown URLs** fell through to Next.js's unstyled 404; they now get the branded, localized page.

**Decisions that were mine**

- Netlify for hosting, with GitHub-connected deploys so every push goes live.
- Netlify Forms as the default lead channel (no keys needed), with Resend and Supabase as optional extras.
- Keeping Huurbaken a **German company** as the brief says, but giving it a Dutch office in Amsterdam (+31 phone, KvK branch): the site speaks to Dutch landlords in Dutch, so they get a local address and phone number, while the legal page shows both the German registration (Impressum) and the Dutch branch.
