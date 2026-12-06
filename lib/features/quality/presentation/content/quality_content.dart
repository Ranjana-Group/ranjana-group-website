import 'package:flutter/material.dart';

import '../../../../core/widgets/feature_card.dart';
import '../../../manufacturing/presentation/content/manufacturing_content.dart';

/// Quality & Certifications page copy.
///
/// CONTENT RULES: sections describe what each quality area covers. The
/// specific tests, instruments, standards and procedures used by Ranjana
/// Group are not stated until confirmed. Certifications come only from
/// `verifiedCertifications` (currently empty).
abstract final class QualityContent {
  static const intro =
      'How refined oil product quality is assured, tested and controlled — '
      'from incoming material to dispatch.';

  // ---- Quality assurance ----------------------------------------------------
  static const qaTitle = 'Quality assurance';
  static const qaBody =
      'Our in-house laboratory plays an important role in our manufacturing '
      'process. Through product testing and quality checks, we focus on '
      'maintaining consistency and delivering dependable RRBO, lubricants '
      'and grease for industrial applications.';

  // ---- Laboratory testing ------------------------------------------------------
  static const labTitle = 'Laboratory Testing';
  static const labIntro =
      'Dedicated in-house analytical facilities verifying quality and '
      'compliance at every stage of production.';
  static const labStages = <FeatureItem>[
    (
      icon: Icons.input,
      title: 'Incoming Feedstock Analysis',
      body:
          'Screening and grading used oil shipments for contaminants, '
          'moisture, and viscosity prior to processing.',
    ),
    (
      icon: Icons.sync,
      title: 'In-Process Quality Checks',
      body:
          'Continuous parameter monitoring during distillation and blending '
          'to ensure batch consistency.',
    ),
    (
      icon: Icons.verified_outlined,
      title: 'Finished Product Validation',
      body:
          'Comprehensive testing of RRBO (L, M, H), lubricants, and greases '
          'against strict industry specifications.',
    ),
  ];

  // ---- Quality control ----------------------------------------------------------
  static const qcTitle = 'Quality Control';
  static const qcIntro =
      'Strict stage-gate verification governing every production batch '
      'prior to dispatch.';
  static const qcSteps = <ProcessStep>[
    (
      icon: Icons.colorize_outlined,
      title: 'Sampling',
      body:
          'Representative samples are systematically drawn from every '
          'production batch.',
    ),
    (
      icon: Icons.biotech_outlined,
      title: 'Testing',
      body:
          'Samples undergo laboratory analysis for viscosity, purity, and key '
          'performance parameters.',
    ),
    (
      icon: Icons.rule_outlined,
      title: 'Review',
      body:
          'Test results are audited against target grade specifications and '
          'compliance benchmarks.',
    ),
    (
      icon: Icons.local_shipping_outlined,
      title: 'Release',
      body:
          'Only fully conforming batches receive Certificate of Analysis (COA) '
          'clearance for dispatch.',
    ),
  ];

  // ---- Certifications ------------------------------------------------------------
  static const certTitle = 'Certifications';
  static const certEmpty =
      'Certifications will be listed here only once verified certificate '
      'documents are provided.';
}
