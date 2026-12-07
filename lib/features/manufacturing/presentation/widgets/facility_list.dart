import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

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
/// Keyboard: every area is a tab stop (Enter / Space select it, white focus
/// ring); Up / Down move between areas, Home / End to the first / last.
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

    final list = Column(
      children: [
        for (var i = 0; i < areas.length; i++)
          _row(context, i, tone, text, divider, linked),
      ],
    );
    return onSelect == null ? list : _ListKeys(child: list);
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
      child: _AreaButton(onActivate: () => select(i), child: row),
    );
  }
}

/// Keyboard support for the linked list: Up / Down move between areas,
/// Home / End jump to the first / last (Tab and Shift+Tab also work).
class _ListKeys extends StatelessWidget {
  const _ListKeys({required this.child});

  final Widget child;

  @override
  Widget build(BuildContext context) {
    return FocusTraversalGroup(
      child: Focus(
        canRequestFocus: false,
        skipTraversal: true,
        onKeyEvent: (node, event) {
          if (event is! KeyDownEvent && event is! KeyRepeatEvent) {
            return KeyEventResult.ignored;
          }
          final items = node.traversalDescendants.toList();
          if (items.isEmpty) return KeyEventResult.ignored;
          final key = event.logicalKey;
          final current = items.indexWhere((n) => n.hasPrimaryFocus);
          int? target;
          if (key == LogicalKeyboardKey.arrowDown) {
            target = current < 0 ? 0 : (current + 1).clamp(0, items.length - 1);
          } else if (key == LogicalKeyboardKey.arrowUp) {
            target = current < 0 ? 0 : (current - 1).clamp(0, items.length - 1);
          } else if (key == LogicalKeyboardKey.home) {
            target = 0;
          } else if (key == LogicalKeyboardKey.end) {
            target = items.length - 1;
          }
          if (target == null) return KeyEventResult.ignored;
          items[target].requestFocus();
          return KeyEventResult.handled;
        },
        child: child,
      ),
    );
  }
}

/// One selectable area: a tab stop, activated by click, Enter or Space,
/// with a white focus ring for keyboard users.
class _AreaButton extends StatefulWidget {
  const _AreaButton({required this.onActivate, required this.child});

  final VoidCallback onActivate;
  final Widget child;

  @override
  State<_AreaButton> createState() => _AreaButtonState();
}

class _AreaButtonState extends State<_AreaButton> {
  bool _focusVisible = false;

  @override
  Widget build(BuildContext context) {
    return FocusableActionDetector(
      mouseCursor: SystemMouseCursors.click,
      onShowFocusHighlight: (v) => setState(() => _focusVisible = v),
      actions: {
        ActivateIntent: CallbackAction<ActivateIntent>(
          onInvoke: (_) {
            widget.onActivate();
            return null;
          },
        ),
      },
      child: GestureDetector(
        behavior: HitTestBehavior.opaque,
        onTap: widget.onActivate,
        child: Container(
          foregroundDecoration: BoxDecoration(
            border: Border.all(
              color: _focusVisible ? AppColors.white : Colors.transparent,
              width: 2,
            ),
          ),
          child: widget.child,
        ),
      ),
    );
  }
}
