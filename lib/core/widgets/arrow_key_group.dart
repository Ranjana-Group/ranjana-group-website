import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import 'menu_home_end_keys.dart';

/// Roving arrow-key navigation for a group of tab stops (nav links, chips,
/// segmented buttons, selectable lists), as in the WAI-ARIA toolbar / tabs /
/// listbox patterns:
///
/// * Left / Right ([Axis.horizontal]) or Up / Down ([Axis.vertical]) move
///   focus to the previous / next control in the group (stopping at the
///   ends, no wrap);
/// * Home / End move to the first / last control.
///
/// Tab and Shift+Tab still move through every control, so nothing becomes
/// harder to reach. Keys are only taken while focus is inside the group;
/// text fields inside it keep their own arrow / Home / End behaviour.
class ArrowKeyGroup extends StatelessWidget {
  const ArrowKeyGroup({super.key, required this.axis, required this.child});

  final Axis axis;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    return FocusTraversalGroup(
      child: Focus(
        canRequestFocus: false,
        skipTraversal: true,
        onKeyEvent: _onKey,
        child: child,
      ),
    );
  }

  /// Lets a control that handles arrow keys itself (such as a [MenuAnchor]
  /// trigger, which would otherwise move focus spatially) pass a key on to
  /// the enclosing group. Call it from a `Focus.onKeyEvent` inside the
  /// control; returns [KeyEventResult.ignored] if there is no group.
  static KeyEventResult forward(BuildContext context, KeyEvent event) {
    final group = context.findAncestorWidgetOfExactType<ArrowKeyGroup>();
    if (group == null) return KeyEventResult.ignored;
    FocusNode? node = Focus.maybeOf(context);
    while (node != null) {
      final w = node.context?.widget;
      if (w is Focus && w.onKeyEvent == group._onKey) {
        return group._onKey(node, event);
      }
      node = node.parent;
    }
    return KeyEventResult.ignored;
  }

  KeyEventResult _onKey(FocusNode node, KeyEvent event) {
    if (event is! KeyDownEvent && event is! KeyRepeatEvent) {
      return KeyEventResult.ignored;
    }
    final focused = FocusManager.instance.primaryFocus;
    final ctx = focused?.context;
    // Leave text editing keys to text fields, and menu keys to open menus
    // (a menu opened from inside the group, such as "Company").
    if (ctx == null ||
        ctx.widget is EditableText ||
        MenuHomeEndKeys.isInMenuOption(ctx)) {
      return KeyEventResult.ignored;
    }
    final key = event.logicalKey;
    final horizontal = axis == Axis.horizontal;
    final previous = horizontal
        ? LogicalKeyboardKey.arrowLeft
        : LogicalKeyboardKey.arrowUp;
    final next = horizontal
        ? LogicalKeyboardKey.arrowRight
        : LogicalKeyboardKey.arrowDown;
    if (key != previous &&
        key != next &&
        key != LogicalKeyboardKey.home &&
        key != LogicalKeyboardKey.end) {
      return KeyEventResult.ignored;
    }
    final items = node.traversalDescendants.toList();
    if (items.isEmpty) return KeyEventResult.ignored;
    final current = items.indexWhere((n) => n.hasFocus);
    final last = items.length - 1;
    final int target;
    if (key == LogicalKeyboardKey.home) {
      target = 0;
    } else if (key == LogicalKeyboardKey.end) {
      target = last;
    } else if (current < 0) {
      target = 0;
    } else {
      target = (current + (key == next ? 1 : -1)).clamp(0, last);
    }
    items[target].requestFocus();
    return KeyEventResult.handled;
  }
}
