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
    _timer = Timer.periodic(widget.interval, (_) => _go(_index + 1));
  }

  void _go(int i) {
    if (!mounted) return;
    setState(() => _index = i % widget.images.length);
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
                    final offset = incoming
                        ? Tween(begin: const Offset(-1, 0), end: Offset.zero)
                        : Tween(begin: const Offset(1, 0), end: Offset.zero);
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
                          onTap: () {
                            _go(i);
                            _restart();
                          },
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
