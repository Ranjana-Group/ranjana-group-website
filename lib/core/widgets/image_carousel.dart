import 'dart:async';

import 'package:flutter/material.dart';

import '../../app/theme/app_colors.dart';
import '../constants/site_images.dart';
import 'site_image_view.dart';

/// Auto-playing photo carousel: each new photo slides in from the left
/// and pushes the current one out to the right. Dots show the position
/// and jump to a photo. Holds still when the user asks for reduced motion.
class ImageCarousel extends StatefulWidget {
  const ImageCarousel({
    super.key,
    required this.images,
    required this.semanticLabel,
    this.aspectRatio = 4 / 3,
    this.interval = const Duration(seconds: 4),
  });

  final List<SiteImage> images;
  final String semanticLabel;
  final double aspectRatio;
  final Duration interval;

  @override
  State<ImageCarousel> createState() => _ImageCarouselState();
}

class _ImageCarouselState extends State<ImageCarousel> {
  int _index = 0;

  /// Forward moves slide left-to-right; Previous slides the other way.
  bool _forward = true;
  Timer? _timer;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _restart();
  }

  void _restart() {
    _timer?.cancel();
    final reduced = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    if (widget.images.length < 2 || reduced) return;
    _timer = Timer.periodic(
      widget.interval,
      (_) => _go(_index + 1, forward: true),
    );
  }

  void _go(int i, {required bool forward}) {
    if (!mounted) return;
    final n = widget.images.length;
    setState(() {
      _forward = forward;
      _index = (i % n + n) % n;
    });
  }

  /// Manual navigation also restarts the auto-play timer.
  void _step(int delta) {
    _go(_index + delta, forward: delta > 0);
    _restart();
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
                    final from = _forward ? -1.0 : 1.0;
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
            ],
            if (images.length > 1)
              Positioned(
                left: 0,
                right: 0,
                bottom: 12,
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    for (var i = 0; i < images.length; i++)
                      Semantics(
                        button: true,
                        selected: i == _index,
                        label: 'Show photo ${i + 1} of ${images.length}',
                        child: GestureDetector(
                          key: Key('carousel-dot-$i'),
                          onTap: () => _step(i - _index),
                          child: MouseRegion(
                            cursor: SystemMouseCursors.click,
                            child: AnimatedContainer(
                              duration: const Duration(milliseconds: 250),
                              margin: const EdgeInsets.symmetric(horizontal: 4),
                              width: i == _index ? 22 : 8,
                              height: 8,
                              decoration: BoxDecoration(
                                color: i == _index
                                    ? AppColors.accent
                                    : AppColors.white.withValues(alpha: 0.7),
                                borderRadius: BorderRadius.circular(4),
                              ),
                            ),
                          ),
                        ),
                      ),
                  ],
                ),
              ),
          ],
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
          style: IconButton.styleFrom(
            backgroundColor: AppColors.primary.withValues(alpha: 0.7),
            foregroundColor: AppColors.white,
            hoverColor: AppColors.accent,
          ),
        ),
      ),
    );
  }
}
