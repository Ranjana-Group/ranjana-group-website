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

  bool get isDynamic => path.contains(':');
}

abstract final class AppRoutes {
  static const home = AppRoute(
    path: '/',
    label: 'Home',
    title: 'Refined Products. Responsible Manufacturing.',
    description:
        'Ranjana Group of Industries Private Limited — used oil re-refining and refined oil products '
        'manufacturing for B2B buyers across India.',
  );

  static const about = AppRoute(
    path: '/about',
    label: 'About Us',
    title: 'About Us',
    description:
        'Learn about Ranjana Group of Industries Private Limited: our company overview, vision, mission '
        'and manufacturing expertise in refined oil products.',
  );

  static const products = AppRoute(
    path: '/products',
    label: 'Products',
    title: 'Products',
    description:
        'Browse the Ranjana Group of Industries Private Limited refined oil product catalogue with grades, '
        'technical specifications, applications and packaging options.',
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
    description:
        'Ranjana Group of Industries Private Limited refinery overview, processing capabilities, machinery, '
        'production infrastructure and storage facilities.',
  );

  static const quality = AppRoute(
    path: '/quality',
    label: 'Quality',
    title: 'Quality & Certifications',
    description:
        'Quality assurance, laboratory testing and quality control practices '
        'at Ranjana Group of Industries Private Limited.',
  );

  static const sustainability = AppRoute(
    path: '/sustainability',
    label: 'Sustainability',
    title: 'Sustainability',
    description:
        'Used oil re-refining, resource recovery, waste reduction and '
        'environmental responsibility at Ranjana Group of Industries Private Limited.',
  );

  static const industries = AppRoute(
    path: '/industries',
    label: 'Industries',
    title: 'Industries We Serve',
    description:
        'Industrial sectors, customer segments and product applications '
        'served by Ranjana Group of Industries Private Limited refined oil products.',
  );

  static const news = AppRoute(
    path: '/news',
    label: 'News',
    title: 'News & Insights',
    description:
        'News, company updates and industry insights from Ranjana Group of Industries Private Limited, '
        'a used oil re-refining and refined oil products company.',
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
    description:
        'Contact Ranjana Group of Industries Private Limited for bulk purchase enquiries, quotations and '
        'supply orders from across India.',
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
