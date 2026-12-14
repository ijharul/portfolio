# Ijharul Haque — Developer Portfolio

**Live Site:** [ijharul-haque.vercel.app](https://ijharul-haque.vercel.app)

Personal software engineering portfolio showcasing production work at **YoForex** (`RTX5` & `Blog_Forge`), deployed full-stack applications (`Campus Nexus`, `DevFlow`, `VaultX`), technical skills, academic record, achievements, and direct contact (Email API + WhatsApp).

## Highlights

- **Swiss Studio Light & Matte Dark Theme:** High-contrast light mode and matte obsidian dark mode with instant `next-themes` switching.
- **Interactive YoForex Experience Showcase:** Switchable view covering both `RTX5` (Algorithmic Trading Platform & Marketplace) and `Blog_Forge` (Blog Generation Super-Admin Portal).
- **Responsive Desktop & Mobile App UX:** Full-width responsive desktop layout paired with a floating mobile bottom navigation dock.
- **Hardened Contact API (`POST /api/contact`):** Input validation, honeypot spam trap, sliding-window IP rate limiting, Resend / Web3Forms support, plus direct WhatsApp and email-app fallbacks.
- **Performance & Accessibility:** Server-Component-first architecture, optimized `next/image` media, semantic landmarks, `prefers-reduced-motion` support, and HTTP security headers.

## Project Structure

```text
src/
├── data/portfolio.ts          # Single source of truth for all content & links
├── app/
│   ├── layout.tsx             # Fonts, SEO metadata, Person JSON-LD, theme shell
│   ├── page.tsx               # Section composition
│   ├── globals.css            # Theme tokens & base styles
│   ├── api/contact/route.ts   # Validated contact endpoint
│   ├── robots.ts & sitemap.ts # Dynamic crawler metadata
└── components/                # Hero, Experience, Projects, Skills, Education, Credentials, Contact
```

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Verification

```bash
npm run typecheck
npm run lint
npm run build
```
