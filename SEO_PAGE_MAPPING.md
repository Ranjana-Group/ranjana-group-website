# SEO page mapping

One primary topic per page, for the 16 indexable pages. The source is `src/config/seo.config.ts`, so change that file first. The rules behind these choices are in [SEO_STRATEGY.md](SEO_STRATEGY.md).

Intent describes why someone searches: **commercial** (choosing a supplier), **informational** (learning) or **navigational** (looking for this company).

| Page | Primary keyword | Intent |
| --- | --- | --- |
| [`/`](#home) | Ranjana Group of Industries | navigational |
| [`/about`](#about) | about Ranjana Group of Industries | informational |
| [`/products`](#products) | refined oil products | commercial |
| [`/products/base-oil`](#productsbase-oil) | re-refined base oil (RRBO) manufacturer | commercial |
| [`/products/lubricants`](#productslubricants) | industrial lubricant oil manufacturer | commercial |
| [`/products/grease`](#productsgrease) | industrial grease manufacturer | commercial |
| [`/manufacturing`](#manufacturing) | used oil re-refining plant Nagpur | informational |
| [`/quality`](#quality) | lubricant and base oil quality testing | informational |
| [`/sustainability`](#sustainability) | used oil recycling | informational |
| [`/industries`](#industries) | industrial lubricant applications | commercial |
| [`/news`](#news) | used oil re-refining news | informational |
| [`/contact`](#contact) | contact Ranjana Group | navigational |
| [`/partner-with-us`](#partner-with-us) | lubricant distributorship | commercial |
| [`/career`](#career) | Ranjana Group careers | navigational |
| [`/privacy-policy`](#privacy-policy) | Ranjana Group privacy policy | navigational |
| [`/terms`](#terms) | Ranjana Group terms and conditions | navigational |

## Avoiding overlap between pages

- **RRBO:** the base oil page targets buyers. Manufacturing covers the process and Sustainability covers recycling, and both link to the base oil page.
- **Lubricants and grease:** each has its own page. `/products` targets the range as a whole.
- **Applications:** product pages list their own uses. `/industries` is reserved for customer sectors once they are confirmed.

Not included: the three demo news articles and the 404 page, which are `noindex`.

## Home

- **Title:** Ranjana Group of Industries | RRBO, Base Oil, Lubricants & Grease
- **Description:** Re-refined base oil (RRBO), lubricant oil and industrial grease from Ranjana Group of Industries, MIDC Butibori, Nagpur. B2B supply across India.
- **H1:** Ranjana Group of Industries Private Limited: re-refined base oil (RRBO), lubricant oil and grease manufacturer
- **Primary keyword:** Ranjana Group of Industries
- **Supporting topics:** RRBO, lubricant and grease manufacturer India; base oil manufacturer Nagpur
- **Page type:** WebPage
- **Share image:** `/og-image.jpg`
- **Related links:** none

## /about

- **Title:** About Ranjana Group of Industries | Refined Oil Products
- **Description:** Learn about Ranjana Group of Industries, its business, vision and expertise in used oil re-refining and refined oil products.
- **H1:** About Us
- **Primary keyword:** about Ranjana Group of Industries
- **Supporting topics:** used oil re-refining company; refined oil products company Nagpur
- **Page type:** AboutPage
- **Share image:** `/og/about.jpg`
- **Related links:** `/sustainability`, `/quality`, `/partner-with-us`

## /products

- **Title:** Oil Products | RRBO, Lubricant Oil & Grease | Ranjana Group
- **Description:** Explore Ranjana Group's product range, including re-refined base oil (RRBO), lubricant oil and industrial grease for B2B buyers.
- **H1:** Refined Oil Products
- **Primary keyword:** refined oil products
- **Supporting topics:** RRBO, lubricant oil and grease supplier; bulk oil products B2B
- **Page type:** CollectionPage
- **Share image:** `/og/products.jpg`
- **Related links:** `/manufacturing`, `/quality`, `/contact`

## /products/base-oil

- **Title:** Re-Refined Base Oil (RRBO) Manufacturer | Ranjana Group
- **Description:** Discover re-refined base oil (RRBO) in Light, Medium and Heavy grades from Ranjana Group's MIDC Butibori, Nagpur facility. Contact us for bulk enquiries.
- **H1:** Re-Refined Base Oil (RRBO)
- **Primary keyword:** re-refined base oil (RRBO) manufacturer
- **Supporting topics:** RRBO supplier India; base oil for lubricant blenders; Light, Medium and Heavy base oil
- **Page type:** ItemPage
- **Share image:** `/og/product-base-oil.jpg`
- **Related links:** `/sustainability`, `/manufacturing`, `/quality`

## /products/lubricants

- **Title:** Industrial & Automotive Lubricant Oil | Ranjana Group
- **Description:** Explore automotive, industrial and specialty lubricant oils from Ranjana Group of Industries in Nagpur. Enquire about B2B and bulk supply.
- **H1:** Lubricant Oil
- **Primary keyword:** industrial lubricant oil manufacturer
- **Supporting topics:** automotive lubricant oil; lubricant oil supplier India; specialty lubricants
- **Page type:** ItemPage
- **Share image:** `/og/product-lubricants.jpg`
- **Related links:** `/quality`, `/manufacturing`, `/partner-with-us`

## /products/grease

- **Title:** Industrial Grease Manufacturer & Supplier | Ranjana Group
- **Description:** Explore lubricating grease for bearings, gears and heavy-duty industrial machinery from Ranjana Group of Industries, Nagpur, Maharashtra.
- **H1:** Grease
- **Primary keyword:** industrial grease manufacturer
- **Supporting topics:** lubricating grease supplier India; bearing grease; heavy-duty machinery grease
- **Page type:** ItemPage
- **Share image:** `/og/product-grease.jpg`
- **Related links:** `/quality`, `/manufacturing`, `/partner-with-us`

## /manufacturing

- **Title:** Oil Refining & Manufacturing Infrastructure | Ranjana Group
- **Description:** Learn about Ranjana Group of Industries' refining and manufacturing infrastructure at MIDC Butibori, Nagpur.
- **H1:** Manufacturing & Infrastructure
- **Primary keyword:** used oil re-refining plant Nagpur
- **Supporting topics:** used oil re-refining process; dehydration, filtration and distillation of used oil
- **Page type:** WebPage
- **Share image:** `/og/manufacturing.jpg`
- **Related links:** `/products/base-oil`, `/sustainability`, `/quality`

## /quality

- **Title:** Quality Assurance & Testing | Ranjana Group of Industries
- **Description:** Read about quality assurance, laboratory testing and quality control practices at Ranjana Group of Industries.
- **H1:** Quality & Certifications
- **Primary keyword:** lubricant and base oil quality testing
- **Supporting topics:** in-house oil testing laboratory; lubricant quality control process
- **Page type:** WebPage
- **Share image:** `/og/quality.jpg`
- **Related links:** `/products/base-oil`, `/products/lubricants`, `/products/grease`, `/manufacturing`

## /sustainability

- **Title:** Sustainability & Used Oil Re-Refining | Ranjana Group
- **Description:** Learn how used oil re-refining supports resource recovery, waste reduction and responsible oil management at Ranjana Group.
- **H1:** Sustainability
- **Primary keyword:** used oil recycling
- **Supporting topics:** circular economy lubricants; used oil EPR and CPCB compliance
- **Page type:** WebPage
- **Share image:** `/og/sustainability.jpg`
- **Related links:** `/products/base-oil`, `/manufacturing`, `/partner-with-us`

## /industries

- **Title:** Industries We Serve | Ranjana Group of Industries
- **Description:** Explore industrial sectors and applications served by Ranjana Group's re-refined base oil, lubricant oil and grease products.
- **H1:** Industries We Serve
- **Primary keyword:** industrial lubricant applications
- **Supporting topics:** industries using base oil, lubricants and grease
- **Page type:** WebPage
- **Share image:** `/og/industries.jpg`
- **Related links:** `/products/base-oil`, `/products/lubricants`, `/products/grease`

## /news

- **Title:** News & Industry Insights | Ranjana Group of Industries
- **Description:** Read company updates and useful insights about used oil re-refining, base oil, industrial lubricants and grease.
- **H1:** News & Insights
- **Primary keyword:** used oil re-refining news
- **Supporting topics:** base oil and lubricant industry insights
- **Page type:** CollectionPage
- **Share image:** `/og/news.jpg`
- **Related links:** `/about`, `/sustainability`

## /contact

- **Title:** Contact Ranjana Group | Bulk Oil Product Enquiries
- **Description:** Contact Ranjana Group of Industries in MIDC Butibori, Nagpur for RRBO, lubricant oil and grease enquiries, quotations and B2B supply.
- **H1:** Contact Us
- **Primary keyword:** contact Ranjana Group
- **Supporting topics:** bulk base oil enquiry; lubricant and grease quotation Nagpur
- **Page type:** ContactPage
- **Share image:** `/og/contact.jpg`
- **Related links:** `/products/base-oil`, `/products/lubricants`, `/products/grease`, `/partner-with-us`

## /partner-with-us

- **Title:** Distributors, Dealers & Used Oil Suppliers | Ranjana Group
- **Description:** Become a Ranjana Group of Industries Private Limited distributor, dealer or supply partner for base oils, lubricants and grease.
- **H1:** Partner With Us
- **Primary keyword:** lubricant distributorship
- **Supporting topics:** lubricant dealer opportunity; sell used oil to a re-refiner; bulk lubricant supply contract
- **Page type:** WebPage
- **Share image:** `/og/partner-with-us.jpg`
- **Related links:** `/sustainability`, `/manufacturing`, `/about`

## /career

- **Title:** Careers at Ranjana Group | Oil Re-Refining Jobs, Nagpur
- **Description:** Explore career opportunities at Ranjana Group of Industries Private Limited in manufacturing, quality, sales and operations.
- **H1:** Build your career with us
- **Primary keyword:** Ranjana Group careers
- **Supporting topics:** oil refinery jobs Nagpur; MIDC Butibori jobs
- **Page type:** WebPage
- **Share image:** `/og/career.jpg`
- **Related links:** `/about`, `/manufacturing`, `/quality`

## /privacy-policy

- **Title:** Privacy Policy | Ranjana Group of Industries
- **Description:** Privacy policy for the Ranjana Group of Industries Private Limited website, covering how enquiry and contact information is handled.
- **H1:** Privacy Policy
- **Primary keyword:** Ranjana Group privacy policy
- **Supporting topics:** none
- **Page type:** WebPage
- **Share image:** `/og-image.jpg`
- **Related links:** none

## /terms

- **Title:** Terms & Conditions | Ranjana Group of Industries
- **Description:** Terms for using the Ranjana Group of Industries Private Limited website, including product information, enquiries and quotations.
- **H1:** Terms & Conditions
- **Primary keyword:** Ranjana Group terms and conditions
- **Supporting topics:** none
- **Page type:** WebPage
- **Share image:** `/og-image.jpg`
- **Related links:** none
