import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ranjana_group/features/industries/presentation/content/industries_content.dart';
import 'package:ranjana_group/features/industries/presentation/widgets/industry_tile.dart';
import 'package:ranjana_group/features/legal/presentation/content/legal_content.dart';

import '../helpers/app_harness.dart';
import '../helpers/responsive_harness.dart';
import '../helpers/scroll_helpers.dart';

void main() {
  group('Industries page', () {
    testWidgets('sector placeholders, applications and segments', (
      tester,
    ) async {
      setViewport(tester, const Size(1280, 900));
      final t = buildTestApp(location: '/industries');
      await tester.pumpWidget(t.app);
      await tester.pumpAndSettle();

      expect(
        find.byType(IndustryTile),
        findsNWidgets(IndustriesContent.sectors.length),
      );
      expect(find.text('Industry sector 1'), findsOneWidget);

      await scrollPageTo(tester, find.text(IndustriesContent.segmentsTitle));
      for (final s in IndustriesContent.segments) {
        expect(find.text(s.title), findsOneWidget);
      }

      await scrollPageTo(tester, find.text('Browse Products'));
      await tester.tap(find.text('Browse Products'));
      await tester.pumpAndSettle();
      expect(currentPath(t.router), '/products');
    });
  });

  group('Legal pages', () {
    for (final (path, doc) in [
      ('/privacy-policy', LegalContent.privacy),
      ('/terms', LegalContent.terms),
    ]) {
      testWidgets('$path shows the published text with all sections', (
        tester,
      ) async {
        setViewport(tester, const Size(1280, 8000));
        await tester.pumpWidget(buildTestApp(location: path).app);
        await tester.pumpAndSettle();

        expect(find.text('Last updated: December 5, 2026'), findsOneWidget);
        expect(find.textContaining('To be completed:'), findsNothing);
        for (var i = 0; i < doc.sections.length; i++) {
          expect(
            find.bySemanticsLabel('${i + 1}. ${doc.sections[i].heading}'),
            findsOneWidget,
          );
        }
        expect(
          find.textContaining('Ranjana Group of Industries Private Limited'),
          findsWidgets,
        );
      });
    }
  });
}
