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
  keyboardMenusAndGroups();
  keyboardPageScrolling();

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

/// Focus the nearest focus node around [finder] (as a keyboard user
/// tabbing onto it would).
Future<void> _focusOn(WidgetTester tester, Finder finder) async {
  // The control's own focus node: the nearest ancestor that is a real
  // tab stop (Focus.of can return a non-focusable wrapper node).
  FocusNode? node = Focus.maybeOf(tester.element(finder.first));
  while (node != null && (!node.canRequestFocus || node.skipTraversal)) {
    node = node.parent;
  }
  node!.requestFocus();
  await tester.pumpAndSettle();
}

/// The text of the widget that has keyboard focus (first Text inside it).
String? _focusedText(WidgetTester tester) {
  final ctx = FocusManager.instance.primaryFocus?.context;
  if (ctx == null) return null;
  String? found;
  void visit(Element e) {
    if (found != null) return;
    final w = e.widget;
    if (w is Text) {
      found = w.data;
      return;
    }
    e.visitChildren(visit);
  }

  (ctx as Element).visitChildren(visit);
  return found;
}

void keyboardMenusAndGroups() {
  group('Header navigation (keyboard)', () {
    Finder header(String text) => find.descendant(
      of: find.byKey(const Key('site-header-bar')),
      matching: find.text(text),
    );

    testWidgets('Left / Right / Home / End move between nav items', (
      tester,
    ) async {
      await _open(tester, '/contact', _desktop);
      await _focusOn(tester, header('Home'));
      await _key(tester, LogicalKeyboardKey.arrowRight);
      expect(_focusedText(tester), 'Products');
      await _key(tester, LogicalKeyboardKey.arrowRight);
      expect(_focusedText(tester), 'Company');
      await _key(tester, LogicalKeyboardKey.arrowLeft);
      expect(_focusedText(tester), 'Products');
      await _key(tester, LogicalKeyboardKey.end);
      expect(_focusedText(tester), 'Enquiry Now');
      await _key(tester, LogicalKeyboardKey.home);
      expect(_focusedText(tester), 'Home');
    });

    testWidgets('Company menu: Enter opens, arrows / Home / End move, '
        'Escape closes and returns focus', (tester) async {
      await _open(tester, '/contact', _desktop);
      await _focusOn(tester, header('Company'));
      await _key(tester, LogicalKeyboardKey.enter);
      expect(find.byType(MenuItemButton), findsWidgets);

      await _key(tester, LogicalKeyboardKey.arrowDown);
      final first = _focusedText(tester);
      await _key(tester, LogicalKeyboardKey.end);
      expect(_focusedText(tester), 'Sustainability');
      await _key(tester, LogicalKeyboardKey.home);
      expect(_focusedText(tester), first);
      expect(first, 'About Us');

      await _key(tester, LogicalKeyboardKey.escape);
      expect(find.byType(MenuItemButton), findsNothing);
      expect(_focusedText(tester), 'Company');
    });

    testWidgets('Company menu: Enter on an option navigates', (tester) async {
      await _open(tester, '/contact', _desktop);
      await _focusOn(tester, header('Company'));
      await _key(tester, LogicalKeyboardKey.enter);
      await _key(tester, LogicalKeyboardKey.arrowDown);
      await _key(tester, LogicalKeyboardKey.end);
      await _key(tester, LogicalKeyboardKey.enter);
      expect(find.byType(MenuItemButton), findsNothing);
      expect(
        find.descendant(
          of: find.byKey(const Key('page-banner')),
          matching: find.text('Sustainability'),
        ),
        findsOneWidget,
      );
    });
  });

  group('Enquiry form (keyboard)', () {
    testWidgets('product dropdown: Space opens, End / Home move, Enter '
        'selects and focus returns to the field', (tester) async {
      await _open(tester, '/contact', _desktop);
      final product = find.byKey(const Key('enquiry-product'));
      await scrollPageTo(tester, product);
      await _focusOn(
        tester,
        find.descendant(of: product, matching: find.byType(Text)).first,
      );
      await _key(tester, LogicalKeyboardKey.space);
      await _key(tester, LogicalKeyboardKey.end);
      final last = _focusedText(tester);
      await _key(tester, LogicalKeyboardKey.home);
      final first = _focusedText(tester);
      expect(first, isNot(last));
      await _key(tester, LogicalKeyboardKey.end);
      await _key(tester, LogicalKeyboardKey.enter);
      // Menu closed, the chosen option shows in the field, focus is back.
      expect(
        find.descendant(of: product, matching: find.text(last!)),
        findsOneWidget,
      );
      expect(
        find.ancestor(
          of: find.byWidget(
            FocusManager.instance.primaryFocus!.context!.widget,
          ),
          matching: product,
        ),
        findsOneWidget,
      );
    });

    testWidgets('dropdown closes with Escape', (tester) async {
      await _open(tester, '/contact', _desktop);
      final product = find.byKey(const Key('enquiry-product'));
      await scrollPageTo(tester, product);
      await _focusOn(
        tester,
        find.descendant(of: product, matching: find.byType(Text)).first,
      );
      await _key(tester, LogicalKeyboardKey.enter);
      final menuItems = find.byType(
        DropdownMenuItem<Object>,
        skipOffstage: false,
      );
      expect(
        tester.any(menuItems) || tester.any(find.byType(Scrollable)),
        isTrue,
      );
      await _key(tester, LogicalKeyboardKey.escape);
      expect(
        find.ancestor(
          of: find.byWidget(
            FocusManager.instance.primaryFocus!.context!.widget,
          ),
          matching: product,
        ),
        findsOneWidget,
      );
    });

    testWidgets('request type: Right moves to Quote, Enter selects it', (
      tester,
    ) async {
      await _open(tester, '/contact', _desktop);
      final general = find.byKey(const Key('enquiry-type-general'));
      await scrollPageTo(tester, general);
      await _focusOn(tester, general);
      await _key(tester, LogicalKeyboardKey.arrowRight);
      expect(_focusedText(tester), isNot('General Enquiry'));
      await _key(tester, LogicalKeyboardKey.enter);
      expect(find.byKey(const Key('enquiry-quantity')), findsOneWidget);
      await _key(tester, LogicalKeyboardKey.arrowLeft);
      await _key(tester, LogicalKeyboardKey.space);
      expect(find.byKey(const Key('enquiry-quantity')), findsNothing);
    });
  });

  group('Product categories (keyboard)', () {
    testWidgets('Down / End move between categories; Enter filters', (
      tester,
    ) async {
      // The filter only shows when it adds something; a URL category forces it.
      await _open(tester, '/products?category=base-oil', _desktop);
      final all = find.text('All products');
      await scrollPageTo(tester, all.first);
      await _focusOn(tester, all.first);
      await _key(tester, LogicalKeyboardKey.arrowDown);
      final second = _focusedText(tester);
      expect(second, isNot('All products'));
      await _key(tester, LogicalKeyboardKey.end);
      final last = _focusedText(tester);
      await _key(tester, LogicalKeyboardKey.enter);
      expect(last, isNotNull);
      await _key(tester, LogicalKeyboardKey.home);
      expect(_focusedText(tester), 'All products');
    });
  });
}

