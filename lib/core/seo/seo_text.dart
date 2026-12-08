/// Pure-Dart SEO text rules shared by the app (PageMeta) and the static page
/// generator (tool/seo), so titles and canonical URLs are always identical.
library;

import 'seo_copy.dart';

/// "About Us | Ranjana Group of Industries". A title that already names the
/// brand (home, and the curated SEO titles) is used as is.
String documentTitle(String title, {required bool isHome}) =>
    isHome || title.contains('Ranjana Group') ? title : '$title | $seoBrand';

/// Absolute URL for [path] on [origin] (no trailing slash on origin).
String absoluteUrl(String origin, String path) =>
    path == '/' ? '$origin/' : '$origin$path';
