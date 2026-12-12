# AGENTS.md

Guidance for AI coding agents (Claude Code, Cursor, OpenCode, etc.) working in this repo.

## Project
Marketing site for **Vanessa Burke**, a leadership coach and consultant, at **vanessaburke.com**.
Two pages: Home + About (`/`) and Work with me (`/services/`), plus a 404. Goal: visitors send an inquiry.
Brand: warm and approachable with a polished edge. Soft, airy palette; elegant serif headlines; abstract graphics. Theme of the copy: preparing for and starting hard conversations.

## Stack
- Astro (static output), TypeScript strict
- Tailwind CSS v4 (CSS-first config in `src/styles/global.css` under `@theme`)
- GSAP + ScrollTrigger for motion (`src/scripts/motion.ts`)
- Fonts self-hosted via Fontsource: Cormorant Garamond (headings), DM Sans (body)
- Deploy: Cloudflare Pages or Vercel (static); sitemap via `@astrojs/sitemap`

## Commands
- `npm run dev` : dev server at http://localhost:4321
- `npm run build` : type-check (`astro check`) then build to `dist/`
- `npm run preview` : serve the built site
- `npm run format` : Prettier (with Astro plugin)
Node version: see `.nvmrc`.

## Structure
```
src/
  pages/        index.astro, services.astro, 404.astro (file = route)
  layouts/      BaseLayout.astro (head/SEO, header, footer, motion script)
  components/   Header, Footer, HeroArt, Portrait, InquiryForm
  data/site.ts  ALL shared copy: nav, audiences, offerings, steps, contact
  scripts/      motion.ts (GSAP reveals and floats)
  styles/       global.css (Tailwind import, design tokens, base + component classes)
  assets/       images processed by Astro (drop headshot.jpg here)
public/         static files served as-is (favicon.svg, robots.txt)
docs/           design notes
```

## Conventions
- Use design tokens (`bg-ivory`, `text-ink`, `text-clay`, `font-serif`), never raw hex in components. Add new colors to `@theme`.
- Shared copy lives in `src/data/site.ts`; page-specific copy stays in the page.
- Placeholders are written `[IN BRACKETS]`. Search for `\[[A-Z]` before launch and make sure none remain.
- Keep pages mostly static HTML. Add client JS only when needed, as an Astro `<script>` or an island.
- Headshot: place `src/assets/headshot.{jpg,png,webp}`; `Portrait.astro` picks it up automatically, else shows an illustrated placeholder.
- Contact form posts to `PUBLIC_FORM_ENDPOINT` (see `.env.example`). Never commit `.env`.

## Motion and accessibility rules
- Animate with `data-reveal` (fade/slide in on scroll) and `data-float` (gentle drift). Keep motion subtle and slow.
- Content must be visible without JS. Animation state is set only by JS.
- `motion.ts` must keep respecting `prefers-reduced-motion`.
- Text contrast at least 4.5:1; touch targets at least 44px; real `<a>`, `<button>`, `<label>` elements; `alt` on informative images, `aria-hidden` on decorative SVG.
- One `<h1>` per page.

## Don't
- Don't add heavy dependencies or frameworks (React/Vue) without asking.
- Don't invent testimonials, credentials, stats, or pricing. Leave a placeholder instead.
- Don't use emoji, gradient washes, or stock-photo clichés; stay with the brand above.
- Don't commit `dist/`, `node_modules/`, `.env`.

## Before finishing a task
Run `npm run build` and fix all type or build errors. For visual changes, check the page at phone width (~390px) and desktop (~1280px).
