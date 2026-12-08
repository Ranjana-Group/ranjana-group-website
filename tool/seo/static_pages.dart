/// Static, crawlable HTML per route.
///
/// After `flutter build web`, every known route gets its own HTML file with
/// route-specific `<title>`, meta description, robots, Open Graph / Twitter
/// tags, canonical URL (only when the production origin is known), JSON-LD
/// structured data and a plain-HTML copy of the page's text that crawlers
/// can read without JavaScript. The Flutter app still boots from the same
/// file and hides the block once it draws.
///
/// Pure Dart: uses only Flutter-free sources (route registry, SEO copy,
/// catalogue and news data, company info). Page text from Flutter content
/// classes arrives as JSON (see page_content.dart).
library;

import 'dart:convert';

import 'package:ranjana_group/app/router/app_routes.dart';
import 'package:ranjana_group/core/constants/company_info.dart';
import 'package:ranjana_group/core/constants/social_links.dart';
import 'package:ranjana_group/core/seo/seo_copy.dart';
import 'package:ranjana_group/core/seo/seo_text.dart';
import 'package:ranjana_group/features/careers/data/job_openings_data.dart';
import 'package:ranjana_group/features/news/data/demo_news_articles.dart';
import 'package:ranjana_group/features/products/data/datasources/catalogue_data_source.dart';

import 'page_content.dart';

/// Marker proving a file has already been processed.
const seoContentId = 'seo-content';

/// Social sharing image (web/og-image.jpg, copied to the site root).
const ogImagePath = '/og-image.jpg';
const ogImageWidth = 1200;
const ogImageHeight = 630;

/// Logo for structured data (web/icons, copied to the site root).
const logoPath = '/icons/Icon-512.png';

class StaticPage {
  const StaticPage({
    required this.path,
    required this.title,
    required this.description,
    this.heading,
    this.isHome = false,
    this.noIndex = false,
    this.inSitemap = true,
    this.links = const [],
    this.sections = const [],
    this.breadcrumbs = const [],
    this.product,
  });

  final String path;

  /// Search-result title (without the brand suffix, except on home).
  final String title;
  final String description;

  /// Visible `<h1>`; defaults to [title].
  final String? heading;
  final bool isHome;
  final bool noIndex;
  final bool inSitemap;

  /// Extra page-specific links (e.g. product pages from the catalogue).
  final List<({String label, String href})> links;

  /// The page's own text (see page_content.dart).
  final List<ContentSection> sections;

  /// Trail above this page (Home first), for BreadcrumbList.
  final List<({String name, String path})> breadcrumbs;

  /// Catalogue entry for product pages (Product structured data).
  final Map<String, dynamic>? product;

  String get documentTitle => documentTitleFor(this);

  /// Output file relative to the build directory (`cleanUrls` hosting:
  /// `/products` → `products.html`).
  String get fileName => switch (path) {
    '/' => 'index.html',
    '/404' => '404.html',
    _ => '${path.substring(1)}.html',
  };
}

String documentTitleFor(StaticPage p) =>
    documentTitle(p.title, isHome: p.isHome);

/// Navigation links rendered in every static page.
const primaryRoutes = [
  AppRoutes.home,
  AppRoutes.about,
  AppRoutes.products,
  AppRoutes.manufacturing,
  AppRoutes.quality,
  AppRoutes.sustainability,
  AppRoutes.industries,
  AppRoutes.news,
  AppRoutes.contact,
];

const _home = (name: 'Home', path: '/');

/// Contact details as page text (verified company info only).
List<ContentSection> _contactSections() => [
  ContentSection(
    heading: 'Contact details',
    items: [
      if (CompanyInfo.registeredAddress != null)
        ContentItem(
          'Address',
          CompanyInfo.registeredAddress!.replaceAll('\n', ' '),
        ),
      if (CompanyInfo.businessPhone != null)
        ContentItem('Phone', CompanyInfo.businessPhone!),
      if (CompanyInfo.enquiryEmail != null)
        ContentItem('Email', CompanyInfo.enquiryEmail!),
    ],
  ),
];

/// Product page text from the catalogue entry.
List<ContentSection> _productSections(Map<String, dynamic> p) {
  List<String> strings(String key) => [
    for (final v in (p[key] as List? ?? const [])) '$v',
  ];
  final applications = strings('applications');
  final grades = strings('grades');
  final packaging = strings('packaging');
  return [
    ContentSection(paragraphs: [p['fullDescription'] as String]),
    if (grades.isNotEmpty)
      ContentSection(heading: 'Grades', paragraphs: [grades.join(', ')]),
    if (applications.isNotEmpty)
      ContentSection(
        heading: 'Applications',
        paragraphs: [applications.join(', ')],
      ),
    if (packaging.isNotEmpty)
      ContentSection(heading: 'Packaging', paragraphs: [packaging.join(', ')]),
    const ContentSection(
      heading: 'Bulk enquiries',
      paragraphs: [
        'Request a quotation for bulk supply across India from our '
            'contact page.',
      ],
    ),
  ];
}

