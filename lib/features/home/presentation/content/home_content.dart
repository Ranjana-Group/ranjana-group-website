import 'package:flutter/material.dart';

import '../../../../core/widgets/feature_card.dart';
import '../../../manufacturing/presentation/content/manufacturing_content.dart';

/// All home-page copy in one place for easy review and replacement.
/// (Carousel slides: hero_slides.dart. Clients, achievements and products
/// have their own content files.)
///
/// CONTENT RULES: no unverified facts. Statements below only restate the
/// business description from the project brief (used oil refining; refined
/// oil products manufacturing and selling; India + export markets) or
/// describe page purpose. Everything company-specific that has not been
/// supplied is null / marked as a placeholder.
abstract final class HomeContent {
  // ---- Introduction --------------------------------------------------------
  static const introEyebrow = 'Who We Are';
  static const introTitle =
      'Sustainable re-refining, engineered for industrial reliability';

  /// Paragraphs; text between *asterisks* is shown in bold.
  static const introParagraphs = [
    'Founded in 2020, *Ranjana Group of Industries Private Limited* is an Indian '
        'manufacturer driving circular resource efficiency in the industrial '
        'sector. We convert domestically sourced used oil into *Re-Refined '
        'Base Oil (RRBO)* and blend it in-house into *Lubricants and Grease* '
        'built for heavy-duty performance.',
    'By managing dehydration, filtration, distillation, re-refining, and '
        'final blending within our own facilities, we maintain rigorous '
        'quality assurance at every stage. Supported by *26+ dedicated '
        'specialists* and seasoned leadership, we focus on long-term client '
        'partnerships, consistent specifications, and continuous '
        'manufacturing excellence.',
  ];

  // ---- Products ------------------------------------------------------------
  static const productsEyebrow = 'Products';
  static const productsTitle = 'Our products';
  static const productsIntro =
      'Re-Refined Base Oil (RRBO), lubricants and grease, manufactured '
      'in-house for industrial applications.';

  // ---- Manufacturing & Quality (supplied by Ranjana Group of Industries Private Limited) ---------------
  static const manufacturingQualityEyebrow = 'Manufacturing & Quality';
  static const processTitle = 'From used oil to refined product';
  static const processIntro =
      'We source used oil from across India and process it through our '
      'in-house manufacturing facilities using key processes such as '
      'dehydration, filtration, distillation, re-refining and blending.';
  static const processSteps = <ProcessStep>[
    (
      icon: Icons.local_shipping_outlined,
      title: 'Collection',
      body: 'Sourcing used oil domestically from across India.',
    ),
    (
      icon: Icons.water_drop_outlined,
      title: 'Dehydration',
      body: 'Removing water content for efficient processing.',
    ),
    (
      icon: Icons.local_fire_department_outlined,
      title: 'Distillation',
      body: 'Separating oil components to recover valuable base oil.',
    ),
    (
      icon: Icons.filter_alt_outlined,
      title: 'Filtration',
      body: 'Removing suspended impurities.',
    ),
    (
      icon: Icons.science_outlined,
      title: 'Blending',
      body: 'Formulating RRBO, lubricants and grease.',
    ),
  ];

  static const qualityEyebrow = 'Quality';
  static const qualityTitle = 'Quality Assured at Every Stage';
  static const qualityIntro =
      'Our in-house laboratory plays an important role in our manufacturing '
      'process. Through product testing and quality checks, we focus on '
      'maintaining consistency and delivering dependable RRBO, lubricants '
      'and grease for industrial applications.';
  static const qualityCards = <FeatureItem>[
    (
      icon: Icons.biotech_outlined,
      title: 'In-House Laboratory',
      body: 'Dedicated laboratory facilities for product testing.',
    ),
    (
      icon: Icons.fact_check_outlined,
      title: 'Quality Checks',
      body: 'Monitoring product quality during manufacturing.',
    ),
    (
      icon: Icons.tune,
      title: 'Product Consistency',
      body: 'Focus on consistent product characteristics.',
    ),
    (
      icon: Icons.local_shipping_outlined,
      title: 'Reliable Supply',
      body: 'Supplying industrial products to customers across India.',
    ),
  ];
}
