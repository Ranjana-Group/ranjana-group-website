import 'package:flutter/material.dart';

import '../../../../app/router/app_routes.dart';
import '../../../../core/constants/site_images.dart';
import '../../../../core/widgets/hero_carousel.dart';

/// Homepage hero: the finished banner image supplied by Ranjana Group of Industries Private Limited
/// (Dec 2026). The text is part of the image, so the slide shows the
/// image only — no headline, paragraph or buttons on top.
abstract final class HeroSlides {
  static const _explore = SlideAction('Explore Products', '/products');
  static const _quote = SlideAction('Request a Quote', '/contact');

  /// Pixel size of the banner artwork (2400 × 1340).
  static const _bannerSize = Size(2400, 1340);

  static const slides = <HeroSlide>[
    HeroSlide(
      headline: "India's Leading Manufacturer of Re-Refined Base Oil (RRBO)",
      body: 'High-Performance Lubricants & Grease',
      image: SiteImages.carouselBanner1,
      imageOnly: true,
      canvasSize: _bannerSize,
      primary: _explore,
      secondary: _quote,
    ),
  ];

  /// Paths used by slide actions (validated by tests against the router).
  static final actionPaths = {AppRoutes.products.path, AppRoutes.contact.path};
}
