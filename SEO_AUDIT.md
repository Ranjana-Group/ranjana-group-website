# SEO audit

Date: 15 December 2026. Tested on the local production build. The site is not deployed, so nothing here is confirmed by Google.

## Results

| Check | Result | Evidence |
| --- | --- | --- |
| Unique titles and descriptions | Pass | 16 pages, no duplicates. Titles are 44 to 65 characters, descriptions 108 to 153 |
| Curated titles and descriptions unchanged | Pass | Compared with `docs/seo-metadata.json` |
| Canonical address | Pass | Correct on all 16 pages |
| Indexing rules | Pass | 16 pages indexable. Demo articles and 404 are `noindex` |
| Open Graph and Twitter tags | Pass | Match the title and description on every page |
| Share images | Pass | 14 JPEGs, all 1200×630 and under 300 KB |
| Headings | Pass | One H1 per page, no skipped levels |
| Image alt text | Pass | Every image has an `alt` attribute. Decorative images are empty on purpose |
| Structured data | Pass | Valid JSON, expected types, no broken references, no prices or ratings |
| Sitemap | Pass | Lists exactly the 16 indexable pages, with dates |
| robots.txt | Pass | Allows crawling and links the sitemap |
| Internal links | Pass | Every internal link opens |
| Pages with no link pointing to them | **Open** | `/news` and `/industries`, see below |
| 404 status | Pass | Unknown pages, products, articles and jobs |
| Redirects | Pass | `www` and `.html` redirect once (308) |
| Mobile layout | Pass | No sideways scrolling at 375, 768 and 1440 px |
| Core Web Vitals, lab | **Mostly pass** | Banner is slower than target on three mobile pages, see below |

All 88 browser tests pass, as do the type check, lint and build.

**Update, 16 December 2026:** the RRBO page now lists confirmed Light, Medium and Heavy grades, with a new title and description. Its applications are hidden until confirmed. Browser tests were run again after this change; Lighthouse was not.

## Lighthouse

One run per page on a local server. Scores vary a little between runs, and a live server adds network delay.

| Page | Mobile performance | Mobile LCP | Desktop performance | Desktop LCP |
| --- | --- | --- | --- | --- |
| / | 100 | 0.9 s | 100 | 0.7 s |
| /about | 100 | 1.2 s | 100 | 0.4 s |
| /products | 94 | **3.1 s** | 100 | 0.3 s |
| /products/base-oil | 100 | 1.6 s | 100 | 0.3 s |
| /manufacturing | 93 | **3.3 s** | 100 | 0.5 s |
| /contact | 96 | **2.9 s** | 100 | 0.4 s |

- Accessibility, best practices and SEO scored 100 on all six pages, mobile and desktop.
- Layout shift (CLS) was 0 everywhere. Total blocking time was 40 ms or less.
- LCP is when the largest item appears. Google's target is 2.5 s. The three slow results are the banner photo under Lighthouse's simulated slow 4G.
- INP needs real visitors, so it was not measured. Blocking time is only a rough stand-in.

## Problems fixed

| Problem | Fix |
| --- | --- |
| Product pages repeated one sentence | Unique guide on each: what it is, how it is made, how to choose |
| Every page shared one preview image | 13 page-specific images. Home and legal pages keep the default |
| Products H1 was only "Products" | "Refined Oil Products" |
| Products intro promised data sheets that are not published | Rewritten to describe the range |
| Heading levels skipped on Products and News | Section headings added |
| Contact and Career had no links in their content | Related links block, also on 11 other pages |
| Only breadcrumbs described most pages | Full structured data on every page |
| Sitemap had no dates | Real last-change dates |
| Old `.html` addresses gave 404 | Permanent redirects |
| HSTS header missing, unlike the live site | Added with the same value |
| Fonts totalled 632 KB | 41 KB, same typeface |
| Contact details used invalid list markup, and step numbers had low contrast | Corrected |

## Open decisions for the business

1. **`/news` and `/industries`** are indexable and in the sitemap, but no page links to them because they were removed from the menus earlier. News holds only demo articles, and Industries shows six placeholder tiles. Recommendation: set both to `noindex` and drop them from the sitemap until real content is ready.
2. **"Quality & Certifications"** is the Quality page heading, but no certificate is published. Supply certificates or shorten the heading to "Quality".
3. **The About description** mentions "vision", but no vision statement is published.
4. **Missing information** limits the product pages most: specifications, TDS and SDS files, pack sizes and capacities.
5. **Social profiles** have no addresses yet, so they are left out of structured data.

## Not checked

- Google Rich Results Test, Schema Markup Validator, Search Console and Screaming Frog. They need a public address or an account.
- Indexing, rankings and real visitor speed, which exist only after launch.
- Search volumes for the chosen keywords.
- Safari, Firefox, physical phones and screen readers.
- Analytics with a real GA4 or Tag Manager ID. Only the "off" state was tested.
- Live hosting: HTTPS, `http` redirects and real response times.
