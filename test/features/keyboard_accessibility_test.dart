import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';

import '../helpers/app_harness.dart';
import '../helpers/responsive_harness.dart';
import '../helpers/scroll_helpers.dart';

/// Keyboard-only checks for components that are not plain Material
/// buttons / fields (those are keyboard accessible by default).

const _desktop = Size(1280, 900);

Future<void> _open(WidgetTester tester, String location, Size size) async {
  setViewport(tester, size);
  await tester.pumpWidget(buildTestApp(location: location).app);
  await tester.pumpAndSettle();
}

/// The Semantics node that marks facility area [i] as selected.
bool _areaSelected(WidgetTester tester, int i) => tester
    .widgetList<Semantics>(
      find.ancestor(
        of: find.byKey(Key('facility-area-$i')),
        matching: find.byType(Semantics),
      ),
    )
    .firstWhere((s) => s.properties.selected != null)
    .properties
    .selected!;

List<bool> _areas(WidgetTester tester) => [
  for (var i = 0; i < 4; i++) _areaSelected(tester, i),
];

Future<void> _key(WidgetTester tester, LogicalKeyboardKey key) async {
  await tester.sendKeyEvent(key);
  await tester.pumpAndSettle();
}

void main() {
  group('Production infrastructure carousel (keyboard)', () {
    Future<void> openSection(WidgetTester tester) async {
      await _open(tester, '/manufacturing', _desktop);
      await scrollPageTo(tester, find.byKey(const Key('infrastructure-list')));
    }

    testWidgets('arrow keys, Home and End move between photos', (tester) async {
      await openSection(tester);
      // Focus the Next button the way a keyboard user would land on it.
      Focus.of(tester.element(find.byIcon(Icons.chevron_right))).requestFocus();
      await tester.pumpAndSettle();

      await _key(tester, LogicalKeyboardKey.arrowRight);
      expect(_areas(tester), [false, true, false, false]);
      await _key(tester, LogicalKeyboardKey.end);
      expect(_areas(tester), [false, false, false, true]);
      await _key(tester, LogicalKeyboardKey.arrowLeft);
      expect(_areas(tester), [false, false, true, false]);
      await _key(tester, LogicalKeyboardKey.home);
      expect(_areas(tester), [true, false, false, false]);
    });

    testWidgets('Enter on the Next button and on a dot changes the photo', (
      tester,
    ) async {
      await openSection(tester);
      Focus.of(tester.element(find.byIcon(Icons.chevron_right))).requestFocus();
      await tester.pumpAndSettle();
      await _key(tester, LogicalKeyboardKey.enter);
      expect(_areas(tester), [false, true, false, false]);

      // Dots are tab stops: activate the last one with Space.
      final dot3 = find.byKey(const Key('carousel-dot-3'));
      Focus.of(
        tester.element(
          find.descendant(of: dot3, matching: find.byType(AnimatedContainer)),
        ),
      ).requestFocus();
      await tester.pumpAndSettle();
      await _key(tester, LogicalKeyboardKey.space);
      expect(_areas(tester), [false, false, false, true]);
    });
  });

  group('Facility list (keyboard)', () {
    testWidgets('Down / Up / End move focus; Enter selects the area', (
      tester,
    ) async {
      await _open(tester, '/manufacturing', _desktop);
      await scrollPageTo(tester, find.byKey(const Key('infrastructure-list')));
      Focus.of(
        tester.element(find.byKey(const Key('facility-area-0'))),
      ).requestFocus();
      await tester.pumpAndSettle();

      await _key(tester, LogicalKeyboardKey.arrowDown);
      await _key(tester, LogicalKeyboardKey.arrowDown);
      await _key(tester, LogicalKeyboardKey.enter);
      expect(_areas(tester), [false, false, true, false]);

      await _key(tester, LogicalKeyboardKey.end);
      await _key(tester, LogicalKeyboardKey.space);
      expect(_areas(tester), [false, false, false, true]);

      await _key(tester, LogicalKeyboardKey.arrowUp);
      await _key(tester, LogicalKeyboardKey.enter);
      expect(_areas(tester), [false, false, true, false]);
    });
  });

  group('Footer contact links (keyboard)', () {
    testWidgets('email and phone links are tab stops', (tester) async {
      await _open(tester, '/', _desktop);
      for (final label in ['Email', 'Phone']) {
        final value = find.byKey(Key('footer-contact-$label'));
        if (value.evaluate().isEmpty) continue;
        final node = Focus.of(tester.element(value));
        expect(node.canRequestFocus, isTrue, reason: label);
        expect(node.skipTraversal, isFalse, reason: label);
      }
    });
  });

  group('Mobile menu (keyboard)', () {
    testWidgets('Escape closes the navigation drawer', (tester) async {
      await _open(tester, '/', const Size(390, 844));
      await tester.tap(find.byTooltip('Open menu'));
      await tester.pumpAndSettle();
      expect(find.byType(Drawer), findsOneWidget);
      await _key(tester, LogicalKeyboardKey.escape);
      expect(find.byType(Drawer), findsNothing);
    });
  });

  group('Text selection', () {
    testWidgets('page text sits in a selection area (selectable, copyable)', (
      tester,
    ) async {
      await _open(tester, '/about', _desktop);
      expect(find.byType(SelectionArea), findsOneWidget);
      // Header navigation stays outside, so its clicks are not selections.
      expect(
        find.ancestor(
          of: find.byKey(const Key('site-header-bar')),
          matching: find.byType(SelectionArea),
        ),
        findsNothing,
      );
    });
  });
}
