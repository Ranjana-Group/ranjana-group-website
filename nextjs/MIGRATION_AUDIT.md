# Migration Audit — Flutter Web → Next.js

Source: `d:\Ranjana` (Flutter 3.41, Riverpod, go_router; 168 Dart files, ~20k lines).
Target: `d:\Ranjana\nextjs` (Next.js 16, App Router, TypeScript strict, Tailwind 4).
The Flutter project is not modified by this migration.

## 1. Application structure (Flutter)

| Area | Location | Notes |
|---|---|---|
| Routing | `lib/app/router/app_routes.dart`, `app_router.dart` | 16 routes (4 dynamic), path URL strategy, real 404s |
| Theme | `lib/app/theme/*` | colours, typography (Poppins 400–700), spacing, effects, motion |
| Company facts | `lib/core/constants/company_info.dart` | single source of truth; `null` = not supplied |
| Images | `lib/core/constants/site_images.dart`, `assets/images/**` | 8.2 MB WebP/PNG |
| SEO | `lib/core/seo/*`, `tool/seo/*`, `web/index.html` | per-route title/description, canonical, JSON-LD, static HTML per route, sitemap, robots |
| Content | `lib/features/*/presentation/content/*.dart` | all page copy lives here |
| Forms | `lib/features/enquiry`, `lib/features/careers` | EmailJS REST, validation, mailto fallback, honeypot, 60 s cooldown |
| Hosting | `hosting/firebase/firebase.json`, `.github/workflows/firebase-deploy.yml` | Firebase Hosting, cleanUrls, revalidating cache headers |

## 2. Brand & design tokens

- Colours: primary `#071D3A`, primaryDark `#04142A`, primaryLight `#17325A`, secondary `#123F70`,
  accent `#FF7900` (hover `#FF8C1A`, pressed `#E86E00`), accentText `#C2410C`, highlight `#F59E0B`,
  surfaceMuted `#F2F5F9`, textPrimary `#152B4A`, textSecondary `#46566B`, textMuted `#5B6B80`,
  onPrimaryMuted `#C3CEDC`, border `#DCE4ED`, inputBorder `#7D8DA3`, noticeBg `#FFF1E6`,
  noticeText `#7C2D12`, success `#15803D`, error `#B42318`, WhatsApp `#25D366`.
- Card hairline: 0.5 px `rgba(15,35,60,0.16)`, hover `rgba(15,35,60,0.28)`; soft navy shadows.
- Font: Poppins 400/500/600/700 (bundled TTF, OFL).
- Breakpoints: xs 0, mobile 375, tablet 600, laptop 1024, desktop 1440, xl 1920.
  Full desktop navigation from 1024 px; drawer below.
- Type scale (responsive): H1 28→46, H2 24→36, H3 17→20, lead 16→18, body 15, small 13.
- Spacing: 4/8/12/16/24/32/48/64/96; page gutter 16→80; section padding 48→96;
  content max width 1280 / 1440 / 1600.

## 3. Global shell

- **Header**: navy glass bar (transparent over banner pages until scrolled, then condensed).
  Logo + "RANJANA / GROUP" wordmark → Home. Desktop nav: Home, Products, Company ▾
  (About Us, Manufacturing, Quality, Sustainability), Join Us ▾ (Partner With Us, Career),
  Contact, then "Enquiry Now" (opens enquiry dialog, quote mode). Active item has an
  orange underline. Tablet: "Enquiry Now" + menu button. Mobile: menu button → drawer.
- **Mobile drawer**: flat list of 9 links, "Enquiry Now" button, social links (none verified → hidden).
- **Footer**: navy-dark, orange top rule. Brand column (wordmark, legal name, tagline,
  "National Award Winner" badge), Company links, Quick Links, Get in Touch
  (email, phone, address + Get Directions, GSTIN, each with copy button),
  copyright + Privacy Policy / Terms.
- **Floating actions** (bottom-right): "Enquiry Now" pill (general enquiry; quote +
  product preselected on product pages) and WhatsApp button (wa.me/919373307882 with
  a prefilled message).
- **Keyboard**: arrow/Page/Space/Home/End page scrolling, focus rings, Escape closes menus,
  dialogs and drawer. Browser Back/Forward restores scroll position.

## 4. Pages

See PAGE_MAPPING.md for the full list and section order. Summary of conditional content
that is **hidden in production** and must stay hidden:

- About: Vision & Mission (null), History timeline (no entries).
- Manufacturing: key figures other than "Plant location" (null values are hidden).
- Sustainability: Impact figures section (all null).
- Quality: Certifications section (no verified certificates).
- Career: sample job openings (preview builds only) → production shows the empty state.
- Social media links (all null → hidden everywhere).

Content that **is shown** with explicit labels and must keep them:

- News: 3 demo articles, each tagged "DEMO DATA"; article pages are `noindex`.
- Industries: 6 sector tiles "Industry sector N / PLACEHOLDER — BUSINESS DATA REQUIRED".
- Sustainability compliance and Industries sectors: "PLACEHOLDER — BUSINESS DATA REQUIRED" notice.
- Product pages: specifications "will be published once verified data is available",
  packaging "To be confirmed.", TDS/SDS "Document pending" (download disabled).

## 5. Integrations

- **EmailJS (enquiry)**: service `service_f4c0bz7`, public key `5wurenmq8tsTgHVl2` (public by design),
  templates: quote `template_97dlv44`, general `template_je67xjr`.
  Params: `from_name, company_name, from_email, mobile_number, product_name, message`
  (+ `quantity, unit, delivery_location` for quotes), "Not provided" for blanks.
  If a template is missing, the form opens a prefilled `mailto:` instead.
- **EmailJS (careers)**: template ID **empty in production** → the form shows
  "Online applications are not available yet". Params include the PDF CV as a base64
  data URL (max 10 MB), honeypot field, 60-second per-browser cooldown.
- **WhatsApp**: `https://wa.me/919373307882?text=…`.
- **Google Maps**: official place URL for every "Get Directions" button.
- No backend, database, analytics or cookies.

## 6. SEO (live)

- Canonical domain `https://ranjanaindustries.com`; titles/descriptions in `app_routes.dart` and `seo_copy.dart`.
- Titles already containing "Ranjana Group" are used as-is; others get " | Ranjana Group of Industries".
- JSON-LD: Organization + LocalBusiness, WebSite, BreadcrumbList, Product (3 products).
- OG/Twitter: `/og-image.jpg` 1200×630, `summary_large_image`.
- sitemap.xml (16 URLs incl. products + news), robots.txt, real 404 (`noindex`).

## 7. Findings / open questions for the business

1. Brief lists **Jio-bp** and **Gulf Oil** as clients; the live site only shows BPCL, HPCL,
   IndianOil logos + "10+ Others" and no Jio-bp/Gulf Oil logo files exist. Migrated as live.
2. Privacy Policy and Terms reference `ranjana-group.web.app` and "Google Firebase" hosting.
   Migrated verbatim; must be updated if hosting moves to Vercel.
3. About page meta description mentions "vision" but no vision statement is published.
4. Careers EmailJS template is not configured, so online applications do not send (same as live).
5. Business data still pending: office hours, CIN, processing/storage capacities, impact figures,
   industry sectors, certifications, TDS/SDS PDFs, social media URLs.
