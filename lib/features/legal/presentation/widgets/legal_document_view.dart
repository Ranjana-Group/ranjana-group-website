import 'package:flutter/material.dart';

import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../core/constants/company_info.dart';
import '../../../../core/responsive/responsive.dart';
import '../../../../core/widgets/page_header.dart';
import '../../../../core/widgets/site_section.dart';
import '../../../shell/presentation/widgets/site_page.dart';
import '../content/legal_content.dart';

/// Renders a [LegalDocument] as a formal document: a card with the
/// effective date and summary, a contents list, numbered sections and a
/// contact box at the end.
class LegalDocumentView extends StatelessWidget {
  const LegalDocumentView({super.key, required this.document});

  final LegalDocument document;

  @override
  Widget build(BuildContext context) {
    final bp = context.breakpoint;
    final pad = bp.isMobile ? AppSpacing.lg : AppSpacing.xxl;
    return SitePage(
      sections: [
        PageHeader(eyebrow: 'Legal', title: document.title, compact: true),
        SiteSection(
          reveal: false,
          tone: SectionTone.grey,
          verticalScale: 0.35,
          semanticLabel: document.title,
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(
                maxWidth: AppSpacing.readingWidth + 160,
              ),
              child: Container(
                key: const Key('legal-document'),
                padding: EdgeInsets.all(pad),
                decoration: BoxDecoration(
                  color: AppColors.white,
                  borderRadius: const BorderRadius.all(
                    Radius.circular(AppSpacing.radiusLg),
                  ),
                  border: Border.all(color: AppColors.border),
                  boxShadow: const [
                    BoxShadow(
                      color: AppColors.shadow,
                      blurRadius: 24,
                      offset: Offset(0, 8),
                    ),
                  ],
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    _Meta(document: document),
                    const SizedBox(height: AppSpacing.lg),
                    _Contents(document: document),
                    const SizedBox(height: AppSpacing.xl),
                    for (var i = 0; i < document.sections.length; i++) ...[
                      if (i > 0)
                        const Padding(
                          padding: EdgeInsets.symmetric(
                            vertical: AppSpacing.lg,
                          ),
                          child: Divider(height: 1, color: AppColors.border),
                        ),
                      _Section(number: i + 1, section: document.sections[i]),
                    ],
                    const SizedBox(height: AppSpacing.xl),
                    const _ContactBox(),
                  ],
                ),
              ),
            ),
          ),
        ),
      ],
    );
  }
}

class _Meta extends StatelessWidget {
  const _Meta({required this.document});

  final LegalDocument document;

  @override
  Widget build(BuildContext context) {
    final text = Theme.of(context).textTheme;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Wrap(
          spacing: AppSpacing.sm,
          runSpacing: AppSpacing.xs,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            Container(
              padding: const EdgeInsets.symmetric(
                horizontal: AppSpacing.sm,
                vertical: AppSpacing.xxs,
              ),
              decoration: const BoxDecoration(
                color: AppColors.surfaceMuted,
                borderRadius: BorderRadius.all(
                  Radius.circular(AppSpacing.radiusSm),
                ),
              ),
              child: Text(
                'Last updated: ${document.lastUpdated}',
                key: const Key('legal-last-updated'),
                style: text.labelMedium?.copyWith(
                  color: AppColors.textSecondary,
                  fontWeight: FontWeight.w600,
                ),
              ),
            ),
            Text(
              CompanyInfo.legalEntityName ?? '',
              style: text.labelMedium?.copyWith(color: AppColors.textMuted),
            ),
          ],
        ),
        const SizedBox(height: AppSpacing.md),
        Text(
          document.intro,
          style: text.bodyLarge?.copyWith(
            color: AppColors.textSecondary,
            height: 1.6,
          ),
        ),
      ],
    );
  }
}

/// "Contents": numbered list of the section headings.
class _Contents extends StatelessWidget {
  const _Contents({required this.document});

  final LegalDocument document;