/// Every page to generate: static routes, catalogue products, news articles
/// and the 404 page. [content] is the exported page text (optional: pages
/// without it still get their title, description and links).
Future<List<StaticPage>> buildStaticPages({
  PageContent content = const {},
}) async {
  final products = await const CatalogueProductDataSource().fetchProducts();
  final productLinks = [
    for (final p in products)
      (
        label: p['name'] as String,
        href: AppRoutes.productPath(p['slug'] as String),
      ),
  ];
  final articleLinks = [
    for (final a in demoNewsArticles)
      if (a['demo'] != true)
        (
          label: a['title'] as String,
          href: AppRoutes.newsArticlePath(a['slug'] as String),
        ),
  ];
  final productsCrumb = (
    name: AppRoutes.products.label,
    path: AppRoutes.products.path,
  );
  final newsCrumb = (name: AppRoutes.news.label, path: AppRoutes.news.path);

  return [
    for (final r in AppRoutes.all.where((r) => !r.isDynamic))
      StaticPage(
        path: r.path,
        title: r.metaTitle,
        heading: r == AppRoutes.home ? CompanyInfo.brandName : r.title,
        description: r.description,
        isHome: r == AppRoutes.home,
        inSitemap: r.indexable,
        sections: [
          ...?content[r.path],
          if (r == AppRoutes.contact) ..._contactSections(),
        ],
        breadcrumbs: r == AppRoutes.home ? const [] : [_home],
        links: switch (r) {
          AppRoutes.products || AppRoutes.home => productLinks,
          AppRoutes.news => articleLinks,
          _ => const [],
        },
      ),
    for (final p in products)
      StaticPage(
        path: AppRoutes.productPath(p['slug'] as String),
        title: productSeo[p['slug']]?.title ?? p['name'] as String,
        heading: p['name'] as String,
        description:
            productSeo[p['slug']]?.description ??
            p['shortDescription'] as String,
        sections: _productSections(p),
        breadcrumbs: [_home, productsCrumb],
        product: p,
        links: [
          (label: 'All products', href: AppRoutes.products.path),
          (label: 'Request a quote', href: AppRoutes.contact.path),
        ],
      ),
    // Published job openings only (sample openings never reach production).
    for (final j in publishedJobOpenings)
      StaticPage(
        path: AppRoutes.careerJobPath(j.slug),
        title: j.title,
        description: j.summary,
        inSitemap: false, // openings change; listed on the Career page
        breadcrumbs: [
          _home,
          (name: AppRoutes.career.label, path: AppRoutes.career.path),
        ],
        links: [(label: 'All openings', href: AppRoutes.career.path)],
      ),
    for (final a in demoNewsArticles)
      StaticPage(
        path: AppRoutes.newsArticlePath(a['slug'] as String),
        title: a['title'] as String,
        description: a['summary'] as String,
        // Demo/sample articles are never indexed or listed.
        noIndex: a['demo'] == true,
        inSitemap: a['demo'] != true,
        breadcrumbs: [_home, newsCrumb],
        links: [(label: 'All news', href: AppRoutes.news.path)],
      ),
    const StaticPage(
      path: '/404',
      title: 'Page Not Found',
      description: 'The requested page could not be found.',
      noIndex: true,
      inSitemap: false,
    ),
  ];
}

String escapeHtml(String s) => s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

/// JSON for a `<script type="application/ld+json">` block: `<` is escaped
/// so text can never close the script element.
String _jsonLd(Object data) =>
    '  <script type="application/ld+json">'
    '${jsonEncode(data).replaceAll('<', r'<')}</script>';

