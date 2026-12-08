/// Crawlable page text: the sections of copy each page shows, in plain
/// data form, so the static page generator can write it into the page's
/// HTML.
///
/// Pure Dart. The data comes from the app's own content classes (exported
/// by tool/seo/export_page_content_test.dart, which runs under
/// `flutter test` because those classes also hold icons), so crawlers read
/// exactly the text visitors see.
library;

import 'dart:convert';

class ContentItem {
  const ContentItem(this.title, this.body);

  final String title;
  final String body;

  Map<String, Object?> toJson() => {'title': title, 'body': body};

  static ContentItem fromJson(Map<String, Object?> j) =>
      ContentItem(j['title']! as String, j['body']! as String);
}

class ContentSection {
  const ContentSection({
    this.heading,
    this.paragraphs = const [],
    this.items = const [],
  });

  /// Rendered as `<h2>`; null for the page introduction.
  final String? heading;
  final List<String> paragraphs;

  /// Rendered as a list of `<h3>` + text.
  final List<ContentItem> items;

  bool get isEmpty => paragraphs.isEmpty && items.isEmpty;

  Map<String, Object?> toJson() => {
    'heading': heading,
    'paragraphs': paragraphs,
    'items': [for (final i in items) i.toJson()],
  };

  static ContentSection fromJson(Map<String, Object?> j) => ContentSection(
    heading: j['heading'] as String?,
    paragraphs: [for (final p in j['paragraphs']! as List) p as String],
    items: [
      for (final i in j['items']! as List)
        ContentItem.fromJson((i as Map).cast<String, Object?>()),
    ],
  );
}

/// Page path → its sections.
typedef PageContent = Map<String, List<ContentSection>>;

String encodePageContent(PageContent content) =>
    const JsonEncoder.withIndent('  ').convert({
      for (final e in content.entries)
        e.key: [for (final s in e.value) s.toJson()],
    });

PageContent decodePageContent(String json) {
  final raw = (jsonDecode(json) as Map).cast<String, Object?>();
  return {
    for (final e in raw.entries)
      e.key: [
        for (final s in e.value! as List)
          ContentSection.fromJson((s as Map).cast<String, Object?>()),
      ],
  };
}
