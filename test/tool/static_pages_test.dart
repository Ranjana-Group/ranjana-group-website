import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:ranjana_group/app/router/app_routes.dart';

import '../../tool/seo/page_content.dart';
import '../../tool/seo/page_content_source.dart';
import '../../tool/seo/static_pages.dart';

const _template = '''
<!DOCTYPE html>
<html lang="en">
<head>
  <base href="/">
  <meta charset="UTF-8">
  <meta name="description" content="Original description.">
  <title>Ranjana Group of Industries Private Limited</title>
</head>
<body>
  <script src="flutter_bootstrap.js" async></script>
</body>
</html>
''';

const _site = 'https://www.example.com';

void main() {
  late List<StaticPage> pages;
  setUpAll(
    () async => pages = await buildStaticPages(content: buildPageContent()),
  );

  StaticPage page(String path) => pages.singleWhere((p) => p.path == path);

  group('page list', () {
    test('every static route, every product, every article and the 404', () {
      final paths = pages.map((p) => p.path).toSet();
      for (final r in AppRoutes.all.where((r) => !r.isDynamic)) {
        expect(paths, contains(r.path));
      }
      for (final slug in ['base-oil', 'lubricants', 'grease']) {
        expect(paths, contains('/products/$slug'));
      }
      expect(paths, contains('/news/demo-article-company-update'));
      expect(paths, contains('/404'));
      expect(paths.length, pages.length, reason: 'no duplicates');
    });

    test('file names suit cleanUrls hosting', () {
      expect(page('/').fileName, 'index.html');
      expect(page('/products').fileName, 'products.html');
      expect(page('/products/base-oil').fileName, 'products/base-oil.html');
      expect(page('/404').fileName, '404.html');
    });

    test('demo articles and the 404 page are noindex and not in sitemap', () {
      for (final p in pages.where((p) => p.path.startsWith('/news/'))) {
        expect(p.noIndex, isTrue, reason: p.path);
        expect(p.inSitemap, isFalse, reason: p.path);
      }
      expect(page('/404').noIndex, isTrue);
    });

    test('titles match the app (shared rule)', () {
      expect(page('/').documentTitle, AppRoutes.home.seoTitle);
      expect(
        page('/about').documentTitle,
        'About Us – Used Oil Re-Refining Company in Nagpur | '
        'Ranjana Group of Industries',
      );
      expect(
        page('/products/base-oil').documentTitle,
        'Re-Refined Base Oil (RRBO) Manufacturer – L, M, H Grades | '
        'Ranjana Group of Industries',
      );
    });
  });

  group('rendered HTML', () {
    test('route-specific title, description, robots and h1', () {
      final html = renderPage(_template, page('/about'));
      expect(
        html,
        contains(
          '<title>About Us – Used Oil Re-Refining Company in Nagpur | '
          'Ranjana Group of Industries</title>',
        ),
      );
      expect(
        html,
        contains(
          '<meta name="description" content="${escapeHtml(AppRoutes.about.description)}">',
        ),
      );
      expect(html, isNot(contains('Original description.')));
      expect('<title>'.allMatches(html), hasLength(1));
      expect('name="description"'.allMatches(html), hasLength(1));
      expect(html, contains('content="index, follow"'));
      expect(html, contains('<h1>About Us</h1>'));
      expect(html, contains('<script src="flutter_bootstrap.js" async>'));
    });

    test('crawlable links to every main page', () {
      final html = renderPage(_template, page('/products'));
      for (final r in primaryRoutes) {
        expect(html, contains('href="${r.path}"'), reason: r.path);
      }
      expect(html, contains('href="/products/base-oil"'));
    });

    test(
      'canonical/og:url only with a production origin, never on noindex',
      () {
        expect(
          renderPage(_template, page('/about')),
          isNot(contains('canonical')),
        );
        final withSite = renderPage(_template, page('/about'), siteUrl: _site);
        expect(
          withSite,
          contains('<link rel="canonical" href="$_site/about">'),
        );
        expect(
          withSite,
          contains('<meta property="og:url" content="$_site/about">'),
        );
        final notFound = renderPage(_template, page('/404'), siteUrl: _site);
        expect(notFound, isNot(contains('canonical')));
        expect(notFound, contains('content="noindex, follow"'));
      },
    );

    test('home page: Organization + LocalBusiness and WebSite JSON-LD', () {
      final html = renderPage(_template, page('/'), siteUrl: _site);
      expect(html, contains('"@type":["Organization","LocalBusiness"]'));
      expect(html, contains('"telephone":"+919373307882"'));
      expect(html, contains('"email":"info@ranjanaindustries.com"'));
      expect(html, contains('"postalCode":"441122"'));
      expect(html, contains('"logo":"$_site/icons/Icon-512.png"'));
      expect(html, contains('"@type":"WebSite"'));
      // Nothing that is not published on the site.
      for (final made in ['aggregateRating', 'review', '"offers"', 'price']) {
        expect(html, isNot(contains(made)), reason: made);
      }
      expect(html, contains('"sameAs":[]'), reason: 'no unverified profiles');
    });

    test('inner pages: BreadcrumbList; product pages: Product', () {
      final about = renderPage(_template, page('/about'), siteUrl: _site);
      expect(about, contains('"@type":"BreadcrumbList"'));
      expect(about, isNot(contains('"@type":"Product"')));
      final product = renderPage(
        _template,
        page('/products/base-oil'),
        siteUrl: _site,
      );
      expect(product, contains('"@type":"Product"'));
      expect(product, contains('"name":"Re-Refined Base Oil (RRBO)"'));
      expect(
        product,
        contains(
          '"image":"$_site/assets/assets/images/products/base-oil.webp"',
        ),
      );
      expect(product, contains('"item":"$_site/products"'));
      expect(product, isNot(contains('"offers"')));
      // No structured data without the production origin.
      expect(renderPage(_template, page('/about')), isNot(contains('ld+json')));
    });

    test('social sharing: large image card with og:image', () {
      final html = renderPage(_template, page('/'), siteUrl: _site);
      expect(html, contains('content="summary_large_image"'));
      expect(
        html,
        contains('<meta property="og:image" content="$_site/og-image.jpg">'),
      );
      expect(html, contains('<meta property="og:image:width" content="1200">'));
      expect(File('web/og-image.jpg').existsSync(), isTrue);
    });

    test('crawlable page text from the app content', () {
      final about = renderPage(_template, page('/about'));
      expect(
        about,
        contains('<h2>Building value through responsible recycling.</h2>'),
      );
      expect(about, contains('<h3>Used Oil Re-Refining</h3>'));
      final home = renderPage(_template, page('/'));
      expect(home, isNot(contains('*')), reason: 'emphasis markers removed');
      expect(home, contains('Re-Refined Base Oil (RRBO)'));
      final contact = renderPage(_template, page('/contact'));
      expect(contact, contains('+91 9373307882'));
      expect(contact, contains('MIDC Butibori'));
      final product = renderPage(_template, page('/products/grease'));
      expect(product, contains('<h2>Applications</h2>'));
      expect(product, contains('Bearings, Gears'));
      // Placeholder values the pages hide are not published either.
      final manufacturing = renderPage(_template, page('/manufacturing'));
      expect(manufacturing, isNot(contains('Processing capacity')));
    });

    test('content JSON round-trips', () {
      final content = buildPageContent();
      final again = decodePageContent(encodePageContent(content));
      expect(again.keys, content.keys);
      expect(
        again['/about']!.first.paragraphs,
        content['/about']!.first.paragraphs,
      );
    });

    test('text is HTML-escaped', () {
      final html = renderPage(_template, page('/'));
      expect(html, contains('Terms &amp; Conditions'));
      expect(escapeHtml('<a & "b">'), '&lt;a &amp; &quot;b&quot;&gt;');
    });

    test('refuses to process an already processed file', () {
      final once = renderPage(_template, page('/'));
      expect(() => renderPage(once, page('/about')), throwsStateError);
    });

    test('static block hides once Flutter adds its view', () {
      expect(
        renderPage(_template, page('/')),
        contains('#seo-content:has(~ flutter-view){display:none}'),
      );
    });
  });

  group('robots.txt and sitemap.xml', () {
    test('robots allows crawling; sitemap line only with an origin', () {
      expect(renderRobots(), 'User-agent: *\nAllow: /\n');
      expect(
        renderRobots(siteUrl: _site),
        contains('Sitemap: $_site/sitemap.xml'),
      );
    });

    test('sitemap lists indexable pages only, with absolute URLs', () {
      final xml = renderSitemap(pages, _site);
      expect(xml, startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
      expect(xml, contains('<loc>$_site/</loc>'));
      expect(xml, contains('<loc>$_site/products/base-oil</loc>'));
      expect(xml, isNot(contains('demo-article')));
      expect(xml, isNot(contains('/404')));
      expect(xml, isNot(contains('<loc>$_site/products/:slug</loc>')));
      expect(xml, isNot(contains('lastmod')), reason: 'no invented dates');
      expect(
        renderSitemap(pages, _site, lastmod: '2026-12-08'),
        contains('<loc>$_site/</loc><lastmod>2026-12-08</lastmod>'),
      );
    });
  });

  // Hosting is deployed by the GitHub workflow from the "deploy" folder
  // (a copy of build/web). Every public route has its own static file
  // (cleanUrls), so there is no catch-all rewrite: unknown URLs get
  // 404.html with a real 404 status instead of the home page (Dec 2026).
  test('hosting config: deploy folder, clean URLs, real 404s', () {
    final cfg = File('hosting/firebase/firebase.json').readAsStringSync();
    expect(cfg, contains('"public": "deploy"'));
    expect(cfg, contains('"cleanUrls": true'));
    expect(cfg, isNot(contains('"rewrites"')));
  });

  test('every routable page has a static file (no catch-all needed)', () {
    final files = pages.map((p) => p.fileName).toSet();
    for (final r in AppRoutes.all.where((r) => !r.isDynamic)) {
      expect(files, contains(page(r.path).fileName), reason: r.path);
    }
  });
}
