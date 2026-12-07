import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../../app/theme/app_colors.dart';
import '../constants/site_images.dart';
import 'site_image_view.dart';

/// Auto-playing photo carousel: each new photo slides in from the right
/// and pushes the current one out to the left. Dots show the position
/// and jump to a photo; swiping also changes photo. Holds still when the
/// user asks for reduced motion.
///
/// Keyboard: the previous / next buttons and every dot are tab stops with a
/// visible focus ring; while focus is on any of them, Left / Right step
/// through the photos and Home / End jump to the first / last. Auto-play
/// pauses while the carousel is hovered or has keyboard focus.
///
/// Pass [index] to select a photo from outside (for example a linked list)
/// and [onIndexChanged] to hear about every change, however it happened.
class ImageCarousel extends StatefulWidget {
  const ImageCarousel({
    super.key,
    required this.images,
    required this.semanticLabel,
    this.aspectRatio = 4 / 3,
    this.interval = const Duration(seconds: 4),
    this.index,
    this.onIndexChanged,
  });

  final List<SiteImage> images;
  final String semanticLabel;
  final double aspectRatio;
  final Duration interval;

  /// Photo to show, when controlled from outside.
  final int? index;

  /// Called with the new photo index after every change.
  final ValueChanged<int>? onIndexChanged;

  @override
  State<ImageCarousel> createState() => _ImageCarouselState();
}

class _ImageCarouselState extends State<ImageCarousel> {
  int _index = 0;

  /// Forward moves slide right-to-left; Previous slides the other way.
  bool _forward = true;
  Timer? _timer;

