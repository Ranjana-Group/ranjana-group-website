# Page Mapping — Flutter → Next.js

| Route | Flutter page | Next.js file | Rendering |
|---|---|---|---|
| `/` | `home/presentation/pages/home_page.dart` | `src/app/page.tsx` | static |
| `/about` | `about/.../about_page.dart` | `src/app/about/page.tsx` | static |
| `/products` | `products/.../products_page.dart` | `src/app/products/page.tsx` | static shell + client filter (`?q=`, `?category=`) |
| `/products/[slug]` | `products/.../product_details_page.dart` | `src/app/products/[slug]/page.tsx` | SSG (3 slugs), others 404 |
| `/manufacturing` | `manufacturing/.../manufacturing_page.dart` | `src/app/manufacturing/page.tsx` | static |
| `/quality` | `quality/.../quality_page.dart` | `src/app/quality/page.tsx` | static |
| `/sustainability` | `sustainability/.../sustainability_page.dart` | `src/app/sustainability/page.tsx` | static |
| `/industries` | `industries/.../industries_page.dart` | `src/app/industries/page.tsx` | static |
| `/news` | `news/.../news_page.dart` | `src/app/news/page.tsx` | static |
| `/news/[slug]` | `news/.../news_article_page.dart` | `src/app/news/[slug]/page.tsx` | SSG (3 demo slugs, noindex) |
| `/contact` | `contact/.../contact_page.dart` | `src/app/contact/page.tsx` | static + client form (`?product=`) |
| `/partner-with-us` | `partner/.../partner_page.dart` | `src/app/partner-with-us/page.tsx` | static |
| `/career` | `careers/.../career_page.dart` | `src/app/career/page.tsx` | static + client dialog |
| `/career/[slug]` | `careers/.../job_details_page.dart` | `src/app/career/[slug]/page.tsx` | SSG from published openings (none) → 404 |
| `/privacy-policy` | `legal/.../privacy_policy_page.dart` | `src/app/privacy-policy/page.tsx` | static |
| `/terms` | `legal/.../terms_page.dart` | `src/app/terms/page.tsx` | static |
| 404 | `shell/.../not_found_page.dart` | `src/app/not-found.tsx` | static, noindex |

## Section order per page

**Home**: banner image (2400×1029, mobile variant) → Who We Are (intro + 4-photo gallery) →
Our products (3 cards, "View All Products") → Our clients (3 logos + "10+ Others") →
Leadership (3 cards) → Awards & Recognition (award, facts, ceremony + certificate, 9-photo
gallery with lightbox) → Manufacturing & Quality (5 process steps, quality panel, 2 CTAs) →
Request a Quote (contact list + enquiry form, quote mode) over a dark photo band.

**About**: banner → overview (2 paragraphs, 01/02 capability blocks, gallery, key facts) →
Manufacturing Expertise (3 numbered cards + link) → CTA band.

**Products**: banner → search field (+ category filter when `?category=` set) → result count → grid.

**Product details**: breadcrumbs → image + category label, name, description, "Request a Quote",
"TDS pending" → Product description → Technical specifications → Applications / Packaging →
TDS & SDS documents → Related products → CTA band.

**Manufacturing**: banner → Refinery overview (+ plant photo, "Plant location" figure, plant address
with copy) → Processing capabilities (5 steps) → Machinery & Equipment (3 numbered cards) →
Production infrastructure (navy; 4-photo carousel synced with facility list) → Storage facilities → CTA.

**Quality**: banner → Quality assurance (+ lab photo) → Laboratory Testing (3 numbered cards) →
Quality Control (4 steps) → CTA.

**Sustainability**: banner → intro statement → focus areas (4 numbered cards) →
compliance statement (+ placeholder notice) → CTA.

**Industries**: banner → Industrial sectors (placeholder notice + 6 placeholder tiles) →
Product applications (+ lab photo, Browse Products) → Customer segments (2 cards) → CTA.

**News**: banner → DEMO DATA notice → 3 article cards. **Article**: breadcrumbs, meta line,
title, summary, DEMO notice, image, body, back button → More news & insights.

**Contact**: banner → enquiry form card + "Talk to our team" navy card → Find us (map placeholder,
address, Get Directions).

**Partner With Us**: banner → 3 partnership cards → CTA.

**Career**: banner with "View Open Positions" / "Submit Your Profile" → 4 career area cards →
Current Openings (empty state + Submit Your Profile) → "Don't see the right role?" band.

**Privacy / Terms**: compact banner → white document card with Last updated, legal name, intro,
2-column contents, numbered sections.
