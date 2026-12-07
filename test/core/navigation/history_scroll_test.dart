import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ranjana_group/core/navigation/history_scroll.dart';

import '../../helpers/app_harness.dart';
import '../../helpers/responsive_harness.dart';

double _offset(WidgetTester tester) => tester
    .state<ScrollableState>(
      find
          .descendant(
            of: find.byType(CustomScrollView),
            matching: find.byType(Scrollable),
          )
          .first,
    )
    .position
    .pixels;

/// What the engine sends when the user presses the browser's Back /
/// Forward button.
Future<void> _browserHistoryTo(WidgetTester tester, String location) async {
  final message = const JSONMethodCodec().encodeMethodCall(
    MethodCall('pushRouteInformation', {'location': location, 'state': null}),
  );
  await tester.binding.defaultBinaryMessenger.handlePlatformMessage(
    'flutter/navigation',
    message,
    (_) {},
  );
  await tester.pumpAndSettle();
}

void main() {
  setUpAll(HistoryScroll.install);

  testWidgets('browser Back returns to the previous scroll position', (
    tester,
  ) async {
    setViewport(tester, const Size(1280, 900));
    final harness = buildTestApp(location: '/about');
    await tester.pumpWidget(harness.app);
    await tester.pumpAndSettle();

    await tester.drag(find.byType(CustomScrollView), const Offset(0, -1200));
    await tester.pumpAndSettle();
    final left = _offset(tester);
    expect(left, greaterThan(800));

    harness.router.go('/contact');
    await tester.pumpAndSettle();
    expect(_offset(tester), 0, reason: 'a link opens a page at the top');

    await _browserHistoryTo(tester, '/about');
    expect(currentPath(harness.router), '/about');
    expect(_offset(tester), closeTo(left, 1));
  });

  testWidgets('a link to a visited page still starts at the top', (
    tester,
  ) async {
    setViewport(tester, const Size(1280, 900));
    final harness = buildTestApp(location: '/about');
    await tester.pumpWidget(harness.app);
    await tester.pumpAndSettle();
    await tester.drag(find.byType(CustomScrollView), const Offset(0, -1200));
    await tester.pumpAndSettle();

    harness.router.go('/contact');
    await tester.pumpAndSettle();
    harness.router.go('/about');
    await tester.pumpAndSettle();
    expect(_offset(tester), 0);
  });
}
