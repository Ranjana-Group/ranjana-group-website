import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../navigation/history_scroll.dart';
import 'menu_home_end_keys.dart';

/// Browser-style keyboard scrolling for the site's pages.
///
/// Root cause it fixes: Flutter's built-in scroll shortcut looks for a
/// scroll view *above the focused widget*. On a fresh page (focus on the
/// route) or after clicking page text (focus on the shell's selection area,
/// which wraps the page route) there is none, so it consumed the key and
/// scrolled nothing — Up / Down did nothing.
///
/// Here the keys scroll the visible page directly:
///
/// * Up / Down: a line; Page Up / Page Down: about one screen;
/// * Space / Shift+Space: one screen down / up (unless a button has focus:
///   Space then presses it);
/// * Home / End: top / bottom of the page.
///
/// Widgets that need these keys get them first because they sit deeper in
/// the tree (carousels, arrow-key groups, open menus and dropdowns). The
/// action is also disabled — so the key falls through to its normal meaning
/// — while focus is in a text field, an open menu option, a dialog, sheet
/// or popup, or the mobile drawer.
class PageKeyboardScroll extends StatelessWidget {
  const PageKeyboardScroll({super.key, required this.child});

  final Widget child;

  /// Scroll controllers of the mounted pages, newest last (during a route
  /// transition two pages can be mounted; the newest is the visible one).
  static final List<ScrollController> _pages = [];

  static void register(ScrollController c) => _pages.add(c);
  static void unregister(ScrollController c) => _pages.remove(c);

  /// Distance of one Up / Down press.
  static const double lineStep = 64;

  static const _shortcuts = <ShortcutActivator, Intent>{
    SingleActivator(LogicalKeyboardKey.arrowDown): _PageScrollIntent.lineDown,
    SingleActivator(LogicalKeyboardKey.arrowUp): _PageScrollIntent.lineUp,
    SingleActivator(LogicalKeyboardKey.pageDown): _PageScrollIntent.pageDown,
    SingleActivator(LogicalKeyboardKey.pageUp): _PageScrollIntent.pageUp,
    SingleActivator(LogicalKeyboardKey.space): _PageScrollIntent.spaceDown,
    SingleActivator(LogicalKeyboardKey.space, shift: true):
        _PageScrollIntent.spaceUp,
    SingleActivator(LogicalKeyboardKey.home): _PageScrollIntent.top,
    SingleActivator(LogicalKeyboardKey.end): _PageScrollIntent.bottom,
  };

  @override
  Widget build(BuildContext context) {
    return Shortcuts(
      shortcuts: _shortcuts,
      child: Actions(
        actions: {_PageScrollIntent: _PageScrollAction()},
        child: child,
      ),
    );
  }
}

enum _Kind { lineDown, lineUp, pageDown, pageUp, top, bottom }

class _PageScrollIntent extends Intent {
  const _PageScrollIntent(this.kind, {this.isSpace = false});

  final _Kind kind;
  final bool isSpace;

  static const lineDown = _PageScrollIntent(_Kind.lineDown);
  static const lineUp = _PageScrollIntent(_Kind.lineUp);
  static const pageDown = _PageScrollIntent(_Kind.pageDown);
  static const pageUp = _PageScrollIntent(_Kind.pageUp);
  static const spaceDown = _PageScrollIntent(_Kind.pageDown, isSpace: true);
  static const spaceUp = _PageScrollIntent(_Kind.pageUp, isSpace: true);
  static const top = _PageScrollIntent(_Kind.top);
  static const bottom = _PageScrollIntent(_Kind.bottom);
}

class _PageScrollAction extends Action<_PageScrollIntent> {
  @override
  bool isEnabled(_PageScrollIntent intent) =>
      _position() != null && _appliesToFocus(space: intent.isSpace);

  /// When disabled, the key goes on to the next handler (text editing,
  /// button activation, menu navigation).
  @override
  bool consumesKey(_PageScrollIntent intent) => isEnabled(intent);

