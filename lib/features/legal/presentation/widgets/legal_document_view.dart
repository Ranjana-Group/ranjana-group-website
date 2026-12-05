import 'package:flutter/material.dart';

import '../../../../app/theme/app_spacing.dart';
import '../../../../core/widgets/page_header.dart';
import '../../../../core/widgets/site_section.dart';
import '../../../shell/presentation/widgets/site_page.dart';
import '../content/legal_content.dart';

/// Renders a [LegalDocument] in a narrow reading column.
class LegalDocumentView extends StatelessWidget {
  const LegalDocumentView({super.key, required this.document});

  final LegalDocument document;

  @override
  Widget build(BuildContext context) {
    final text = Theme.of(context).textTheme;
    final body = text.bodyMedium?.copyWith(height: 1.6);
    return SitePage(
      sections: [
        PageHeader(eyebrow: 'Legal', title: document.title),
        SiteSection(
          reveal: false,
          verticalScale: 0.75,
          semanticLabel: document.title,
          child: Align(
            alignment: Alignment.topLeft,
            child: ConstrainedBox(
              constraints: const BoxConstraints(
                maxWidth: AppSpacing.readingWidth,
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Last updated: ${document.lastUpdated}',
                    key: const Key('legal-last-updated'),
                    style: text.bodySmall,
                  ),
                  const SizedBox(height: AppSpacing.xl),
                  for (var i = 0; i < document.sections.length; i++) ...[
                    Semantics(
                      container: true,
                      header: true,
                      child: Text(
                        '${i + 1}. ${document.sections[i].heading}',
                        style: text.headlineSmall,
                      ),
                    ),
                    const SizedBox(height: AppSpacing.xs),
                    for (final p in document.sections[i].body)
                      Padding(
                        padding: const EdgeInsets.only(bottom: AppSpacing.xs),
                        child: p.startsWith('• ')
                            ? Row(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text('•  ', style: body),
                                  Expanded(
                                    child: Text(p.substring(2), style: body),
                                  ),
                                ],
                              )
                            : Text(p, style: body),
                      ),
                    const SizedBox(height: AppSpacing.lg),
                  ],
                ],
              ),
            ),
          ),
        ),
      ],
    );
  }
}
