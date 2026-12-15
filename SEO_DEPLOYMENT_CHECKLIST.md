# SEO deployment checklist

Nothing here has been done yet unless it is ticked. Hosting steps are in [DEPLOYMENT.md](DEPLOYMENT.md).

## Before launch

- [x] Production build, type check, lint and browser tests pass locally
- [ ] Decide what to do with `/news` and `/industries` (see "Open decisions" in [SEO_AUDIT.md](SEO_AUDIT.md))
- [ ] Set `NEXT_PUBLIC_SITE_URL=https://ranjanaindustries.com` in the host's production settings
- [ ] Leave `NEXT_PUBLIC_PREVIEW` empty in production
- [ ] Block search engines from any staging address (password protection, or an `X-Robots-Tag: noindex` header)
- [ ] Add official social profile URLs in `src/config/site.ts`, if available

## Launch day

- [ ] Both `https://ranjanaindustries.com` and `https://www.ranjanaindustries.com` have valid HTTPS
- [ ] `www`, `http` and an old `.html` address each reach the clean page
- [ ] `/robots.txt` and `/sitemap.xml` open and show the live domain
- [ ] An unknown address returns status 404
- [ ] View source on Home and one product page: canonical uses the live domain and there is no `noindex`
- [ ] Send one real enquiry and confirm the email arrives
- [ ] Test Home, Contact and a product page in the [Rich Results Test](https://search.google.com/test/rich-results) and the [Schema Markup Validator](https://validator.schema.org/)
- [ ] Share a product link on WhatsApp and LinkedIn and check the preview image

## Google Search Console

1. Open [Search Console](https://search.google.com/search-console) and add a **Domain** property for `ranjanaindustries.com`. Verify it with the DNS TXT record Google gives you.
2. If you cannot edit DNS, add a **URL prefix** property and choose "HTML tag". Put only the `content` value in `GOOGLE_SITE_VERIFICATION`, then redeploy.
3. Under **Sitemaps**, submit `https://ranjanaindustries.com/sitemap.xml`.
4. Under **URL Inspection**, test Home, Products, the three product pages and Contact, and request indexing for each.
5. Optional: import the verified site into [Bing Webmaster Tools](https://www.bing.com/webmasters).

## Google Analytics 4 or Tag Manager

The site loads no analytics until an ID is set, and the Privacy Policy says none is used.

1. Update the "Cookies and analytics" section in `src/data/legal.ts`, and decide whether visitors must give consent first. There is no consent banner today.
2. Create the GA4 property and copy its Measurement ID.
3. Set **one** of `NEXT_PUBLIC_GA_ID` (starts with `G-`) or `NEXT_PUBLIC_GTM_ID` (starts with `GTM-`), then rebuild. If both are set, only Tag Manager loads, so configure GA4 inside it.
4. Check GA4 "Realtime" while you visit several pages.

Enquiry submissions are not yet sent to GA4 as events.

## First three months

| When | Check in Search Console |
| --- | --- |
| Week 1 | Sitemap read without errors. No unexpected "Excluded by noindex" or "Not found (404)" pages |
| Weeks 2 to 4 | Important pages are indexed. Google's chosen canonical matches ours |
| Monthly | Queries, impressions and clicks for each page. Compare them with SEO_PAGE_MAPPING.md and adjust the text |
| Monthly | Core Web Vitals report, once there are enough visitors to fill it |
| When content changes | Update `lastModified` in `src/config/seo.config.ts` |
