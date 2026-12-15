# SEO strategy

How search optimization works on the Next.js site, and why. The keyword for each page is in [SEO_PAGE_MAPPING.md](SEO_PAGE_MAPPING.md), test results are in [SEO_AUDIT.md](SEO_AUDIT.md), and launch steps are in [SEO_DEPLOYMENT_CHECKLIST.md](SEO_DEPLOYMENT_CHECKLIST.md).

No ranking is promised. This work makes pages easy to crawl, understand and choose. Rankings also depend on competition, links from other sites, and content that only the business can supply.

## Audience and positioning

The site sells to businesses:

- lubricant blenders and grease manufacturers that buy base oil
- plants and distributors that buy lubricants and grease
- workshops and companies with used oil to sell

The most specific topic the company can own is **re-refined base oil (RRBO) made from used oil in Butibori, Nagpur**. Grease and general lubricant terms are broader and more competitive.

## Keyword research: what it is based on

Method: searching the main terms, seeing what kind of page appears, and comparing that with facts already published on the site.

| Topic | What appeared in search results | Decision |
| --- | --- | --- |
| RRBO, used oil in India | Mostly news, industry papers and directories | Explain RRBO on the base oil page and link it to the process pages |
| Grease and lubricant manufacturers | Mostly IndiaMART and TradeIndia listings | Treat as buyer searches: applications, what to send us, quotation button |
| Used oil in Nagpur | Includes [MPCB's list of reprocessors](https://www.mpcb.gov.in/sites/default/files/biomedical-waste/USEDOILWASTEOILREPROCESSORS03082021.pdf) | Cover on Manufacturing, Sustainability and Partner With Us |

**Limit:** no search volume or difficulty data was available, so none is quoted. After launch, replace these assumptions with real queries from Search Console.

## Rules

1. One primary keyword per page. Two pages must not target the same one.
2. Keywords are for planning. They are never output as a `keywords` meta tag.
3. Write for the buyer first. Do not repeat keywords to raise a count.
4. Name only locations the company has: Butibori, Nagpur, Maharashtra, and supply across India. No pages for cities without a presence.
5. Publish no figure, certificate, approval, price or review until the business has verified it.
6. Do not create a page only to target a keyword.

## Where things are

| What | File |
| --- | --- |
| Keywords, intent, page type, share image, last change, related links | `src/config/seo.config.ts` |
| Titles and descriptions | `src/config/routes.ts`, and `productSeo` in `src/data/products.ts` |
| Meta tags, canonical, robots, JSON-LD builders | `src/lib/seo/` |
| Related links block, analytics | `src/components/seo/` |
| Share images | `src/app/og/[file]/route.tsx` |
| Sitemap, robots.txt | `src/app/sitemap.ts`, `src/app/robots.ts` |
| Tests | `e2e/seo.spec.ts`, `e2e/pages.spec.ts` |

Titles and descriptions for 12 pages were approved by the business in `../docs/seo-metadata.json`. A test fails if the site differs from that file, so change both together.

## Canonical addresses

- The canonical site is `https://ranjanaindustries.com`, without `www` and without a trailing slash.
- Every page declares its own canonical address. Filtered pages such as `/products?q=grease` point to `/products`.
- `www` and old `.html` addresses redirect permanently (308) to the clean address.

## Structured data

Each page outputs one JSON-LD graph.

| Page | Types |
| --- | --- |
| Home | Organization + LocalBusiness, WebSite, WebPage |
| About | Organization + LocalBusiness, WebSite, AboutPage, BreadcrumbList |
| Contact | Organization + LocalBusiness, WebSite, ContactPage, BreadcrumbList |
| Products, News | Organization, WebSite, CollectionPage, BreadcrumbList |
| Product pages | Organization, WebSite, ItemPage, Product, BreadcrumbList |
| All others | Organization, WebSite, WebPage, BreadcrumbList |

- **Product rich results are not expected.** Google requires an offer, a review or a rating ([documentation](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)), and the site has none. The markup still describes the product truthfully.
- **Social profiles** (`sameAs`) are left out until official URLs are added to `socialLinks` in `src/config/site.ts`.
- **Opening hours** are left out because they have not been supplied.

## Sitemap and robots

- The sitemap lists the 16 indexable pages with a real last-change date and share image. When page content changes, update `lastModified` in `seo.config.ts`.
- The three demo news articles are `noindex` and are not in the sitemap.
- `robots.txt` allows crawling and points to the sitemap.

## Content plan

In order of likely value. Each item needs information from the business.

1. Typical values for each RRBO grade, with TDS and SDS files.
2. Pack sizes and minimum order quantity for each product.
3. Plant and storage capacity.
4. Certificates and authorizations, with numbers and validity.
5. Real articles to replace the demo news, for example how used oil is collected or how to choose between L, M and H grades.
6. Confirmed customer industries, to complete `/industries`.

Used oil articles should quote official sources, such as [CPCB's used oil FAQ](https://cpcb.nic.in/uploads/Projects/usedoil/Used_Oil_FAQ.pdf).

## Services pages

The site has no separate services, so no services pages were created. Used oil collection from suppliers is covered on Partner With Us.
