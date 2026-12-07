import 'package:flutter/widgets.dart';

/// Browser-like scroll restoration for Back / Forward.
///
/// Each page owns its scroll position, which is discarded when the user
/// navigates away, so Back used to reopen the previous page at the top.
/// (The browser cannot restore it itself: Flutter draws the site on a
/// canvas.) This remembers the last offset of every URL and restores it,
/// but only when the navigation came from the browser history — a normal
/// link click still starts at the top.
///
/// How a history navigation is recognised: the browser reports Back /
/// Forward to the app as a pushed route; the app's own navigation
/// (`context.go`) does not go through that path. [install] registers this
/// observer before the router's, so it sees the report first and passes it
/// on unchanged.
class HistoryScroll with WidgetsBindingObserver {
  HistoryScroll._();

  static final HistoryScroll _instance = HistoryScroll._();
  static bool _installed = false;

  /// Last scroll offset of each visited URL (this session only).
  static final Map<String, double> _offsets = {};

  /// Set by a browser Back / Forward until the next page claims it.
  static bool _pendingFromHistory = false;

  /// Call once before `runApp`.
  static void install() {
    if (_installed) return;
    _installed = true;
    WidgetsFlutterBinding.ensureInitialized().addObserver(_instance);
  }

  @override
  Future<bool> didPushRouteInformation(RouteInformation routeInformation) {
    _pendingFromHistory = true;
    // Not handled here: the router still performs the navigation.
    return Future.value(false);
  }

  /// Records [offset] as the scroll position of [location].
  static void save(String location, double offset) =>
      _offsets[location] = offset;

  /// The offset to restore for a page that is opening at [location], or
  /// null to start at the top. Claims a pending history navigation.
  static double? takeRestoreOffset(String location) {
    final fromHistory = _pendingFromHistory;
    _pendingFromHistory = false;
    return fromHistory ? _offsets[location] : null;
  }
}
