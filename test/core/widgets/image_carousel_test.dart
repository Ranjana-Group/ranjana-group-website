import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ranjana_group/core/constants/site_images.dart';
import 'package:ranjana_group/core/widgets/image_carousel.dart';

Widget _host() => const MaterialApp(
  home: Scaffold(
    body: SizedBox(
      width: 600,
      child: ImageCarousel(
        semanticLabel: 'Facility photos',
        images: SiteImages.productionInfrastructureGallery,
        interval: Duration(minutes: 1),
      ),
    ),
  ),
);

String _shown(WidgetTester tester) =>
    (tester.widgetList<Semantics>(find.byType(Semantics)))
        .map((s) => s.properties.label)
        .firstWhere(
          (l) => SiteImages.productionInfrastructureGallery.any(
            (i) => i.alt == l,
          ),
          orElse: () => '',
        )!;

void main() {
  const gallery = SiteImages.productionInfrastructureGallery;

  testWidgets('starts on refinery; next/previous step and wrap', (
    tester,
  ) async {
    await tester.pumpWidget(_host());
    expect(_shown(tester), gallery[0].alt);

    await tester.tap(find.byTooltip('Next photo'));
    await tester.pumpAndSettle();
    expect(_shown(tester), gallery[1].alt);

    await tester.tap(find.byTooltip('Previous photo'));
    await tester.pumpAndSettle();
    await tester.tap(find.byTooltip('Previous photo'));
    await tester.pumpAndSettle();
    expect(_shown(tester), gallery[3].alt);
  });

  testWidgets('auto-advances after one minute, not before', (tester) async {
    await tester.pumpWidget(_host());
    await tester.pump(const Duration(seconds: 59));
    await tester.pumpAndSettle();
    expect(_shown(tester), gallery[0].alt);
    await tester.pump(const Duration(seconds: 1));
    await tester.pumpAndSettle();
    expect(_shown(tester), gallery[1].alt);
  });
}
