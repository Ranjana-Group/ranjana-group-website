import 'package:flutter/material.dart';

import '../../../../app/router/app_routes.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../core/constants/site_images.dart';
import '../../../../core/responsive/responsive.dart';
import '../../../../core/widgets/cta_band.dart';
import '../../../../core/widgets/feature_card.dart';
import '../../../../core/widgets/page_header.dart';
import '../../../../core/widgets/section_heading.dart';
import '../../../../core/widgets/site_section.dart';
import '../../../shell/presentation/widgets/site_page.dart';

/// Partner With Us: partnership models and an enquiry call to action.
class PartnerPage extends StatelessWidget {
  const PartnerPage({super.key});

  static const _models = [
    (
      icon: Icons.storefront_outlined,
      title: 'Distributors & Dealers',
      body:
          'Expand your regional portfolio with our Re-Refined Base Oils '
          '(RRBO), industrial and automotive lubricants, and greases.',
    ),
    (
      icon: Icons.local_shipping_outlined,
      title: 'Used Oil Suppliers',
      body:
          'Partner with us for compliant, environmentally responsible used '
          'oil collection and certified re-refining.',
    ),
    (
      icon: Icons.factory_outlined,
      title: 'OEM & Bulk Buyers',
      body:
          'Secure consistent, high-volume supply contracts tailored to your '
          'industrial, automotive, and specialty fluid specifications.',
    ),
  ];

  @override
  Widget build(BuildContext context) {
    return SitePage(
      sections: [
        const PageHeader(
          image: SiteImages.partnerBanner,
          eyebrow: 'Partnerships',
          title: 'Partner With Us',
          intro:
              'Build a reliable, sustainable supply chain with Ranjana Group of '
              'Industries Private Limited. We collaborate with partners who '
              'share our commitment to quality, circularity, and industrial '
              'excellence.',
        ),
        SiteSection(
          semanticLabel: 'Partnership models',
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const SectionHeading(
                eyebrow: 'Ways to partner',
                title: 'How we can work together',
              ),
              const SizedBox(height: AppSpacing.xl),
              ResponsiveGrid(
                columns: GridPresets.features,
                children: [
                  for (final m in _models)
                    FeatureCard(icon: m.icon, title: m.title, body: m.body),
                ],
              ),
            ],
          ),
        ),
        CtaBand(
          title: 'Interested in partnering?',
          body:
              'Share your company details, location and area of interest and '
              'our team will get in touch.',
          primaryLabel: 'Contact Us',
          primaryPath: AppRoutes.contactPath(),
          secondaryLabel: 'View Products',
          secondaryPath: AppRoutes.products.path,
        ),
      ],
    );
  }
}
