# Feature Mapping — Flutter widget → Next.js component

| Flutter | Next.js | Type |
|---|---|---|
| `SiteShell`, `SiteHeader`, `_DesktopNav`, `_HeaderGroup` | `components/layout/Header.tsx`, `NavMenu.tsx` | client (scroll state, menus) |
| `MobileNavDrawer` | `components/layout/MobileMenu.tsx` | client |
| `SiteFooter` | `components/layout/Footer.tsx` | server (+ `CopyButton` client) |
| `BrandWordmark` | `components/layout/BrandWordmark.tsx` | server |
| `FloatingActionsLayer`, `FloatingWhatsAppButton` | `components/layout/FloatingActions.tsx` | client |
| `showEnquiryDialog` | `components/enquiry/EnquiryDialog.tsx` + `EnquiryDialogProvider` | client (native `<dialog>`) |
| `UnifiedEnquiryForm`, `EnquiryFormController` | `components/enquiry/EnquiryForm.tsx` | client |
| `EnquiryValidators`, `EnquiryRequest`, `enquiryTemplateParams` | `lib/enquiry.ts` | shared TS |
| `EmailJsEnquirySender`, `EmailJsApplicationSender` | `lib/emailjs.ts` (fetch to EmailJS REST) | client |
| `ApplicationForm`, `showApplicationDialog` | `components/careers/ApplicationForm.tsx`, `ApplicationDialog.tsx` | client |
| `JobOpeningsSection`, `JobCard` | `components/careers/JobOpenings.tsx` | client (filters) |
| `PageHeader` | `components/common/PageBanner.tsx` | server |
| `SiteSection`, `SectionTone` | `components/common/Section.tsx` | server |
| `SectionHeading` | `components/common/SectionHeading.tsx` | server |
| `CtaBand` | `components/common/CtaBand.tsx` | server |
| `FeatureCard`, `CardSurface` | `components/common/FeatureCard.tsx` | server (CSS hover) |
| `NumberedFeatureCards` | `components/common/NumberedCards.tsx` | server |
| `KeyFigures`, `StatTile` | `components/common/KeyFigures.tsx` | server |
| `ProcessStepsView` | `components/common/ProcessSteps.tsx` | server (CSS responsive) |
| `PlaceholderNotice`, `Callout` | `components/common/Notice.tsx` | server |
| `ArrowLink`, buttons (`AppButtons`) | `components/common/Button.tsx`, `ArrowLink.tsx` | server |
| `CopyButton` | `components/common/CopyButton.tsx` | client |
| `Breadcrumbs` | `components/common/Breadcrumbs.tsx` | server + BreadcrumbList JSON-LD |
| `ContactChannelList`, `DirectionsButton` | `components/contact/ContactChannels.tsx` | server (+ CopyButton) |
| `LocationMapPanel` | `components/contact/LocationPanel.tsx` | server |
| `WhoWeAreGallery` | `components/home/WhoWeAreGallery.tsx` | server (CSS reveal/float, reduced-motion aware) |
| `HeroCarouselSection` (single image banner) | `components/home/HeroBanner.tsx` | server (`<picture>`-style responsive image) |
| `ProductsSection`, `ProductCard` | `components/products/ProductCard.tsx` | server (+ enquiry trigger client) |
| `ProductsPage` search/filter | `components/products/ProductCatalogue.tsx` | client (URL `?q=` / `?category=`) |
| `SpecificationsTable`, `ProductDocuments`, `GradeChips` | `components/products/*` | server |
| `ClientsSection` | `components/home/Clients.tsx` | server |
| `LeadershipSection` | `components/home/Leadership.tsx` | server |
| `AchievementsSection`, `_GalleryViewer` | `components/home/Achievements.tsx`, `AwardGallery.tsx` | server + client lightbox |
| `ManufacturingQualitySection` | `components/home/ManufacturingQuality.tsx` | server |
| `ImageCarousel` + `FacilityList` | `components/manufacturing/Infrastructure.tsx` | client |
| `NewsCard` | `components/news/NewsCard.tsx` | server |
| `LegalDocumentView` | `components/legal/LegalDocument.tsx` | server |
| `SeoPage`, `PageMeta`, `documentTitle` | Next Metadata API, `lib/seo.ts` | server |
| `tool/seo` (static HTML, JSON-LD, sitemap) | `app/sitemap.ts`, `app/robots.ts`, `components/seo/JsonLd.tsx` | server |
| `PageKeyboardScroll`, `HistoryScroll` | native browser behaviour (real document scroll, bfcache) | — |
| Riverpod providers / repositories | plain typed data modules in `src/data` | — |

## Behaviour preserved

- Enquiry form: General / Quote toggle; required fields and exact validation messages;
  product preselection from `?product=` and from product cards; EmailJS send; mailto fallback;
  success / failure states; "Start a new request".
- Careers: position list, PDF-only CV (magic-byte check, 10 MB), consent, honeypot,
  60 s cooldown, not-configured message.
- Products: search across name, descriptions, grades, applications (short terms match word start);
  category filter via `?category=`; "Clear filters".
- Copy-to-clipboard for email, phone, address, GSTIN.
- WhatsApp chat link with prefilled message.
- Award photo lightbox with previous/next and arrow keys.
- Reduced-motion preference disables reveal/float/hover transitions.
