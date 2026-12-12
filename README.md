# vanessaburke.com

Astro + Tailwind + GSAP marketing site. See `AGENTS.md` for structure and conventions.

## Quick start
```bash
npm install
cp .env.example .env   # set PUBLIC_FORM_ENDPOINT
npm run dev
```

## Contact form
Set `PUBLIC_FORM_ENDPOINT` (and `PUBLIC_WEB3FORMS_KEY` if using Web3Forms). Until set, the form shows a "not configured" message instead of submitting.

## Deploy
Connect the Git repo to Cloudflare Pages or Vercel: build command `npm run build`, output directory `dist`. Add the env vars there, then point vanessaburke.com at it.
