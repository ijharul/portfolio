# Ijharul Haque — Portfolio

Personal software engineering portfolio built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4 using a minimal monochrome editorial design and a Server-Component-first architecture.

## Stack

- **Framework:** Next.js 16 (App Router, React Compiler enabled)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (`@custom-variant dark` + semantic CSS tokens)
- **Theme:** `next-themes` (Light default with Dark toggle)
- **Icons:** `lucide-react`

## Structure

- `src/data/portfolio.ts` — Single source of truth for profile, experience, projects, skills, education, achievements, and certifications
- `src/app/` — App Router layout, SEO (`robots.ts`, `sitemap.ts`, `icon.svg`), global tokens, and `POST /api/contact`
- `src/components/` — Server Component sections (`Hero`, `Experience`, `Projects`, `Skills`, `Credentials`, `Contact`, `Footer`) with minimal client islands (`Navbar`, `ThemeToggle`, `ProjectGrid`, `ContactForm`)

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

See `.env.example` for all supported variables:

- `NEXT_PUBLIC_SITE_URL` — Canonical production domain (default: `https://ijharul.dev`)
- `RESEND_API_KEY` (or `WEB3FORMS_ACCESS_KEY`) — Enables server-side email delivery in `POST /api/contact`
- `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL` — Recipient and sender addresses for Resend

## Verification

```bash
npm run lint
npx tsc --noEmit
npm run build
```