/// Organization + LocalBusiness facts (verified company info only).
Map<String, Object?> _organization(String siteUrl) => {
  '@type': ['Organization', 'LocalBusiness'],
  '@id': '$siteUrl/#organization',
  'name': CompanyInfo.brandName,
  'url': '$siteUrl/',
  'logo': '$siteUrl$logoPath',
  'image': '$siteUrl$ogImagePath',
  'description': AppRoutes.home.description,
  if (CompanyInfo.yearEstablished != null)
    'foundingDate': CompanyInfo.yearEstablished,
  if (CompanyInfo.businessPhone != null)
    'telephone': CompanyInfo.businessPhone!.replaceAll(' ', ''),
  if (CompanyInfo.enquiryEmail != null) 'email': CompanyInfo.enquiryEmail,
  if (CompanyInfo.gstin != null) 'taxID': CompanyInfo.gstin,
  if (CompanyInfo.registeredAddress != null)
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Plot B-95/96, MIDC Butibori, Taluka Hingana',
      'addressLocality': 'Nagpur',
      'addressRegion': 'Maharashtra',
      'postalCode': '441122',
      'addressCountry': 'IN',
    },
  if (CompanyInfo.mapsPlaceUrl != null) 'hasMap': CompanyInfo.mapsPlaceUrl,
  'areaServed': {'@type': 'Country', 'name': 'India'},
  'sameAs': [
    for (final l in SocialMediaConfig.links)
      if (l.verifiedUri != null) l.verifiedUri.toString(),
  ],
};

/// Structured data for [page] (requires the production origin).
List<String> _structuredData(StaticPage page, String siteUrl) {
  final url = absoluteUrl(siteUrl, page.path);
  final org = {'@id': '$siteUrl/#organization'};
  final blocks = <Object>[];
  if (page.isHome) {
    blocks.add({
      '@context': 'https://schema.org',
      '@graph': [
        _organization(siteUrl),
        {
          '@type': 'WebSite',
          '@id': '$siteUrl/#website',
          'url': '$siteUrl/',
          'name': seoBrand,
          'alternateName': CompanyInfo.brandName,
          'publisher': org,
          'inLanguage': 'en-IN',
        },
      ],
    });
  }
  if (page.breadcrumbs.isNotEmpty) {
    final trail = [
      ...page.breadcrumbs,
      (name: page.heading ?? page.title, path: page.path),
    ];
    blocks.add({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        for (var i = 0; i < trail.length; i++)
          {
            '@type': 'ListItem',
            'position': i + 1,
            'name': trail[i].name,
            'item': absoluteUrl(siteUrl, trail[i].path),
          },
      ],
    });
  }
  final p = page.product;
  if (p != null) {
    // No offers, prices, ratings or reviews: none are published.
    blocks.add({
      '@context': 'https://schema.org',
      '@type': 'Product',
      'name': p['name'],
      'description': p['fullDescription'],
      'url': url,
      'image': '$siteUrl/assets/${p['image']}',
      'category': page.heading,
      'brand': {'@type': 'Brand', 'name': seoBrand},
      'manufacturer': org,
    });
  }
  return [for (final b in blocks) _jsonLd(b)];
}

String _sectionsHtml(List<ContentSection> sections) {
  final out = StringBuffer();
  for (final s in sections) {
    out.writeln('      <section>');
    if (s.heading != null) {
      out.writeln('        <h2>${escapeHtml(s.heading!)}</h2>');
    }
    for (final p in s.paragraphs) {
      out.writeln('        <p>${escapeHtml(p)}</p>');
    }
    for (final i in s.items) {
      out
        ..writeln('        <h3>${escapeHtml(i.title)}</h3>')
        ..writeln('        <p>${escapeHtml(i.body)}</p>');
    }
    out.writeln('      </section>');
  }
  return out.toString();
}

String _breadcrumbHtml(StaticPage page) {
  if (page.breadcrumbs.isEmpty) return '';
  final crumbs = page.breadcrumbs
      .map((c) => '<a href="${c.path}">${escapeHtml(c.name)}</a>')
      .join(' › ');
  return '      <nav aria-label="Breadcrumb">$crumbs › '
      '${escapeHtml(page.heading ?? page.title)}</nav>\n';
}

