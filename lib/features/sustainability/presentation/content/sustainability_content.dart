import 'package:flutter/material.dart';

import '../../../../core/widgets/feature_card.dart';
import '../../../../core/widgets/key_figures.dart';

/// Sustainability page copy.
///
/// CONTENT RULES: explanations are general statements about used oil
/// re-refining. No Ranjana Group of Industries Private Limited volumes, percentages, emissions data,
/// permits or awards are stated — all figures are null until verified.
abstract final class SustainabilityContent {
  static const intro =
      'Re-refining returns used oil to productive use instead of treating it '
      'as waste.';

  // ---- Introduction ------------------------------------------------------------
  static const introTitle = 'Transforming Used Oil into Sustainable Value';
  static const introBody =
      'Through advanced re-refining technology, we transform used oil into '
      'high-quality Re-Refined Base Oil (RRBO), reducing waste, conserving '
      'resources and creating a more sustainable industrial future.';

  // ---- Pillars -------------------------------------------------------------------
  static const pillarsTitle = 'Our sustainability focus';
  static const pillars = <FeatureItem>[
    (
      icon: Icons.autorenew,
      title: 'Used Oil Re-refining',
      body: 'Processing used oil so it can be used again as a refined product.',
    ),
    (
      icon: Icons.recycling,
      title: 'Resource Recovery',
      body: 'Recovering value from a material that would otherwise be lost.',
    ),
    (
      icon: Icons.delete_outline,
      title: 'Waste Reduction',
      body: 'Reducing the volume of used oil handled as waste.',
    ),
    (
      icon: Icons.eco_outlined,
      title: 'Environmental Responsibility',
      body: 'Handling used oil with care for people and the environment.',
    ),
  ];

  // ---- Impact figures -------------------------------------------------------------
  static const impactTitle = 'Our impact';
  static const impactIntro =
      'Impact figures will be published once verified data is available.';

  /// PLACEHOLDER — BUSINESS DATA REQUIRED: verified figures only.
  static const impactFigures = <KeyFigure>[
    (label: 'Used oil processed', value: null),
    (label: 'Refined product recovered', value: null),
    (label: 'Waste diverted', value: null),
    (label: 'Reporting period', value: null),
  ];

  // ---- Environmental responsibility / compliance ------------------------------
  static const complianceTitle = 'Environmental responsibility';
  static const complianceBody =
      'Environmental authorisations, compliance and policies relevant to used '
      'oil re-refining will be listed here once verified documents are '
      'provided.';
}
