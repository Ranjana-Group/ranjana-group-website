import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../app/router/app_routes.dart';
import '../../../../app/theme/app_buttons.dart';
import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_effects.dart';
import '../../../../app/theme/app_motion.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../core/constants/company_info.dart';
import '../../../../core/responsive/responsive.dart';
import '../../../../core/widgets/hover_zoom.dart';
import '../../../enquiry/presentation/widgets/enquiry_dialog.dart';
import '../../domain/entities/product.dart';
import '../../domain/usecases/catalogue_rules.dart';
import '../providers/product_providers.dart';
import 'product_image.dart';

/// Catalogue card used on the homepage, the Products page and in related
/// products: accent bar, photo with category badge, name, description,
/// "Applications" checklist, "Request an Enquiry" and a details button.
///
/// Consistent dimensions: name, description and applications reserve fixed
/// line counts, so cards in a row match in height. Hover / keyboard focus
/// lifts the card, deepens the shadow and lights the accent bar (instant
/// when reduced motion is requested).
class ProductCard extends ConsumerStatefulWidget {
  const ProductCard({super.key, required this.product});

  final Product product;

  /// Shown on real products whose details are not yet supplied.
  static const pendingTag = 'DETAILS PENDING';
  static const enquiryLabel = 'Request an Enquiry';
  static const applicationsPending = 'To be confirmed';

  /// Text for the applications line.
  static String applicationsText(Product p) =>
      p.applications.isEmpty ? applicationsPending : p.applications.join(', ');

  @override
  ConsumerState<ProductCard> createState() => _ProductCardState();
}

class _ProductCardState extends ConsumerState<ProductCard> {
  bool _hovered = false;
  bool _focused = false;

  bool get _raised => _hovered || _focused;

