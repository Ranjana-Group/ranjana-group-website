import 'package:flutter/material.dart';

import '../../app/theme/app_colors.dart';
import '../../app/theme/app_spacing.dart';
import '../responsive/responsive.dart';
import 'feature_card.dart';

/// Equal-size feature cards with an accent bar, icon tile, numbered label
/// ("STAGE 01", "FOCUS 02" …), bold title and body.
///
/// Laid out in rows of [columns] (by breakpoint); every card in a row has
/// the same height, and an incomplete last row keeps the same card width.
class NumberedFeatureCards extends StatelessWidget {
  const NumberedFeatureCards({
    super.key,
    required this.items,
    this.label = 'STAGE',
    this.columns = const ResponsiveValue(mobile: 1, tablet: 3),
    this.keyPrefix = 'feature-card',
  });

  final List<FeatureItem> items;

  /// Word before the number on each card.
  final String label;
  final ResponsiveValue<int> columns;

  /// Each card gets the key `keyPrefix-number`, e.g. `lab-card-1`.
  final String keyPrefix;

  @override
  Widget build(BuildContext context) {
    final cols = columns.resolve(context.breakpoint).clamp(1, items.length);
    const gap = AppSpacing.md;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        for (var r = 0; r < items.length; r += cols) ...[
          if (r > 0) const SizedBox(height: gap),
          IntrinsicHeight(
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                for (var i = r; i < r + cols; i++) ...[
                  if (i > r) const SizedBox(width: gap),
                  Expanded(
                    child: i < items.length
                        ? _Card(
                            key: Key('$keyPrefix-${i + 1}'),
                            label:
                                '$label ${(i + 1).toString().padLeft(2, '0')}',
                            item: items[i],
                          )
                        : const SizedBox.shrink(),
                  ),
                ],
              ],
            ),
          ),
        ],
      ],
    );
  }
}

class _Card extends StatelessWidget {
  const _Card({super.key, required this.label, required this.item});

  final String label;
  final FeatureItem item;

  @override
  Widget build(BuildContext context) {
    final text = Theme.of(context).textTheme;
    return Container(
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: const BorderRadius.all(
          Radius.circular(AppSpacing.radiusLg),
        ),
        border: Border.all(color: AppColors.border),
        boxShadow: const [
          BoxShadow(
            color: AppColors.shadow,
            blurRadius: 20,
            offset: Offset(0, 8),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(height: 4, color: AppColors.accent),
          Padding(
            padding: EdgeInsets.all(
              AppSpacing.cardPadding.resolve(context.breakpoint),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Container(
                      width: 48,
                      height: 48,
                      decoration: const BoxDecoration(
                        color: AppColors.noticeBg,
                        borderRadius: BorderRadius.all(
                          Radius.circular(AppSpacing.radiusMd),
                        ),
                      ),
                      child: Icon(
                        item.icon,
                        color: AppColors.accentText,
                        size: 26,
                      ),
                    ),
                    const Spacer(),
                    ExcludeSemantics(
                      child: Text(
                        label,
                        style: text.labelSmall?.copyWith(
                          color: AppColors.textMuted,
                          fontWeight: FontWeight.w700,
                          letterSpacing: 1.2,
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: AppSpacing.md),
                Semantics(
                  header: true,
                  child: Text(
                    item.title,
                    style: text.titleLarge?.copyWith(
                      color: AppColors.primary,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ),
                const SizedBox(height: AppSpacing.xs),
                Text(
                  item.body,
                  style: text.bodyMedium?.copyWith(
                    color: AppColors.textSecondary,
                    height: 1.6,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
