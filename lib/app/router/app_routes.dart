/// Central route registry — pure Dart (no Flutter imports) so the Phase 7
/// SEO / sitemap build tool can reuse it.
///
/// Titles and descriptions describe page purpose only; they contain no
/// unverified company claims.
library;

class AppRoute {
  const AppRoute({
    required this.path,
    required this.label,
    required this.title,
    required this.description,
    this.indexable = true,
    this.seoTitle,
  });

  /// URL path (GoRouter pattern for dynamic routes, e.g. `/products/:slug`).
  final String path;

  /// Short navigation label.
  final String label;

  /// Page title (without the brand suffix).
  final String title;

  /// Meta description (keep ≤ 160 characters).
  final String description;

  /// Whether the page should appear in sitemap.xml.
  final bool indexable;

  /// Search-result title (without the brand suffix) when it should differ
  /// from the on-page [title]; see core/seo/seo_copy.dart.
  final String? seoTitle;

  /// Title used for the document / search results.
  String get metaTitle => seoTitle ?? title;

  bool get isDynamic => path.contains(':');
}

abstract final class AppRoutes {
  static const home = AppRoute(
    path: '/',
    label: 'Home',
    title: 'Refined Products. Responsible Manufacturing.',
    seoTitle:
        'Ranjana Group of Industries | RRBO, Base Oil, Lubricants & Grease',
    description:
        'Explore re-refined base oil (RRBO), lubricant oil and industrial grease from Ranjana Group of Industries, based in MIDC Butibori, Nagpur. Enquire for B2B supply across India.',
  );

  static const about = AppRoute(
    path: '/about',
    label: 'About Us',
    title: 'About Us',
    seoTitle: 'About Ranjana Group of Industries | Refined Oil Products',
    description:
        'Learn about Ranjana Group of Industries, its business, vision and expertise in used oil re-refining and refined oil products.',
  );

  static const products = AppRoute(
    path: '/products',
    label: 'Products',
    title: 'Products',
    seoTitle: 'Oil Products | RRBO, Lubricant Oil & Grease | Ranjana Group',
    description:
        'Explore Ranjana Group\'s product range, including re-refined base oil (RRBO), lubricant oil and industrial grease for B2B buyers.',
  );

  static const productDetails = AppRoute(
    path: '/products/:slug',
    label: 'Product Details',
    title: 'Product Details',
    description:
        'Product description, grades, technical specifications, applications '
        'and TDS/SDS documents from Ranjana Group of Industries Private Limited.',
    indexable: false, // individual product URLs are listed from catalogue data
  );

  static const manufacturing = AppRoute(
    path: '/manufacturing',
    label: 'Manufacturing',
    title: 'Manufacturing & Infrastructure',
    seoTitle: 'Oil Refining & Manufacturing Infrastructure | Ranjana Group',
    description:
        'Learn about Ranjana Group of Industries\' refining and manufacturing infrastructure at MIDC Butibori, Nagpur.',
  );

  static const quality = AppRoute(
    path: '/quality',
    label: 'Quality',
    title: 'Quality & Certifications',
    seoTitle: 'Quality Assurance & Testing | Ranjana Group of Industries',
    description:
        'Read about quality assurance, laboratory testing and quality control practices at Ranjana Group of Industries.',
  );

  static const sustainability = AppRoute(
    path: '/sustainability',
    label: 'Sustainability',
    title: 'Sustainability',
    seoTitle: 'Sustainability & Used Oil Re-Refining | Ranjana Group',
    description:
        'Learn how used oil re-refining supports resource recovery, waste reduction and responsible oil management at Ranjana Group.',
  );

  static const industries = AppRoute(
    path: '/industries',
    label: 'Industries',
    title: 'Industries We Serve',
    seoTitle: 'Industries We Serve | Ranjana Group of Industries',
    description:
        'Explore industrial sectors and applications served by Ranjana Group\'s re-refined base oil, lubricant oil and grease products.',
  );

  static const news = AppRoute(
    path: '/news',
    label: 'News',
    title: 'News & Insights',
    seoTitle: 'News & Industry Insights | Ranjana Group of Industries',
    description:
        'Read company updates and useful insights about used oil re-refining, base oil, industrial lubricants and grease.',
  );

  static const newsArticle = AppRoute(
    path: '/news/:slug',
    label: 'Article',
    title: 'Article',
    description:
        'Read news, company updates and industry insights published by '
        'Ranjana Group of Industries Private Limited.',
    indexable: false, // individual article URLs are listed from news data
  );

  static const contact = AppRoute(
    path: '/contact',
    label: 'Contact',
    title: 'Contact Us',
    seoTitle: 'Contact Ranjana Group | Bulk Oil Product Enquiries',
    description:
        'Contact Ranjana Group of Industries in MIDC Butibori, Nagpur for RRBO, lubricant oil and grease enquiries, quotations and B2B supply.',
  );

  static const partner = AppRoute(
    path: '/partner-with-us',
    label: 'Partner With Us',
    title: 'Partner With Us',
    description:
        'Become a Ranjana Group of Industries Private Limited distributor, dealer or supply partner for '
        'base oils, lubricants and grease.',
  );

  static const career = AppRoute(
    path: '/career',
    label: 'Career',
    title: 'Career',
    description:
        'Explore career opportunities at Ranjana Group of Industries Private Limited in manufacturing, '
        'quality, sales and operations.',
  );

  static const careerJob = AppRoute(
    path: '/career/:slug',
    label: 'Job Opening',
    title: 'Job Opening',
    description:
        'Job details, responsibilities and requirements, and how to apply '
        'online to Ranjana Group of Industries Private Limited.',
    indexable: false, // openings change; they are listed on the Career page
  );

  static const privacy = AppRoute(
    path: '/privacy-policy',
    label: 'Privacy Policy',
    title: 'Privacy Policy',
    description:
        'Privacy policy for the Ranjana Group of Industries Private Limited website, covering how '
        'enquiry and contact information is handled.',
  );

  static const terms = AppRoute(
    path: '/terms',
    label: 'Terms & Conditions',
    title: 'Terms & Conditions',
    description:
        'Terms and conditions of use for the Ranjana Group of Industries Private Limited website.',
  );

  static const all = <AppRoute>[
    home,
    about,
    products,
    productDetails,
    manufacturing,
    quality,
    sustainability,
    industries,
    news,
    newsArticle,
    contact,
    partner,
    career,
    careerJob,
    privacy,
    terms,
  ];

  /// Catalogue listing with optional filters:
  /// `/products?category=<slug>&q=<text>` (empty values omitted).
  static String productsPath([Map<String, String> parameters = const {}]) =>
      parameters.isEmpty
      ? products.path
      : Uri(path: products.path, queryParameters: parameters).toString();

  /// Builds `/products/<slug>`.
  static String productPath(String slug) => '/products/$slug';

  /// Contact / enquiry page, optionally pre-selecting a product:
  /// `/contact?product=<slug>`.
  static String contactPath({String? product}) => product == null
      ? contact.path
      : Uri(
          path: contact.path,
          queryParameters: {'product': product},
        ).toString();

  /// Builds `/career/<slug>` (job opening details).
  static String careerJobPath(String slug) => '/career/$slug';

  /// Builds `/news/<slug>`.
  static String newsArticlePath(String slug) => '/news/$slug';
}