  @override
  Widget build(BuildContext context) {
    final product = widget.product;
    final text = Theme.of(context).textTheme;
    final titleStyle = text.titleLarge?.copyWith(
      color: AppColors.primary,
      fontWeight: FontWeight.w700,
    );
    final bodyStyle = text.bodyMedium?.copyWith(
      color: AppColors.textSecondary,
      height: 1.5,
    );
    final appStyle = text.bodySmall?.copyWith(
      color: AppColors.textPrimary,
      height: 1.6,
    );
    final category = CatalogueRules.distinctCategoryLabel(
      product,
      ref.watch(categoryNameProvider(product.categorySlug)),
    );
    final detailsPath = AppRoutes.productPath(product.slug);
    final duration = MediaQuery.disableAnimationsOf(context)
        ? Duration.zero
        : AppMotion.base;

    final pad = AppSpacing.cardPadding.resolve(context.breakpoint);
    const radius = BorderRadius.all(Radius.circular(AppSpacing.radiusLg));

    return MouseRegion(
      onEnter: (_) => setState(() => _hovered = true),
      onExit: (_) => setState(() => _hovered = false),
      child: Focus(
        canRequestFocus: false,
        skipTraversal: true,
        onFocusChange: (f) => setState(() => _focused = f),
        child: AnimatedContainer(
          key: const Key('product-card-surface'),
          duration: duration,
          curve: AppMotion.standard,
          transform: Matrix4.translationValues(
            0,
            _raised ? -AppMotion.hoverLift : 0,
            0,
          ),
          decoration: BoxDecoration(
            color: AppColors.white,
            borderRadius: radius,
            border: Border.all(
              color: _raised ? AppColors.inputBorder : AppColors.border,
            ),
            boxShadow: _raised
                ? AppEffects.cardShadowRaised
                : AppEffects.cardShadow,
          ),
          clipBehavior: Clip.antiAlias,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              // Accent bar that lights up on hover / focus.
              AnimatedContainer(
                duration: duration,
                height: 3,
                color: _raised ? AppColors.accent : AppColors.primary,
              ),
              InkWell(
                onTap: () => context.go(detailsPath),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    Stack(
                      children: [
                        // Subtle photo zoom while the card is hovered/focused.
                        HoverZoom(
                          active: _raised,
                          imageOnly: true,
                          child: ProductImage(product: product),
                        ),
                        if (category != null ||
                            product.isDemo ||
                            product.isContentPending)
                          Positioned(
                            left: AppSpacing.sm,
                            top: AppSpacing.sm,
                            right: AppSpacing.sm,
                            child: Wrap(
                              spacing: AppSpacing.xs,
                              runSpacing: AppSpacing.xxs,
                              children: [
                                if (category != null) _Badge(category),
                                if (product.isDemo) const _Tag(kDemoDataLabel),
                                if (product.isContentPending)
                                  const _Tag(ProductCard.pendingTag),
                              ],
                            ),
                          ),
                      ],
                    ),
                    Padding(
                      padding: EdgeInsets.fromLTRB(pad, pad, pad, 0),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          // Name + description share one reserved block, so
                          // cards in a row line up.
                          _Lines(
                            segments: [(titleStyle, 2), (bodyStyle, 3)],
                            gap: AppSpacing.xs,
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Semantics(
                                  container: true,
                                  header: true,
                                  child: Text(
                                    product.name,
                                    style: titleStyle,
                                    maxLines: 2,
                                    overflow: TextOverflow.ellipsis,
                                  ),
                                ),
                                const SizedBox(height: AppSpacing.xs),
                                Text(
                                  product.shortDescription,
                                  style: bodyStyle,
                                  maxLines: 3,
                                  overflow: TextOverflow.ellipsis,
                                ),
                              ],
                            ),
                          ),
                          const SizedBox(height: AppSpacing.md),
                          const Divider(height: 1, color: AppColors.border),
                          const SizedBox(height: AppSpacing.sm),
                          ExcludeSemantics(
                            child: Text(
                              'APPLICATIONS',
                              style: text.labelSmall?.copyWith(
                                color: AppColors.accentText,
                                fontWeight: FontWeight.w700,
                                letterSpacing: 1,
                              ),
                            ),
                          ),
                          const SizedBox(height: AppSpacing.xxs),
                          _Lines(
                            segments: [(appStyle, 3)],
                            child: Semantics(
                              label:
                                  'Applications: '
                                  '${ProductCard.applicationsText(product)}',
                              excludeSemantics: true,
                              child: Column(
                                key: const Key('product-card-applications'),
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  if (product.applications.isEmpty)
                                    Text(
                                      ProductCard.applicationsPending,
                                      style: appStyle,
                                    )
                                  else
                                    for (final a in product.applications.take(
                                      3,
                                    ))
                                      _Application(a, style: appStyle),
                                ],
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
              Padding(
                padding: EdgeInsets.fromLTRB(pad, AppSpacing.md, pad, pad),
                child: Row(
                  children: [
                    Expanded(
                      child: FilledButton(
                        onPressed: () => showEnquiryDialog(
                          context,
                          productSlug: product.slug,
                        ),
                        style: AppButtons.small,
                        child: Text(
                          ProductCard.enquiryLabel,
                          semanticsLabel:
                              'Request an enquiry for ${product.name}',
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                        ),
                      ),
                    ),
                    const SizedBox(width: AppSpacing.xs),
                    IconButton.outlined(
                      key: const Key('product-card-details'),
                      tooltip: 'View ${product.name} details',
                      onPressed: () => context.go(detailsPath),
                      style: IconButton.styleFrom(
                        foregroundColor: AppColors.primary,
                        side: const BorderSide(color: AppColors.border),
                      ),
                      icon: const Icon(Icons.arrow_forward_rounded),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// Category label over the product photo.
class _Badge extends StatelessWidget {
  const _Badge(this.label);

  final String label;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
      decoration: BoxDecoration(
        color: AppColors.primary.withValues(alpha: 0.85),
        borderRadius: const BorderRadius.all(
          Radius.circular(AppSpacing.radiusXs),
        ),
      ),
      child: Text(
        label.toUpperCase(),
        style: Theme.of(context).textTheme.labelSmall?.copyWith(
          color: AppColors.white,
          fontWeight: FontWeight.w700,
          letterSpacing: 0.8,
        ),
      ),
    );
  }
}

/// One application with a check mark.
class _Application extends StatelessWidget {
  const _Application(this.label, {required this.style});

  final String label;
  final TextStyle? style;

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        const Icon(
          Icons.check_circle_rounded,
          size: 14,
          color: AppColors.accent,
        ),
        const SizedBox(width: 6),
        Expanded(
          child: Text(
            label,
            style: style,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
          ),
        ),
      ],
    );
  }
}

class _Tag extends StatelessWidget {
  const _Tag(this.label);

  final String label;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
      decoration: const BoxDecoration(
        color: AppColors.noticeBg,
        borderRadius: BorderRadius.all(Radius.circular(AppSpacing.radiusXs)),
      ),
      child: Text(
        label,
        style: Theme.of(context).textTheme.labelSmall?.copyWith(
          color: AppColors.noticeText,
          letterSpacing: 0.8,
          fontSize: 11,
        ),
      ),
    );
  }
}

/// Reserves the height of [segments] — each `(style, lines)` — plus [gap]
/// between segments (scaled with the user's text size), so cards with
/// shorter text keep the same height as their neighbours.
class _Lines extends StatelessWidget {
  const _Lines({required this.segments, this.gap = 0, required this.child});

  final List<(TextStyle?, int)> segments;
  final double gap;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    // Measure real lines with the same style and text scale, so the
    // reserved space matches the font's actual line metrics.
    final base = DefaultTextStyle.of(context).style;
    var height = gap * (segments.length - 1);
    for (final (style, lines) in segments) {
      final painter = TextPainter(
        text: TextSpan(
          text: List.filled(lines, 'Xg').join('\n'),
          style: base.merge(style),
        ),
        textScaler: MediaQuery.textScalerOf(context),
        textDirection: Directionality.of(context),
        maxLines: lines,
      )..layout();
      height += painter.height;
      painter.dispose();
    }
    return ConstrainedBox(
      constraints: BoxConstraints(minHeight: height),
      child: Align(alignment: Alignment.topLeft, child: child),
    );
  }
}