  @override
  void invoke(_PageScrollIntent intent) {
    final position = _position();
    if (position == null) return;
    final page = position.viewportDimension * 0.85;
    final target = switch (intent.kind) {
      _Kind.lineDown => position.pixels + PageKeyboardScroll.lineStep,
      _Kind.lineUp => position.pixels - PageKeyboardScroll.lineStep,
      _Kind.pageDown => position.pixels + page,
      _Kind.pageUp => position.pixels - page,
      _Kind.top => position.minScrollExtent,
      _Kind.bottom => position.maxScrollExtent,
    };
    final to = target.clamp(position.minScrollExtent, position.maxScrollExtent);
    final reduceMotion = WidgetsBinding
        .instance
        .platformDispatcher
        .accessibilityFeatures
        .disableAnimations;
    if (reduceMotion) {
      position.jumpTo(to);
    } else {
      position.animateTo(
        to,
        duration: const Duration(milliseconds: 120),
        curve: Curves.easeOut,
      );
    }
  }

  /// The visible page's scroll position, if any.
  static ScrollPosition? _position() {
    for (final c in PageKeyboardScroll._pages.reversed) {
      if (c.positions.length == 1) return c.position;
    }
    return null;
  }

  /// False while focus is somewhere the keys mean something else.
  static bool _appliesToFocus({required bool space}) {
    final ctx = FocusManager.instance.primaryFocus?.context;
    if (ctx == null || !ctx.mounted) return true;
    if (ctx.widget is EditableText || MenuHomeEndKeys.isInMenuOption(ctx)) {
      return false;
    }
    var blocked = false;
    ctx.visitAncestorElements((e) {
      final w = e.widget;
      if (w is EditableText || w is Drawer || w is Dialog) {
        blocked = true;
        return false;
      }
      return true;
    });
    if (blocked) return false;
    // Dialogs, sheets and popup menus are not opaque page routes.
    final route = ModalRoute.of(ctx);
    if (route != null && !route.opaque) return false;
    // Space presses a focused button, checkbox, chip...
    if (space) {
      final activate = Actions.maybeFind<ActivateIntent>(ctx);
      if (activate != null && activate.isEnabled(const ActivateIntent())) {
        return false;
      }
    }
    return true;
  }
}

/// Gives a page's scroll view a controller registered with
/// [PageKeyboardScroll], so the keyboard can scroll it.
class PageScrollController extends StatefulWidget {
  const PageScrollController({super.key, required this.builder});

  final Widget Function(BuildContext context, ScrollController controller)
  builder;

  @override
  State<PageScrollController> createState() => _PageScrollControllerState();
}

class _PageScrollControllerState extends State<PageScrollController> {
  final _controller = ScrollController();

  /// URL of this page (null outside a router, e.g. in widget tests).
  String? _location;

  @override
  void initState() {
    super.initState();
    PageKeyboardScroll.register(_controller);
    _controller.addListener(_remember);
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_location != null) return;
    final location = Router.maybeOf(
      context,
    )?.routeInformationProvider?.value.uri.toString();
    if (location == null) return;
    _location = location;
    // Back / Forward: return to where the user was on this page.
    final restore = HistoryScroll.takeRestoreOffset(location);
    if (restore != null && restore > 0) _restore(restore, attempts: 8);
  }

  void _remember() {
    final location = _location;
    if (location != null && _controller.hasClients) {
      HistoryScroll.save(location, _controller.offset);
    }
  }

  /// Jumps to [offset] once laid out. The page list is built lazily, so
  /// its full height may only be known after a few frames: retry until
  /// the offset is reachable (or give up after [attempts]).
  void _restore(double offset, {required int attempts}) {
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!mounted || !_controller.hasClients) return;
      final position = _controller.position;
      position.jumpTo(offset.clamp(0, position.maxScrollExtent));
      if (position.pixels < offset - 1 && attempts > 1) {
        _restore(offset, attempts: attempts - 1);
      }
    });
  }

  @override
  void dispose() {
    PageKeyboardScroll.unregister(_controller);
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => widget.builder(context, _controller);
}
