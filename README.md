# Aakash Singh — Personal Branding Website

Premium, Apple-level personal branding site for **Aakash Singh**, AI-Powered
Marketing Consultant, Growth Strategist & Founder — built with Next.js 14
(App Router), React 18, TypeScript, Tailwind CSS, Framer Motion, and GSAP.

## Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (custom brand tokens)
- Framer Motion (scroll reveals, micro-interactions)
- GSAP (hero growth-curve draw animation)
- next-themes (dark / light mode)
- lucide-react (icons)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm run start
```

The project has been verified to build cleanly (`npm run build`) with zero
TypeScript or ESLint errors. The only requirement at build time is outbound
internet access so `next/font/google` can fetch Sora, Inter, and Manrope —
this works automatically on Vercel or any standard host.

## Project structure

```
app/
  layout.tsx        Root layout, SEO metadata, JSON-LD schema, fonts
  page.tsx           Assembles all sections
  globals.css        Design tokens, glassmorphism utilities
  sitemap.ts          Auto-generated sitemap.xml
  robots.ts           Auto-generated robots.txt
components/
  Navbar, Hero, TrustBar, About, Services, Process, Portfolio,
  CaseStudies, ResultsCounter, Testimonials, Skills, Industries,
  Blog, Resources, FAQ, Contact, Newsletter, Footer,
  WhatsAppFloat, AIChatbot, ThemeProvider
lib/
  data.ts             All site copy & content in one place — edit here
```

## Editing content

Nearly all text (services, case studies, testimonials, FAQs, stats, contact
details, social links) lives in `lib/data.ts`. Update that file to change
copy without touching component code.

## Wiring up real integrations

1. **Calendly** — replace `site.calendly` in `lib/data.ts` with your real
   scheduling link. The button currently opens it in a new tab; swap in the
   official Calendly embed/popup widget script if you prefer an inline modal.
2. **WhatsApp** — replace `site.whatsapp` in `lib/data.ts` with
   `https://wa.me/<yournumber>`.
3. **Contact form** — `components/Contact.tsx` currently simulates a submit.
   Wire the `onSubmit` handler to your email service (Resend, SendGrid,
   Formspree) or an API route under `app/api/contact/route.ts`.
4. **Newsletter** — `components/Newsletter.tsx` simulates a subscribe.
   Connect it to your ESP (Mailchimp, ConvertKit, beehiiv) API.
5. **AI Chatbot** — `components/AIChatbot.tsx` ships with a lightweight
   rule-based responder so it works out of the box with zero config. To make
   it a true AI chatbot, create `app/api/chat/route.ts` that calls the
   Anthropic API (or your provider of choice) and swap `generateReply()` for
   a `fetch("/api/chat")` call.
6. **OG image** — replace `public/og-image.jpg` with a real 1200×630 social
   preview image.
7. **Favicon** — add a real `favicon.ico` to `/app` or `/public`.

## SEO & performance

- Full metadata (title templates, OpenGraph, Twitter cards) in `app/layout.tsx`
- JSON-LD structured data for `Person`, `ProfessionalService`, and `WebSite`
- Auto-generated `sitemap.xml` and `robots.txt`
- `next/font` self-hosts and optimizes Sora, Inter, and Manrope (no layout shift)
- Semantic HTML, skip-to-content link, visible focus rings, `prefers-reduced-motion` respected throughout
- Images configured for AVIF/WebP via `next.config.js`

## Brand tokens

| Token | Value |
|---|---|
| Primary Blue | `#2563EB` |
| Ink / Dark | `#111827` |
| Cyan Accent | `#06B6D4` |
| Mist / Light BG | `#F8FAFC` |
| Display font | Sora |
| Body font | Inter |
| Utility font | Manrope |

## Deployment

Recommended: [Vercel](https://vercel.com) — zero-config for Next.js App
Router. Push this folder to a GitHub repo and import it in Vercel, or run
`vercel` from this directory with the Vercel CLI.
