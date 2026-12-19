# Migration Report: Flutter Web to Next.js

Date: 15 December 2026

## Status

The Next.js site is built and passes its checks on a local machine. It is on the `nextjs-migration` branch, **not deployed and not live**. The Flutter site remains in production, and the migration changed no Flutter source, DNS record or hosting setting.

## What was migrated

- 16 indexable pages: Home, About, Products and 3 product pages, Manufacturing, Quality, Sustainability, Industries, News, Contact, Partner With Us, Career, Privacy Policy, Terms.
- 3 demo news articles (labelled DEMO DATA, `noindex`, left out of the sitemap) and a 404 page.
- Text, images, page addresses, titles and descriptions carried over from the Flutter source.
- Added after the migration: product guides, related links, page share images and fuller structured data. See `SEO_AUDIT.md`.
- Enquiry and quote forms (EmailJS), careers form, WhatsApp, phone, email, directions and copy buttons.
- Product search and category links, award photo viewer, facility photo carousel.

Details: `PAGE_MAPPING.md`, `FEATURE_MAPPING.md`.

## Test results

| Check | Result |
|---|---|
| Type check, lint, production build | Pass |
| Browser tests (Playwright, Chrome) | 86 of 86 pass |

The browser tests cover:

- All 19 pages at 375, 768 and 1440 px: no console errors, failed requests, broken images or sideways scrolling.
- Titles and descriptions against `docs/seo-metadata.json`, plus canonical links, JSON-LD, the 16 sitemap addresses, robots, 404s and the www redirect.
- Every internal link.
- Form validation, sending, send failure and product preselection. EmailJS was mocked.
- Keyboard menu, mobile menu, photo viewer, carousel, product search, careers form.

Home, About, Contact, Career, Manufacturing and Base Oil were also compared by eye with the live site at 1440 px, and parts of Home at 375 px.

### Speed, local production build

| Action | Time |
|---|---|
| Change page | 55–85 ms |
| Open the Company menu | 67 ms |
| Open the enquiry form | 11–16 ms |

## Problems found and fixed during testing

- Page changes scrolled slowly back to the top (about 500 ms, and once never finished).
- Phones and tablets showed two logos in the header.
- The header logo and two client logos spilled out of their tiles.
- Colour, spacing and layout differences on the header, product, career, contact and manufacturing pages.

## Not tested

- Real email delivery through the new site.
- Safari, Firefox and physical phones.
- Screen readers. Lighthouse results are in `SEO_AUDIT.md`.
- The live Firebase project. Only a preview was deployed.
- Job detail pages, because no openings are published.

## Small differences from the Flutter site

- Icons come from Lucide instead of Material, so some shapes differ slightly.
- Some line breaks and spacing differ by a few pixels.
- The product category filter uses one button style at every screen size. It only appears for `?category=` links, as before.
- An unknown job address shows the standard 404 page instead of "Position not available".
- The footer shows social media icons as inactive placeholders until their addresses are added in `src/config/site.ts`. The Flutter site hides them.

## Decisions and information needed from the business

1. **Legal pages** name `ranjana-group.web.app` and Google Firebase. Update them before moving hosting.
2. **Online job applications** do not send, same as the live site: no EmailJS careers template exists. CV attachments also need a paid EmailJS plan.
3. **Placeholders are visible**, as on the live site: demo news, six Industries tiles, "Map pending", and the notice on Sustainability.
4. **Jio-bp and Gulf Oil** were listed as clients in the brief, but there are no logos for them and they are not on the live site, so they were not added.
5. **The About description** mentions "vision", but no vision statement is published.
6. **Still to supply:** office hours, CIN, plant capacities, impact figures, industry sectors, certificates, TDS/SDS files, social media links.

## Next steps

Follow `DEPLOYMENT.md`: send real test enquiries from the Firebase preview, then deploy to the live project.
