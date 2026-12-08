// Exports the app's page text for the static page generator.
//
//   flutter test tool/seo/export_page_content_test.dart
//
// Writes build/seo_content.json (or the path in SEO_CONTENT_OUT). Runs under
// `flutter test` because the content classes import Flutter; it lives in
// tool/ so the normal `flutter test` run does not write files.
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';

import 'page_content.dart';
import 'page_content_source.dart';

void main() {
  test('export crawlable page content', () {
    final out = File(
      Platform.environment['SEO_CONTENT_OUT'] ?? 'build/seo_content.json',
    );
    out.parent.createSync(recursive: true);
    out.writeAsStringSync(encodePageContent(buildPageContent()));
    expect(out.existsSync(), isTrue);
  });
}