/// Renders [page] from the Flutter build's `index.html` [template].
String renderPage(String template, StaticPage page, {String? siteUrl}) {
  if (template.contains('id="$seoContentId"')) {
    throw StateError(
      'index.html was already processed — run `flutter build web` first.',
    );
  }
  final title = escapeHtml(page.documentTitle);
  final description = escapeHtml(page.description);
  final canonical = (siteUrl == null || page.noIndex)
      ? null
      : absoluteUrl(siteUrl, page.path);

  final head = StringBuffer()
    ..writeln('<title>$title</title>')
    ..writeln('  <meta name="description" content="$description">')
    ..writeln(
      '  <meta name="robots" content="${page.noIndex ? 'noindex, follow' : 'index, follow'}">',
    )
    ..writeln(
      '  <meta property="og:site_name" content="${CompanyInfo.brandName}">',
    )
    ..writeln('  <meta property="og:title" content="$title">')
    ..writeln('  <meta property="og:description" content="$description">')
    ..writeln(
      '  <meta property="og:type" content="${page.product != null ? 'product' : 'website'}">',
    )
    ..writeln('  <meta property="og:locale" content="en_IN">')
    ..writeln('  <meta name="twitter:card" content="summary_large_image">')
    ..writeln('  <meta name="twitter:title" content="$title">')
    ..writeln('  <meta name="twitter:description" content="$description">');
  if (siteUrl != null) {
    final image = escapeHtml('$siteUrl$ogImagePath');
    head
      ..writeln('  <meta property="og:image" content="$image">')
      ..writeln('  <meta property="og:image:width" content="$ogImageWidth">')
      ..writeln('  <meta property="og:image:height" content="$ogImageHeight">')
      ..writeln(
        '  <meta property="og:image:alt" content="${escapeHtml(seoBrand)} refinery and products">',
      )
      ..writeln('  <meta name="twitter:image" content="$image">');
  }
  if (canonical != null) {
    head
      ..writeln('  <link rel="canonical" href="${escapeHtml(canonical)}">')
      ..writeln(
        '  <meta property="og:url" content="${escapeHtml(canonical)}">',
      );
    _structuredData(page, siteUrl!).forEach(head.writeln);
  }
  head.writeln(_style);

  final nav = primaryRoutes
      .map((r) => '<a href="${r.path}">${escapeHtml(r.label)}</a>')
      .join('\n        ');
  final links = page.links.isEmpty
      ? ''
      : '      <ul>\n${page.links.map((l) => '        <li><a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a></li>').join('\n')}\n      </ul>\n';
  final heading = page.isHome
      ? CompanyInfo.brandName
      : (page.heading ?? page.title);

  final body =
      '''
  <div id="$seoContentId">
    <header>
      <a class="brand" href="/">${CompanyInfo.brandName}</a>
      <nav aria-label="Main">
        $nav
      </nav>
    </header>
    <main>
${_breadcrumbHtml(page)}      <h1>${escapeHtml(heading)}</h1>
      <p>$description</p>
${_sectionsHtml(page.sections)}$links    </main>
    <footer>
      <a href="${AppRoutes.privacy.path}">${escapeHtml(AppRoutes.privacy.label)}</a>
      <a href="${AppRoutes.terms.path}">${escapeHtml(AppRoutes.terms.label)}</a>
    </footer>
  </div>
  <noscript>This website needs JavaScript for the full experience.</noscript>
''';

  return template
      .replaceFirst(
        RegExp(r'<title>.*?</title>', dotAll: true),
        head.toString().trimRight(),
      )
      .replaceFirst(RegExp(r'\s*<meta name="description"[^>]*>'), '')
      .replaceFirst('<body>', '<body>\n$body');
}

/// Readable pre-render styling; hidden as soon as Flutter adds its view.
const _style = '''
  <style>
    body{margin:0}
    noscript{display:block;font-family:system-ui,sans-serif;padding:16px 24px;color:#5B6B80}
    #seo-content{font-family:Poppins,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#46566B;max-width:960px;margin:0 auto;padding:0 24px}
    #seo-content header{background:#071D3A;margin:0 -24px;padding:16px 24px}
    #seo-content header a{color:#fff;margin-right:16px;text-decoration:none;line-height:2}
    #seo-content .brand{font-weight:700;display:block}
    #seo-content h1,#seo-content h2,#seo-content h3{color:#152B4A}
    #seo-content a{color:#C2410C}
    #seo-content footer a{margin-right:16px}
    #seo-content:has(~ flutter-view){display:none}
  </style>''';

/// `sitemap.xml` listing indexable pages (requires the production origin).
/// [lastmod] (YYYY-MM-DD) is the date of the deployed commit, when known.
String renderSitemap(
  List<StaticPage> pages,
  String siteUrl, {
  String? lastmod,
}) {
  final mod = lastmod == null ? '' : '<lastmod>$lastmod</lastmod>';
  final urls = pages
      .where((p) => p.inSitemap && !p.noIndex)
      .map(
        (p) =>
            '  <url><loc>${escapeHtml(absoluteUrl(siteUrl, p.path))}</loc>$mod</url>',
      )
      .join('\n');
  return '<?xml version="1.0" encoding="UTF-8"?>\n'
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
      '$urls\n</urlset>\n';
}

/// `robots.txt`; references the sitemap only when the origin is known.
String renderRobots({String? siteUrl}) =>
    'User-agent: *\nAllow: /\n'
    '${siteUrl == null ? '' : 'Sitemap: $siteUrl/sitemap.xml\n'}';
