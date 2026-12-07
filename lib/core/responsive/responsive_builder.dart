import 'package:flutter/widgets.dart';

import 'breakpoints.dart';
import 'responsive_value.dart';

/// Page-level (viewport) breakpoint helpers.
extension ResponsiveContext on BuildContext {
  /// Breakpoint of the current viewport width.
  Breakpoint get breakpoint =>
      Breakpoint.fromWidth(MediaQuery.sizeOf(this).width);

  /// Resolves a [ResponsiveValue] for the current viewport.
  T responsive<T>(ResponsiveValue<T> value) => value.resolve(breakpoint);
}
