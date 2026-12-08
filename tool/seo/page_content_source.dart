/// Builds the crawlable text of each page from the app's own content
/// classes (the same constants the Flutter pages display).
///
/// Imports Flutter (the content classes hold icons), so it runs under
/// `flutter test` — see export_page_content_test.dart — not `dart run`.
/// Placeholder values that the pages hide (null figures, unconfirmed
/// sectors, empty timelines) are skipped here too.
library;

import 'package:ranjana_group/app/router/app_routes.dart';
import 'package:ranjana_group/core/widgets/feature_card.dart';
import 'package:ranjana_group/core/widgets/key_figures.dart';
import 'package:ranjana_group/features/about/presentation/content/about_content.dart';
import 'package:ranjana_group/features/home/presentation/content/home_content.dart';
import 'package:ranjana_group/features/industries/presentation/content/industries_content.dart';
import 'package:ranjana_group/features/manufacturing/presentation/content/manufacturing_content.dart';
import 'package:ranjana_group/features/quality/presentation/content/quality_content.dart';
import 'package:ranjana_group/features/sustainability/presentation/content/sustainability_content.dart';

import 'page_content.dart';

/// Removes the `*emphasis*` markers used by the rich-text widgets.
String _plain(String s) => s.replaceAll('*', '');

List<ContentItem> _features(Iterable<FeatureItem> items) => [
  for (final i in items) ContentItem(i.title, i.body),
];

List<ContentItem> _steps(Iterable<ProcessStep> steps) => [
  for (final s in steps) ContentItem(s.title, s.body),
];

/// Only figures that have a verified value.
List<ContentItem> _figures(Iterable<KeyFigure> figures) => [
  for (final f in figures)
    if (f.value != null) ContentItem(f.label, f.value!),
];

ContentSection _section(
  String? heading, {
  List<String> paragraphs = const [],
  List<ContentItem> items = const [],
}) => ContentSection(
  heading: heading,
  paragraphs: [for (final p in paragraphs) _plain(p)],
  items: items,
);

/// Page path → sections, for every page with editorial content.
PageContent buildPageContent() {
  final content = <String, List<ContentSection>>{
    AppRoutes.home.path: [
      _section(HomeContent.introTitle, paragraphs: HomeContent.introParagraphs),
      _section(
        HomeContent.productsTitle,
        paragraphs: [HomeContent.productsIntro],
      ),
      _section(
        HomeContent.processTitle,
        paragraphs: [HomeContent.processIntro],
        items: _steps(HomeContent.processSteps),
      ),
      _section(
        HomeContent.qualityTitle,
        paragraphs: [HomeContent.qualityIntro],
        items: _features(HomeContent.qualityCards),
      ),
    ],
    AppRoutes.about.path: [
      _section(null, paragraphs: [AboutContent.intro]),
      _section(
        AboutContent.aboutTitle,
        paragraphs: AboutContent.aboutParagraphs,
        items: [
          for (final c in AboutContent.capabilities)
            ContentItem(c.title, c.body),
        ],
      ),
      _section('Key facts', items: _figures(AboutContent.keyFacts)),
      _section(
        AboutContent.expertiseTitle,
        paragraphs: [AboutContent.expertiseIntro],
        items: _features(AboutContent.expertise),
      ),
    ],
    AppRoutes.manufacturing.path: [
      _section(
        ManufacturingContent.overviewTitle,
        paragraphs: [ManufacturingContent.overviewBody],
        items: _figures(ManufacturingContent.overviewFigures),
      ),
      _section(
        ManufacturingContent.processTitle,
        paragraphs: [ManufacturingContent.processIntro],
        items: _steps(ManufacturingContent.processSteps),
      ),
      _section(
        ManufacturingContent.machineryTitle,
        paragraphs: [ManufacturingContent.machineryIntro],
        items: _features(ManufacturingContent.machineryGroups),
      ),
      _section(
        ManufacturingContent.storageTitle,
        paragraphs: [ManufacturingContent.storageBody],
        items: _figures(ManufacturingContent.storageFigures),
      ),
    ],
    AppRoutes.quality.path: [
      _section(null, paragraphs: [QualityContent.intro]),
      _section(QualityContent.qaTitle, paragraphs: [QualityContent.qaBody]),
      _section(
        QualityContent.labTitle,
        paragraphs: [QualityContent.labIntro],
        items: _features(QualityContent.labStages),
      ),
      _section(
        QualityContent.qcTitle,
        paragraphs: [QualityContent.qcIntro],
        items: _steps(QualityContent.qcSteps),
      ),
    ],
    AppRoutes.sustainability.path: [
      _section(null, paragraphs: [SustainabilityContent.intro]),
      _section(
        SustainabilityContent.introTitle,
        paragraphs: [SustainabilityContent.introBody],
      ),
      _section(
        SustainabilityContent.pillarsTitle,
        items: _features(SustainabilityContent.pillars),
      ),
      _section(
        SustainabilityContent.complianceTitle,
        paragraphs: [SustainabilityContent.complianceBody],
      ),
    ],
    AppRoutes.industries.path: [
      _section(null, paragraphs: [IndustriesContent.intro]),
      _section(
        IndustriesContent.applicationsTitle,
        paragraphs: [IndustriesContent.applicationsBody],
      ),
      _section(
        IndustriesContent.segmentsTitle,
        items: _features(IndustriesContent.segments),
      ),
    ],
  };
  return {
    for (final e in content.entries)
      e.key: [
        for (final s in e.value)
          if (!s.isEmpty) s,
      ],
  };
}
