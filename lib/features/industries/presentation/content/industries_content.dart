import 'package:flutter/material.dart';

import '../../../../core/widgets/feature_card.dart';

/// An industrial sector served. [name] / [description] null = not yet
/// supplied by Ranjana Group of Industries Private Limited (rendered as a placeholder tile).
class IndustrySector {
  const IndustrySector({this.name, this.description});
  final String? name;
  final String? description;
}

/// Industries We Serve page copy.
///
/// CONTENT RULES: Ranjana Group of Industries Private Limited has not yet confirmed which industries it
/// supplies, so sectors are placeholders — sectors are NOT guessed. Customer
/// segments below come only from the brief (domestic B2B
/// buyers; bulk purchase enquiries).
abstract final class IndustriesContent {
  static const intro =
      'Refined oil products for business customers across industrial '
      'sectors across India.';

  // ---- Sectors ------------------------------------------------------------------
  static const sectorsTitle = 'Industrial sectors';
  static const sectorsIntro =
      'The industries supplied by Ranjana Group of Industries Private Limited will be listed here once '
      'confirmed.';

  /// PLACEHOLDER — BUSINESS DATA REQUIRED: real sectors.
  static const sectors = <IndustrySector>[
    IndustrySector(),
    IndustrySector(),
    IndustrySector(),
    IndustrySector(),
    IndustrySector(),
    IndustrySector(),
  ];

  // ---- Applications ---------------------------------------------------------------
  static const applicationsTitle = 'Product applications';
  static const applicationsBody =
      'Each product page lists its applications, grades and technical '
      'specifications, so you can match a product to your use.';

  // ---- Customer segments ------------------------------------------------------------
  static const segmentsTitle = 'Customer segments';
  static const segments = <FeatureItem>[
    (
      icon: Icons.home_work_outlined,
      title: 'Domestic B2B buyers',
      body: 'Businesses across India purchasing refined oil products.',
    ),
    (
      icon: Icons.local_shipping_outlined,
      title: 'Bulk purchasers',
      body: 'Buyers with bulk quantity and packaging requirements.',
    ),
  ];
}
