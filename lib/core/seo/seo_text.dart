/// Pure-Dart SEO text rules shared by the app (PageMeta) and the static page
/// generator (tool/seo), so titles and canonical URLs are always identical.
library;

import 'seo_copy.dart';

/// "About Us | Ranjana Group of Industries"; the home page [title] is used
/// as is (it already leads with the brand, see AppRoutes.home.seoTitle).
String documentTitle(String title, {required bool isHome}) =>
    isHome ? title : '$title | $seoBrand';

/// Absolute URL for [path] on [origin] (no trailing slash on origin).
String absoluteUrl(String origin, String path) =>
    path == '/' ? '$origin/' : '$origin$path';
