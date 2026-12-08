import 'package:flutter/material.dart';

import '../../../../app/router/app_routes.dart';
import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_effects.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../core/constants/company_info.dart';
import '../../../../core/constants/site_images.dart';
import '../../../../core/widgets/copy_button.dart';
import '../../../../core/widgets/cta_band.dart';
import '../../../../core/widgets/image_carousel.dart';
import '../../../../core/widgets/key_figures.dart';
import '../../../../core/widgets/numbered_feature_cards.dart';
import '../../../../core/widgets/page_header.dart';
import '../../../../core/widgets/section_heading.dart';
import '../../../../core/widgets/site_image_view.dart';
import '../../../../core/widgets/site_section.dart';
import '../../../../core/widgets/split_layout.dart';
import '../../../shell/presentation/widgets/site_page.dart';
import '../content/manufacturing_content.dart';
import '../widgets/facility_list.dart';
import '../widgets/process_steps_view.dart';

class ManufacturingPage extends StatelessWidget {
  const ManufacturingPage({super.key});

  @override
  Widget build(BuildContext context) {
    return SitePage(
      sections: [
        PageHeader(
          image: SiteImages.plantHero,
          eyebrow: 'Operations',
          title: AppRoutes.manufacturing.title,
          intro:
              'Refinery, processing, equipment, infrastructure and storage '
              'behind Ranjana Group of Industries Private Limited refined oil products.',
        ),
        const SiteSection(
          semanticLabel: 'Refinery overview',
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SplitLayout(
                startFlex: 6,
                endFlex: 5,
                start: SectionHeading(
                  eyebrow: 'Refinery',
                  title: ManufacturingContent.overviewTitle,
                  intro: ManufacturingContent.overviewBody,
                ),
                end: SiteImageView(
                  semanticLabel:
                      'Ranjana Group of Industries Private Limited refinery',
                  image: SiteImages.refineryPlantInterior,
                  icon: Icons.factory_outlined,
                ),
              ),
              SizedBox(height: AppSpacing.xxl),
              KeyFigures(figures: ManufacturingContent.overviewFigures),
              SizedBox(height: AppSpacing.md),
              _PlantAddress(),
            ],
          ),
        ),
        const SiteSection(
          tone: SectionTone.grey,
          semanticLabel: 'Processing capabilities',
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SectionHeading(
                eyebrow: 'Process',
                title: ManufacturingContent.processTitle,
                intro: ManufacturingContent.processIntro,
              ),
              SizedBox(height: AppSpacing.xl),
              ProcessStepsView(steps: ManufacturingContent.processSteps),
            ],
          ),
        ),
        const SiteSection(
          semanticLabel: 'Machinery',
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SectionHeading(
                eyebrow: 'Equipment',
                title: ManufacturingContent.machineryTitle,
                intro: ManufacturingContent.machineryIntro,
              ),
              SizedBox(height: AppSpacing.xl),
              NumberedFeatureCards(
                items: ManufacturingContent.machineryGroups,
                label: 'EQUIPMENT',
                keyPrefix: 'machinery-card',
              ),
            ],
          ),
        ),
        const _InfrastructureSection(),
        const SiteSection(
          semanticLabel: 'Storage facilities',
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SplitLayout(
                startFlex: 6,
                endFlex: 5,
                start: SectionHeading(
                  eyebrow: 'Storage',
                  title: ManufacturingContent.storageTitle,
                  intro: ManufacturingContent.storageBody,
                ),
                end: SiteImageView(
                  semanticLabel:
                      'Ranjana Group of Industries Private Limited storage tanks',
                  image: SiteImages.refineryTankFarm,
                  icon: Icons.warehouse_outlined,
                ),
              ),
              SizedBox(height: AppSpacing.xxl),
              KeyFigures(figures: ManufacturingContent.storageFigures),
            ],
          ),
        ),
        CtaBand(
          title: 'Need reliable refined oil supply?',
          body:
              'Share your product, quantity and delivery requirements and our '
              'team will get back to you.',
          primaryLabel: 'Request a Quote',
          primaryPath: AppRoutes.contactPath(),
          secondaryLabel: 'Quality & Certifications',
          secondaryPath: AppRoutes.quality.path,
        ),
      ],
    );
  }
}

/// Full plant address with a copy button, under the overview figures.
class _PlantAddress extends StatelessWidget {
  const _PlantAddress();

  @override
  Widget build(BuildContext context) {
    final address = CompanyInfo.addressOneLine;
    if (address == null) return const SizedBox.shrink();
    final text = Theme.of(context).textTheme;
    return Container(
      key: const Key('plant-address'),
      padding: const EdgeInsets.symmetric(
        horizontal: AppSpacing.md,
        vertical: AppSpacing.sm,
      ),
      decoration: const BoxDecoration(
        color: AppColors.white,
        borderRadius: BorderRadius.all(Radius.circular(AppSpacing.radiusMd)),
        border: AppEffects.cardBorder,
      ),
      child: Row(
        children: [
          const Icon(Icons.location_on_outlined, color: AppColors.accentText),
          const SizedBox(width: AppSpacing.sm),
          Expanded(
            child: Text.rich(
              TextSpan(
                children: [
                  TextSpan(
                    text: 'Plant address: ',
                    style: text.bodyMedium?.copyWith(
                      color: AppColors.primary,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  TextSpan(text: address),
                ],
              ),
              style: text.bodyMedium?.copyWith(color: AppColors.textSecondary),
            ),
          ),
          CopyButton(text: address, label: 'address', color: AppColors.primary),
        ],
      ),
    );
  }
}

/// Production infrastructure: photo carousel linked both ways to the list
/// of facility areas (slide i <-> area i). Changing the photo in any way
/// highlights its area; tapping an area shows its photo.
class _InfrastructureSection extends StatefulWidget {
  const _InfrastructureSection();

  @override
  State<_InfrastructureSection> createState() => _InfrastructureSectionState();
}

class _InfrastructureSectionState extends State<_InfrastructureSection> {
  int _active = 0;

  void _select(int i) => setState(() => _active = i);

  @override
  Widget build(BuildContext context) {
    return SiteSection(
      tone: SectionTone.navy,
      semanticLabel: 'Production infrastructure',
      child: SplitLayout(
        startFlex: 5,
        endFlex: 6,
        endFirstWhenStacked: true,
        start: ImageCarousel(
          key: const Key('infrastructure-carousel'),
          semanticLabel:
              'Ranjana Group of Industries Private Limited production facilities',
          images: SiteImages.productionInfrastructureGallery,
          interval: const Duration(minutes: 1),
          index: _active,
          onIndexChanged: _select,
        ),
        end: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const SectionHeading(
              eyebrow: 'Infrastructure',
              title: ManufacturingContent.infraTitle,
              intro: ManufacturingContent.infraIntro,
            ),
            const SizedBox(height: AppSpacing.lg),
            FacilityList(
              key: const Key('infrastructure-list'),
              areas: ManufacturingContent.facilityAreas,
              activeIndex: _active,
              onSelect: _select,
            ),
          ],
        ),
      ),
    );
  }
}
