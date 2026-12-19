# Ranjana Group website (Next.js)

Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS 4. Every page is prerendered; there is no backend.

```bash
npm install
npm run dev        # development, http://localhost:3000
npm run build      # production build, written to out/
npm run start      # serve out/ on http://localhost:3100 (needs the Firebase CLI)
npm run typecheck
npm run lint
npm run test:e2e   # browser tests; run `npm run build` first (needs Google Chrome)
```

The browser tests block EmailJS, so they never send real email. Forms used by hand on a local server DO send real email.

## Where things are

| To change | Edit |
|---|---|
| Page text | `src/data/content.ts` |
| Products | `src/data/products.ts` |
| News | `src/data/news.ts` |
| Job openings | `publishedJobOpenings` in `src/data/careers.ts` |
| Legal pages | `src/data/legal.ts` |
| Company facts, phone, email, social links | `src/config/site.ts` |
| Page titles and descriptions, menus | `src/config/routes.ts` |
| Keywords, share images, related links, last-change dates | `src/config/seo.config.ts` |
| Photos | `public/images`, registered in `src/data/images.ts` (use a new file name when replacing one) |
| Colours, type, spacing | `src/app/globals.css` |

Settings are listed in `.env.example`; copy it to `.env.local`. Never commit `.env` files.

See `SEO_STRATEGY.md` for how search optimization works, `MIGRATION_REPORT.md` for migration status and `DEPLOYMENT.md` for going live.