  @override
  Widget build(BuildContext context) {
    final text = Theme.of(context).textTheme;
    final narrow = context.breakpoint.isMobile;
    final items = [
      for (var i = 0; i < document.sections.length; i++)
        '${i + 1}.  ${document.sections[i].heading}',
    ];
    final half = (items.length / 2).ceil();
    Widget column(List<String> list) => Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        for (final s in list)
          Padding(
            padding: const EdgeInsets.only(bottom: AppSpacing.xxs),
            child: Text(
              s,
              style: text.bodySmall?.copyWith(color: AppColors.textPrimary),
            ),
          ),
      ],
    );
    return Container(
      key: const Key('legal-contents'),
      width: double.infinity,
      padding: const EdgeInsets.all(AppSpacing.md),
      decoration: const BoxDecoration(
        color: AppColors.surfaceMuted,
        borderRadius: BorderRadius.all(Radius.circular(AppSpacing.radiusMd)),
        border: Border(left: BorderSide(color: AppColors.accent, width: 3)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'CONTENTS',
            style: text.labelSmall?.copyWith(
              color: AppColors.accentText,
              fontWeight: FontWeight.w700,
              letterSpacing: 1,
            ),
          ),
          const SizedBox(height: AppSpacing.xs),
          if (narrow)
            column(items)
          else
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(child: column(items.sublist(0, half))),
                const SizedBox(width: AppSpacing.md),
                Expanded(child: column(items.sublist(half))),
              ],
            ),
        ],
      ),
    );
  }
}

class _Section extends StatelessWidget {
  const _Section({required this.number, required this.section});

  final int number;
  final ({String heading, List<String> body}) section;

  @override
  Widget build(BuildContext context) {
    final text = Theme.of(context).textTheme;
    final body = text.bodyMedium?.copyWith(
      color: AppColors.textSecondary,
      height: 1.7,
    );
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Semantics(
          container: true,
          header: true,
          label: '$number. ${section.heading}',
          excludeSemantics: true,
          child: Row(
            children: [
              Container(
                width: 32,
                height: 32,
                alignment: Alignment.center,
                decoration: const BoxDecoration(
                  color: AppColors.primary,
                  shape: BoxShape.circle,
                ),
                child: Text(
                  '$number',
                  style: text.labelLarge?.copyWith(
                    color: AppColors.white,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ),
              const SizedBox(width: AppSpacing.sm),
              Expanded(
                child: Text(
                  section.heading,
                  style: text.titleLarge?.copyWith(
                    color: AppColors.primary,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: AppSpacing.sm),
        for (final p in section.body)
          Padding(
            padding: const EdgeInsets.only(bottom: AppSpacing.xs),
            child: p.startsWith('• ')
                ? Padding(
                    padding: const EdgeInsets.only(left: AppSpacing.xs),
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Padding(
                          padding: EdgeInsets.only(top: 9, right: 10),
                          child: SizedBox(
                            width: 6,
                            height: 6,
                            child: DecoratedBox(
                              decoration: BoxDecoration(
                                color: AppColors.accent,
                                shape: BoxShape.circle,
                              ),
                            ),
                          ),
                        ),
                        Expanded(child: _BulletText(p.substring(2), body)),
                      ],
                    ),
                  )
                : Text(p, style: body),
          ),
      ],
    );
  }
}

/// Bullet text; a leading "Label:" is shown in bold.
class _BulletText extends StatelessWidget {
  const _BulletText(this.text, this.style);

  final String text;
  final TextStyle? style;

  @override
  Widget build(BuildContext context) {
    final colon = text.indexOf(': ');
    if (colon <= 0 || colon > 60) return Text(text, style: style);
    return Text.rich(
      TextSpan(
        children: [
          TextSpan(
            text: text.substring(0, colon + 1),
            style: style?.copyWith(
              color: AppColors.textPrimary,
              fontWeight: FontWeight.w700,
            ),
          ),
          TextSpan(text: text.substring(colon + 1)),
        ],
      ),
      style: style,
    );
  }
}

/// Contact details for questions about the document.
class _ContactBox extends StatelessWidget {
  const _ContactBox();

  @override
  Widget build(BuildContext context) {
    final text = Theme.of(context).textTheme;
    final line = text.bodySmall?.copyWith(
      color: AppColors.onPrimaryMuted,
      height: 1.6,
    );
    return Container(
      key: const Key('legal-contact'),
      width: double.infinity,
      padding: const EdgeInsets.all(AppSpacing.lg),
      decoration: const BoxDecoration(
        color: AppColors.primary,
        borderRadius: BorderRadius.all(Radius.circular(AppSpacing.radiusMd)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'Questions about this document?',
            style: text.titleMedium?.copyWith(
              color: AppColors.white,
              fontWeight: FontWeight.w700,
            ),
          ),
          const SizedBox(height: AppSpacing.xs),
          Text(CompanyInfo.legalEntityName ?? '', style: line),
          if (CompanyInfo.addressOneLine != null)
            Text(CompanyInfo.addressOneLine!, style: line),
          if (CompanyInfo.enquiryEmail != null)
            Text('Email: ${CompanyInfo.enquiryEmail}', style: line),
          if (CompanyInfo.businessPhone != null)
            Text('Phone: ${CompanyInfo.businessPhone}', style: line),
        ],
      ),
    );
  }
}
