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
      'We bridge environmental responsibility with industrial performance by '
      'converting used oil into specification-grade Re-Refined Base Oils '
      '(RRBO)—helping manufacturers lower their carbon footprint without '
      'compromising on quality.';

  // ---- Pillars -------------------------------------------------------------------
  static const pillarsTitle = 'Our sustainability focus';
  static const pillars = <FeatureItem>[
    (
      icon: Icons.autorenew,
      title: 'Used Oil Re-Refining',
      body:
          'Advancing circularity by transforming used oils into '
          'specification-grade base stocks and lubricants.',
    ),
    (
      icon: Icons.recycling,
      title: 'Resource Recovery',
      body:
          'Extending the lifecycle of petroleum resources through high-yield '
          'recovery and purification.',
    ),
    (
      icon: Icons.delete_outline,
      title: 'Waste Reduction',
      body:
          'Turning industrial waste streams into productive, reusable raw '
          'materials.',
    ),
    (
      icon: Icons.eco_outlined,
      title: 'Environmental Responsibility',
      body:
          'Adhering to strict environmental standards across every stage of '
          'collection, refining, and dispatch.',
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
  static const complianceTitle = 'Environmental & Regulatory Compliance';
  static const complianceBody =
      'Our used oil collection, re-refining, and waste management operations '
      'are conducted in strict adherence to Central Pollution Control Board '
      '(CPCB) and Maharashtra Pollution Control Board (MPCB) guidelines, '
      'including Extended Producer Responsibility (EPR) and Hazardous Waste '
      'Management rules. Official authorizations, consent orders, and '
      'compliance documentation are maintained on file and available upon '
      'request for partner and audit verification.';
}
