import 'package:flutter/material.dart';

import '../../app/theme/app_effects.dart';
import '../../app/theme/app_spacing.dart';
import 'site_section.dart';

/// Standard card surface: the tone's card decoration (0.5 px hairline, soft
/// shadow) with a restrained desktop hover — border and shadow deepen over
/// 200 ms; no movement, so surrounding layout never shifts. Touch devices
/// never fire hover, and reduced motion makes the change instant.
class CardSurface extends StatefulWidget {
  const CardSurface({
    super.key,
    required this.child,
    this.radius = AppSpacing.radiusLg,
    this.clip = false,
  });

  final Widget child;
  final double radius;

  /// Clip the child to the rounded corners (cards with edge-to-edge images).
  final bool clip;

  @override
  State<CardSurface> createState() => _CardSurfaceState();
}

class _CardSurfaceState extends State<CardSurface> {
  bool _hovered = false;

  @override
  Widget build(BuildContext context) {
    final tone = SectionTone.of(context);
    final reduceMotion = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    return MouseRegion(
      onEnter: (_) => setState(() => _hovered = true),
      onExit: (_) => setState(() => _hovered = false),
      child: AnimatedContainer(
        duration: reduceMotion ? Duration.zero : AppEffects.cardHoverDuration,
        curve: Curves.easeOut,
        decoration: tone.cardDecoration(
          radius: widget.radius,
          hovered: _hovered,
        ),
        clipBehavior: widget.clip ? Clip.antiAlias : Clip.none,
        child: widget.child,
      ),
    );
  }
}
