# SS Store and Suppliers

Marketing website for **SS Store and Suppliers** — CCTV & security camera sales, installation, and support in Bardibas, Mahottari, Nepal.

Built with Next.js (App Router), TypeScript, Tailwind CSS v4, and shadcn/ui.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Before you launch — things to customize

1. **Owner photo & quote** — [src/components/sections/owner.tsx](src/components/sections/owner.tsx)
   - Drop the real photo at `public/images/owner.jpg` (the section auto-detects it and swaps out the placeholder).
   - Replace `[Owner Name]` and the sample quote with the real name and words.
2. **Logo** — [src/components/logo.tsx](src/components/logo.tsx)
   - A hand-built SVG recreation of the brand mark (camera + cyan wave). Tweak colors/shape there, or swap in the original artwork if you'd rather use it directly (export it as SVG for crisp scaling, e.g. via `public/logo.svg`, and update `LogoMark`/`Logo` to render an `<img>`/`next/image` instead).
3. **Contact details, hours, brand partners** — [src/lib/site-config.ts](src/lib/site-config.ts)
   - Central place for phone, email, address, Facebook link, store hours, and the brand-partner list shown in the scrolling logo strip.
4. **Stats** (installations, clients, brands, support) — [src/components/sections/stats-bar.tsx](src/components/sections/stats-bar.tsx) — currently reasonable placeholders; swap for real numbers once you have them.
5. **Contact form** — [src/components/sections/contact.tsx](src/components/sections/contact.tsx) currently opens the visitor's email client pre-filled with their message (no backend required). Wire it to a real form endpoint (e.g. Formspree, Resend, or an API route) if you want submissions to land in an inbox without the visitor's email client popping up.

## Structure

```
src/
  app/                 # Next.js App Router entry (layout, page, globals.css)
  components/
    sections/          # One file per homepage section
    ui/                 # shadcn/ui primitives
    logo.tsx, navbar.tsx, footer.tsx, icons.tsx, section-heading.tsx
  lib/
    site-config.ts      # Contact info, nav links, brand partners
    utils.ts
```

## Stack

- **Next.js 16** (App Router, Turbopack)
- **Tailwind CSS v4**
- **shadcn/ui** (Base UI primitives, Lucide icons)
- **Fonts**: Plus Jakarta Sans (headings) + Inter (body), loaded via `next/font/google`

## Build

```bash
npm run build
npm run lint
```