  /// Auto-play pauses while the pointer is over the carousel or keyboard
  /// focus is inside it, so a photo never changes under the user.
  bool _hovered = false;
  bool _focused = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _restart();
  }

  @override
  void initState() {
    super.initState();
    _index = widget.index ?? 0;
  }

  @override
  void didUpdateWidget(ImageCarousel old) {
    super.didUpdateWidget(old);
    final target = widget.index;
    // Selected from outside: jump there, sliding the matching way.
    if (target != null && target != _index) {
      _forward = target > _index;
      _index = target;
      _restart();
    }
  }

  void _restart() {
    _timer?.cancel();
    final reduced = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    final paused = _hovered || _focused;
    if (widget.images.length < 2 || reduced || paused) return;
    _timer = Timer.periodic(
      widget.interval,
      (_) => _go(_index + 1, forward: true),
    );
  }

  void _setPaused({bool? hovered, bool? focused}) {
    _hovered = hovered ?? _hovered;
    _focused = focused ?? _focused;
    _restart();
  }

  void _go(int i, {required bool forward}) {
    if (!mounted) return;
    final n = widget.images.length;
    final next = (i % n + n) % n;
    if (next == _index) return;
    setState(() {
      _forward = forward;
      _index = next;
    });
    widget.onIndexChanged?.call(next);
  }

  /// Manual navigation also restarts the auto-play timer.
  void _step(int delta) {
    _go(_index + delta, forward: delta > 0);
    _restart();
  }

  /// Arrow / Home / End keys from any focused control in the carousel.
  KeyEventResult _onKey(FocusNode node, KeyEvent event) {
    if (event is! KeyDownEvent && event is! KeyRepeatEvent) {
      return KeyEventResult.ignored;
    }
    final key = event.logicalKey;
    final last = widget.images.length - 1;
    if (key == LogicalKeyboardKey.arrowRight) {
      _step(1);
    } else if (key == LogicalKeyboardKey.arrowLeft) {
      _step(-1);
    } else if (key == LogicalKeyboardKey.home) {
      _step(-_index);
    } else if (key == LogicalKeyboardKey.end) {
      _step(last - _index);
    } else {
      return KeyEventResult.ignored;
    }
    return KeyEventResult.handled;
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final images = widget.images;
    return Semantics(
      label: widget.semanticLabel,
      container: true,
      child: Focus(
        // Not a tab stop itself: it hears the keys of its buttons and dots.
        canRequestFocus: false,
        skipTraversal: true,
        onKeyEvent: _onKey,
        onFocusChange: (f) => _setPaused(focused: f),
        child: MouseRegion(
          onEnter: (_) => _setPaused(hovered: true),
          onExit: (_) => _setPaused(hovered: false),
          child: GestureDetector(
            // Swipe left for the next photo, right for the previous one.
            onHorizontalDragEnd: (d) {
              final v = d.primaryVelocity ?? 0;
              if (v < -200) _step(1);
              if (v > 200) _step(-1);
            },
            child: AspectRatio(
              aspectRatio: widget.aspectRatio,
              child: Stack(
                children: [
                  Positioned.fill(
                    child: ClipRect(
                      child: AnimatedSwitcher(
                        duration: const Duration(milliseconds: 700),
                        switchInCurve: Curves.easeInOut,
                        switchOutCurve: Curves.easeInOut,
                        layoutBuilder: (current, previous) => Stack(
                          fit: StackFit.expand,
                          children: [...previous, ?current],
                        ),
                        transitionBuilder: (child, animation) {
                          final incoming = child.key == ValueKey(_index);
                          final from = _forward ? 1.0 : -1.0;
                          final offset = Tween(
                            begin: Offset(incoming ? from : -from, 0),
                            end: Offset.zero,
                          );
                          return SlideTransition(
                            position: offset.animate(animation),
                            child: child,
                          );
                        },
                        child: SiteImageView(
                          key: ValueKey(_index),
                          semanticLabel: images[_index].alt,
                          image: images[_index],
                          aspectRatio: widget.aspectRatio,
                        ),
                      ),
                    ),
                  ),
                  if (images.length > 1) ...[
                    _Arrow(
                      key: const Key('carousel-previous'),
                      alignment: Alignment.centerLeft,
                      icon: Icons.chevron_left,
                      tooltip: 'Previous photo',
                      onPressed: () => _step(-1),
                    ),
                    _Arrow(
                      key: const Key('carousel-next'),
                      alignment: Alignment.centerRight,
                      icon: Icons.chevron_right,
                      tooltip: 'Next photo',
                      onPressed: () => _step(1),
                    ),
                    Positioned(
                      left: 0,
                      right: 0,
                      bottom: 8,
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          for (var i = 0; i < images.length; i++)
                            Semantics(
                              button: true,
                              selected: i == _index,
                              label: 'Show photo ${i + 1} of ${images.length}',
                              child: _Dot(
                                key: Key('carousel-dot-$i'),
                                onActivate: () => _step(i - _index),
                                child: AnimatedContainer(
                                  duration: const Duration(milliseconds: 250),
                                  width: i == _index ? 22 : 8,
                                  height: 8,
                                  decoration: BoxDecoration(
                                    color: i == _index
                                        ? AppColors.accent
                                        : AppColors.white.withValues(
                                            alpha: 0.7,
                                          ),
                                    borderRadius: BorderRadius.circular(4),
                                  ),
                                ),
                              ),
                            ),
                        ],
                      ),
                    ),
                  ],
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _Arrow extends StatelessWidget {
  const _Arrow({
    super.key,
    required this.alignment,
    required this.icon,
    required this.tooltip,
    required this.onPressed,
  });

  final Alignment alignment;
  final IconData icon;
  final String tooltip;
  final VoidCallback onPressed;

  @override
  Widget build(BuildContext context) {
    return Align(
      alignment: alignment,
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 10),
        child: IconButton.filled(
          tooltip: tooltip,
          onPressed: onPressed,
          icon: Icon(icon),
          style:
              IconButton.styleFrom(
                backgroundColor: AppColors.primary.withValues(alpha: 0.7),
                foregroundColor: AppColors.white,
                hoverColor: AppColors.accent,
                focusColor: AppColors.accent,
              ).copyWith(
                // White ring on keyboard focus, visible on any photo.
                side: WidgetStateProperty.resolveWith(
                  (s) => s.contains(WidgetState.focused)
                      ? const BorderSide(color: AppColors.white, width: 2)
                      : BorderSide.none,
                ),
              ),
        ),
      ),
    );
  }
}

/// Pagination dot: a keyboard tab stop (Enter / Space show its photo) with
/// a white focus ring that stays visible on any photo.
class _Dot extends StatefulWidget {
  const _Dot({super.key, required this.onActivate, required this.child});

  final VoidCallback onActivate;
  final Widget child;

  @override
  State<_Dot> createState() => _DotState();
}

class _DotState extends State<_Dot> {
  bool _focusVisible = false;

  @override
  Widget build(BuildContext context) {
    return FocusableActionDetector(
      mouseCursor: SystemMouseCursors.click,
      onShowFocusHighlight: (v) => setState(() => _focusVisible = v),
      actions: {
        ActivateIntent: CallbackAction<ActivateIntent>(
          onInvoke: (_) {
            widget.onActivate();
            return null;
          },
        ),
      },
      child: GestureDetector(
        onTap: widget.onActivate,
        child: Container(
          // Bigger hit area and room for the focus ring around the dot.
          margin: const EdgeInsets.symmetric(horizontal: 1),
          padding: const EdgeInsets.all(5),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(9),
            border: Border.all(
              color: _focusVisible ? AppColors.white : Colors.transparent,
              width: 2,
            ),
          ),
          child: widget.child,
        ),
      ),
    );
  }
}
