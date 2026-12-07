import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

/// Adds Home / End to every open menu in the app (form dropdowns and the
/// header's "Company" menu): Home focuses the first option, End the last.
///
/// Flutter's menus already handle Up / Down, Enter, Space and Escape (and
/// return focus to the trigger when they close); only Home / End are
/// missing. The keys are taken only while focus is on a menu option, so
/// Home / End keep their normal meaning everywhere else (text fields,
/// page scrolling).
class MenuHomeEndKeys extends StatelessWidget {
  const MenuHomeEndKeys({super.key, required this.child});

  final Widget child;

  @override
  Widget build(BuildContext context) {
    return Focus(
      canRequestFocus: false,
      skipTraversal: true,
      onKeyEvent: _onKey,
      child: child,
    );
  }

  static KeyEventResult _onKey(FocusNode node, KeyEvent event) {
    if (event is! KeyDownEvent) return KeyEventResult.ignored;
    final key = event.logicalKey;
    if (key != LogicalKeyboardKey.home && key != LogicalKeyboardKey.end) {
      return KeyEventResult.ignored;
    }
    final focused = FocusManager.instance.primaryFocus;
    final context = focused?.context;
    if (focused == null || context == null || !isInMenuOption(context)) {
      return KeyEventResult.ignored;
    }
    // The nearest ancestor holding several options is the open menu.
    FocusNode? menu = focused.parent;
    while (menu != null && menu.traversalDescendants.length < 2) {
      menu = menu.parent;
    }
    if (menu == null) return KeyEventResult.ignored;
    final options = menu.traversalDescendants.toList();
    (key == LogicalKeyboardKey.home ? options.first : options.last)
        .requestFocus();
    return KeyEventResult.handled;
  }

  /// Whether [context] is (inside) an option of an open menu.
  static bool isInMenuOption(BuildContext context) {
    if (context.widget is DropdownMenuItem ||
        context.widget is MenuItemButton) {
      return true;
    }
    var found = false;
    // A dropdown option's focus node sits on its InkWell, which wraps the
    // DropdownMenuItem: look a few levels down as well as up.
    void down(Element e, int depth) {
      if (found || depth > 12) return;
      if (e.widget is DropdownMenuItem) {
        found = true;
        return;
      }
      e.visitChildren((c) => down(c, depth + 1));
    }

    (context as Element).visitChildren((c) => down(c, 0));
    if (found) return true;
    context.visitAncestorElements((e) {
      final w = e.widget;
      if (w is DropdownMenuItem || w is MenuItemButton) {
        found = true;
        return false;
      }
      return true;
    });
    return found;
  }
}