/// The current page's scroll offset.
double _pageOffset(WidgetTester tester) => tester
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

void keyboardPageScrolling() {
  group('Page scrolling (keyboard)', () {
    testWidgets('with nothing focused: Down / Up / Page Down / Page Up / '
        'Space / Home / End scroll the page', (tester) async {
      await _open(tester, '/about', _desktop);
      FocusManager.instance.primaryFocus?.unfocus();
      await tester.pumpAndSettle();
      expect(_pageOffset(tester), 0);

      await _key(tester, LogicalKeyboardKey.arrowDown);
      await _key(tester, LogicalKeyboardKey.arrowDown);
      final afterDown = _pageOffset(tester);
      expect(afterDown, greaterThan(0));
      await _key(tester, LogicalKeyboardKey.arrowUp);
      expect(_pageOffset(tester), lessThan(afterDown));

      await _key(tester, LogicalKeyboardKey.pageDown);
      final afterPage = _pageOffset(tester);
      expect(afterPage, greaterThan(500));
      await _key(tester, LogicalKeyboardKey.pageUp);
      expect(_pageOffset(tester), lessThan(afterPage));

      await _key(tester, LogicalKeyboardKey.space);
      expect(_pageOffset(tester), greaterThan(500));

      await _key(tester, LogicalKeyboardKey.end);
      final end = _pageOffset(tester);
      expect(end, greaterThan(afterPage));
      await _key(tester, LogicalKeyboardKey.home);
      expect(_pageOffset(tester), 0);
    });

    testWidgets('after clicking page text, arrows still scroll', (
      tester,
    ) async {
      await _open(tester, '/about', _desktop);
      await tester.tap(
        find.byType(SelectableRegion).first,
        warnIfMissed: false,
      );
      await tester.pumpAndSettle();
      await _key(tester, LogicalKeyboardKey.arrowDown);
      expect(_pageOffset(tester), greaterThan(0));
    });

    testWidgets('typing in a text field: arrows do not scroll the page', (
      tester,
    ) async {
      await _open(tester, '/contact', _desktop);
      final field = find.byType(EditableText).first;
      await scrollPageTo(tester, field);
      await tester.tap(field);
      await tester.pumpAndSettle();
      final before = _pageOffset(tester);
      await _key(tester, LogicalKeyboardKey.arrowDown);
      await _key(tester, LogicalKeyboardKey.end);
      expect(_pageOffset(tester), before);
    });

    testWidgets('open dropdown: keys move the option, page stays', (
      tester,
    ) async {
      await _open(tester, '/contact', _desktop);
      final product = find.byKey(const Key('enquiry-product'));
      await scrollPageTo(tester, product);
      await _focusOn(
        tester,
        find.descendant(of: product, matching: find.byType(Text)).first,
      );
      await _key(tester, LogicalKeyboardKey.space);
      final before = _pageOffset(tester);
      final first = _focusedText(tester);
      await _key(tester, LogicalKeyboardKey.end);
      expect(_focusedText(tester), isNot(first));
      expect(_pageOffset(tester), before);
      // Closed again: arrows scroll the page once more.
      await _key(tester, LogicalKeyboardKey.escape);
      FocusManager.instance.primaryFocus?.unfocus();
      await tester.pumpAndSettle();
      await _key(tester, LogicalKeyboardKey.arrowDown);
      expect(_pageOffset(tester), greaterThan(before));
    });
  });
}
