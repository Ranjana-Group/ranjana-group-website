import 'package:flutter/widgets.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_web_plugins/url_strategy.dart';

import 'app/app.dart';
import 'core/navigation/history_scroll.dart';
import 'core/state/provider_retry.dart';

void main() {
  // Clean, SEO-friendly URLs: /products/slug (requires SPA rewrites on the
  // host — see hosting config).
  usePathUrlStrategy();
  // Back / Forward return to the previous scroll position.
  HistoryScroll.install();
  runApp(const ProviderScope(retry: noAutomaticRetry, child: RanjanaApp()));
}
