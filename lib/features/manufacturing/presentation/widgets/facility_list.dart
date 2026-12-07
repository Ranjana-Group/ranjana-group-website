import 'package:flutter/material.dart';

import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../core/widgets/site_section.dart';
import '../content/manufacturing_content.dart';

/// Facility areas with details; missing details show the placeholder.
/// Adapts to light and dark section tones.
///
/// Linked mode ([activeIndex] and [onSelect] set): the active area is
/// highlighted (white bold text, warm orange tint, white left bar, larger
/// glowing icon), the others are dimmed, and tapping an area selects it.
class FacilityList extends StatelessWidget {
  const FacilityList({
    super.key,
    required this.areas,
    this.activeIndex,
    this.onSelect,
  });

  final List<FacilityArea> areas;

  /// Highlighted area, when the list is linked to a photo carousel.
  final int? activeIndex;

  /// Called with the tapped area's index.
  final ValueChanged<int>? onSelect;

  static const _duration = Duration(milliseconds: 300);

  @override
  Widget build(BuildContext context) {
    final tone = SectionTone.of(context);
    final text = Theme.of(context).textTheme;
    final divider = tone.isDark ? AppColors.primaryLight : AppColors.border;
    final linked = activeIndex != null;

    return Column(
      children: [
        for (var i = 0; i < areas.length; i++)
          _row(context, i, tone, text, divider, linked),
      ],
    );
  }

  Widget _row(
    BuildContext context,
    int i,
    SectionTone tone,
    TextTheme text,
    Color divider,
    bool linked,
  ) {
    final area = areas[i];
    final active = linked && i == activeIndex;
    final dimmed = linked && !active;
    final labelColor = active
        ? AppColors.white
        : dimmed
        ? tone.foreground.withValues(alpha: 0.6)
        : tone.foreground;

    final row = AnimatedContainer(
      key: Key('facility-area-$i'),
      duration: _duration,
      curve: Curves.easeInOut,
      padding: EdgeInsets.symmetric(
        vertical: AppSpacing.md,
        horizontal: linked ? AppSpacing.md : 0,
      ),
      decoration: BoxDecoration(
        color: active
            ? AppColors.accent.withValues(alpha: 0.12)
            : AppColors.accent.withValues(alpha: 0),
        border: Border(
          left: BorderSide(
            color: active ? AppColors.white : Colors.transparent,
            width: linked ? 3 : 0,
          ),
          bottom: BorderSide(color: divider),
        ),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          AnimatedScale(
            duration: _duration,
            curve: Curves.easeInOut,
            scale: active ? 1.15 : 1,
            child: AnimatedContainer(
              duration: _duration,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                boxShadow: [
                  BoxShadow(
                    color: AppColors.accent.withValues(
                      alpha: active ? 0.45 : 0,
                    ),
                    blurRadius: 12,
                  ),
                ],
              ),
              child: Icon(
                area.icon,
                color: dimmed
                    ? tone.accent.withValues(alpha: 0.6)
                    : tone.accent,
                size: 22,
              ),
            ),
          ),
          const SizedBox(width: AppSpacing.md),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                AnimatedDefaultTextStyle(
                  duration: _duration,
                  curve: Curves.easeInOut,
                  style: (text.titleMedium ?? const TextStyle()).copyWith(
                    color: labelColor,
                    fontWeight: active ? FontWeight.w700 : null,
                  ),
                  child: Text(area.label),
                ),
                if (area.detail != null) ...[
                  const SizedBox(height: AppSpacing.xxs),
                  Text(
                    area.detail!,
                    style: text.bodySmall?.copyWith(color: tone.body),
                  ),
                ],
              ],
            ),
          ),
        ],
      ),
    );

    final select = onSelect;
    if (select == null) return row;
    return Semantics(
      button: true,
      selected: active,
      child: MouseRegion(
        cursor: SystemMouseCursors.click,
        child: GestureDetector(
          behavior: HitTestBehavior.opaque,
          onTap: () => select(i),
          child: row,
        ),
      ),
    );
  }
}
