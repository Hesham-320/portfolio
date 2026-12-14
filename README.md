# Hesham Saleh — Portfolio

A bilingual (Arabic / English) portfolio for **Hesham Saleh — Odoo ERP Consultant · Data Analyst · Business Intelligence**.

Built with Next.js 15 (App Router), React 19 and TypeScript, exported as a fully static site so it can be hosted anywhere (GitHub Pages, Cloudflare Pages, Netlify, any CDN).

## What is in here

| Path | What it is |
| --- | --- |
| `app/(ar)/` | Arabic site at `/` — `<html lang="ar" dir="rtl">`, Arabic metadata |
| `app/(en)/en/` | English site at `/en/` — `<html lang="en" dir="ltr">`, English metadata |
| `app/(ar)/cv/`, `app/(en)/en/cv/` | Print-ready one-page CV in each language |
| `content/ar.ts`, `content/en.ts` | All copy, in one typed object per language (`content/types.ts`) |
| `components/` | Header, hero visual, projects + lightbox, sections, icons |
| `app/globals.css` | Design tokens (dark/light), layout, components, print styles |
| `public/shots/` | Odoo 20 screenshots used in the B.Tech case study |
| `public/fonts/` | Self-hosted IBM Plex Sans Arabic, Inter, JetBrains Mono (subset woff2) |

## Content rules (please keep them)

- Nothing is invented: no employment history, clients, certifications, results or numbers.
- The **B.Tech Odoo 20 project** is the only delivered project, and every figure in it comes from the system itself (S00071 → INV/2026/00057, P00014 → RAM/IN/00005, stock 10 → 7, 742 attendance records).
- The other seven cards are labelled **concept in progress** on purpose. Update them only when a real project exists.
- The certifications card is a labelled placeholder until real certificates are issued.

## Editing the text

Everything a visitor reads lives in `content/ar.ts` and `content/en.ts`. Both files share the type in `content/types.ts`, so TypeScript tells you if one language is missing a field.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000 (Arabic) and /en/ (English)
```

## Build the static site

```bash
npm run build      # outputs the whole site into ./out
npx serve out      # or any static server
```

## Deploy

### GitHub Pages (project site)

```bash
BASE_PATH=/<repo-name> NEXT_PUBLIC_BASE_PATH=/<repo-name> NEXT_PUBLIC_SITE_URL=https://<user>.github.io npm run build
# commit ./out to the gh-pages branch, or use an Actions workflow
```

### GitHub Pages (user site, served from the root)

```bash
NEXT_PUBLIC_SITE_URL=https://<user>.github.io npm run build
```

### Cloudflare Pages / Netlify

Build command `npm run build`, output directory `out`.

## Language, theme and SEO

- Arabic is the default; the header toggle switches to `/en/` and back, and the choice is remembered (`localStorage`) and applied on the next visit.
- `html lang`/`dir` are set per route, with canonical URLs, `hreflang` alternates, Open Graph and Twitter card metadata for each language.
- Dark is the default theme; the toggle switches to light and is remembered before first paint.
- `NEXT_PUBLIC_SITE_URL` sets the absolute base for canonical and Open Graph URLs — set it to the real domain before publishing.

## Accessibility

Skip link, keyboard-operable filters and lightbox (Esc / arrow keys), visible focus rings, semantic landmarks, `aria-pressed` on toggles, and `prefers-reduced-motion` respected for every animation.

## License

Personal portfolio of Hesham Saleh. Content and screenshots are not licensed for reuse.
