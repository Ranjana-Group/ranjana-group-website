// Generates static, crawlable HTML per route into a Flutter web build.
//
//   dart run tool/seo/generate_static_pages.dart <build-dir>
//       [--site-url=https://…] [--content=build/seo_content.json]
//       [--lastmod=YYYY-MM-DD]
//
// --content: page text exported by tool/seo/export_page_content_test.dart.
// --lastmod: date of the deployed commit, written to sitemap.xml.
//
// Run right after `flutter build web` (hosting/firebase/build.ps1 and the
// GitHub workflow do both).
import 'dart:io';

import 'page_content.dart';
import 'static_pages.dart';

Never _usage(String message) {
  stderr.writeln(message);
  exit(64);
}

Future<void> main(List<String> args) async {
  if (args.isEmpty) {
    _usage(
      'usage: generate_static_pages.dart <build-dir> [--site-url=https://…] '
      '[--content=<json>] [--lastmod=YYYY-MM-DD]',
    );
  }
  final dir = Directory(args.first);
  String? siteUrl;
  String? contentPath;
  String? lastmod;
  for (final a in args.skip(1)) {
    if (a.startsWith('--site-url=')) {
      final v = a.substring('--site-url='.length).trim();
      if (v.isNotEmpty) {
        final uri = Uri.tryParse(v);
        if (uri == null || uri.scheme != 'https' || uri.host.isEmpty) {
          _usage('--site-url must be an https origin, got "$v"');
        }
        siteUrl = v.endsWith('/') ? v.substring(0, v.length - 1) : v;
      }
    } else if (a.startsWith('--content=')) {
      contentPath = a.substring('--content='.length).trim();
    } else if (a.startsWith('--lastmod=')) {
      final v = a.substring('--lastmod='.length).trim();
      if (!RegExp(r'^\d{4}-\d{2}-\d{2}$').hasMatch(v)) {
        _usage('--lastmod must be YYYY-MM-DD, got "$v"');
      }
      lastmod = v;
    } else {
      _usage('unknown option "$a"');
    }
  }

  final content = contentPath == null
      ? const <String, List<ContentSection>>{}
      : decodePageContent(File(contentPath).readAsStringSync());
  final template = File('${dir.path}/index.html').readAsStringSync();
  final pages = await buildStaticPages(content: content);
  for (final page in pages) {
    final file = File('${dir.path}/${page.fileName}');
    file.parent.createSync(recursive: true);
    file.writeAsStringSync(renderPage(template, page, siteUrl: siteUrl));
    stdout.writeln(
      '  ${page.fileName.padRight(44)} ${page.noIndex ? 'noindex' : 'index'}'
      '  ${page.sections.length} sections',
    );
  }

  File(
    '${dir.path}/robots.txt',
  ).writeAsStringSync(renderRobots(siteUrl: siteUrl));
  final sitemap = File('${dir.path}/sitemap.xml');
  if (siteUrl != null) {
    sitemap.writeAsStringSync(renderSitemap(pages, siteUrl, lastmod: lastmod));
    stdout.writeln('  sitemap.xml');
  } else if (sitemap.existsSync()) {
    sitemap.deleteSync();
  }
  stdout.writeln(
    'Generated ${pages.length} pages'
    '${siteUrl == null ? ' (no SITE_URL: no canonical URLs, no sitemap.xml)' : ''}.',
  );
}
