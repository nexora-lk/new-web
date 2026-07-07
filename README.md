# Nextora

Marketing website for Nextora — **Software · Cloud · AI**. A pixel-faithful,
production build of the reference design (`IT Startup Website Design/`), rebuilt
as a modern, statically-rendered Next.js app.

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19**
- **TypeScript** (strict)
- **Tailwind CSS v4** with brand design tokens
- **shadcn/ui** primitives (Button, Input, Textarea, Label, Select, Card, Badge) on **Radix UI**
- **GSAP** + **ScrollTrigger** (`@gsap/react`) for scroll-reveal animations
- Self-hosted **Sora** (display) + **Manrope** (body) via `next/font`
- Optimized imagery via `next/image`

Every route is prerendered as static HTML/SSG for fast loads.

## Brand tokens

Sourced from the colour plate and defined in `app/globals.css`:

| Token           | Hex       | Usage                    |
| --------------- | --------- | ------------------------ |
| `charcoal`      | `#3d3d3d` | Headings, dark bands     |
| `brand`         | `#1FA5F7` | Primary CTAs, links      |
| `brand-bright`  | `#3ebaff` | Accents on dark          |
| `surface-alt`   | `#eef4f8` | Section backgrounds      |
| `muted`         | `#6B7280` | Body copy                |
| white           | `#ffffff` | Base surface             |

## Structure

```
app/                     # Routes (App Router)
  layout.tsx             # Root layout: fonts, header, footer, metadata
  page.tsx               # Home
  services/ · about/ · contact/ · blog/
  blog/[slug]/           # Article detail (generateStaticParams)
  work/[slug]/           # Case-study detail (generateStaticParams)
  not-found.tsx
components/
  layout/                # site-header, site-footer, announcement-bar
  sections/              # Page section blocks (home/*, shared/*)
  shared/                # eyebrow, image-frame, cta-band, icons
  animation/reveal.tsx   # GSAP ScrollTrigger reveal wrapper
  ui/                    # shadcn/ui primitives
  contact-form.tsx       # Interactive form (client)
lib/
  data.ts                # All site content (services, articles, cases…)
  types.ts               # Content types
  utils.ts               # cn()
public/brand/            # Logo + mark assets
```

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
npm run lint
```

Accessibility & motion: reveal animations respect `prefers-reduced-motion`.
