import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../core/constants/company_info.dart';
import '../../../../core/responsive/responsive.dart';
import '../../../../core/utils/contact_links.dart';
import '../../../../core/utils/link_launcher.dart';
import '../../../../core/widgets/copy_button.dart';
import '../../../../core/widgets/social_media_links.dart';
import '../../../contact/presentation/widgets/contact_channels.dart'
    show DirectionsButton;
import '../nav_items.dart';
import 'brand_wordmark.dart';
import 'floating_actions_layer.dart';

/// Site-wide footer: brand block, two link columns and contact details on a
/// deep navy band, then a bottom bar with copyright and legal links.
/// Contact details come from [CompanyInfo]; unsupplied values are left out.
class SiteFooter extends StatelessWidget {
  const SiteFooter({super.key});

  @override
  Widget build(BuildContext context) {
    final bp = context.breakpoint;
    final text = Theme.of(context).textTheme;
    const muted = AppColors.onPrimaryMuted;

    final columns = <Widget>[
      const _BrandColumn(),
      const _LinkColumn(title: 'Company', links: SiteNavigation.footerCompany),
      const _LinkColumn(
        title: 'Quick Links',
        links: SiteNavigation.footerExplore,
      ),
      const _ContactColumn(),
    ];

    final Widget grid;
    if (bp >= Breakpoint.laptop) {
      // Brand and contact get more room than the two link lists.
      grid = Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(flex: 4, child: columns[0]),
          const SizedBox(width: AppSpacing.xxl),
          Expanded(flex: 2, child: columns[1]),
          const SizedBox(width: AppSpacing.lg),
          Expanded(flex: 2, child: columns[2]),
          const SizedBox(width: AppSpacing.lg),
          Expanded(flex: 4, child: columns[3]),
        ],
      );
    } else if (bp.isTablet) {
      grid = Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          columns[0],
          const SizedBox(height: AppSpacing.xl),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(child: columns[1]),
              const SizedBox(width: AppSpacing.lg),
              Expanded(child: columns[2]),
              const SizedBox(width: AppSpacing.lg),
              Expanded(flex: 2, child: columns[3]),
            ],
          ),
        ],
      );
    } else {
      grid = Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          columns[0],
          const SizedBox(height: AppSpacing.xl),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(child: columns[1]),
              const SizedBox(width: AppSpacing.md),
              Expanded(child: columns[2]),
            ],
          ),
          const SizedBox(height: AppSpacing.xl),
          columns[3],
        ],
      );
    }

    return Semantics(
      container: true,
      label: 'Footer',
      child: DecoratedBox(
        decoration: BoxDecoration(
          color: AppColors.primaryDark,
          border: Border(
            top: BorderSide(color: AppColors.accent.withValues(alpha: 0.9)),
          ),
        ),
        child: Padding(
          padding: EdgeInsets.only(
            top: AppSpacing.sectionVertical.resolve(bp) * 0.8,
            // Keeps the last footer line clear of the floating WhatsApp
            // button when scrolled to the very end.
            bottom: FloatingActionsScope.reservedBottomOf(context),
          ),
          child: ContentContainer(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                grid,
                SizedBox(height: bp.isMobile ? AppSpacing.xl : AppSpacing.xxl),
                Divider(
                  height: 1,
                  color: AppColors.white.withValues(alpha: 0.1),
                ),
                Padding(
                  padding: const EdgeInsets.symmetric(vertical: AppSpacing.lg),
                  child: Wrap(
                    alignment: WrapAlignment.spaceBetween,
                    crossAxisAlignment: WrapCrossAlignment.center,
                    runSpacing: AppSpacing.sm,
                    spacing: AppSpacing.lg,
                    children: [
                      Text(
                        _copyright(),
                        style: text.bodySmall?.copyWith(color: muted),
                      ),
                      Wrap(
                        spacing: AppSpacing.lg,
                        crossAxisAlignment: WrapCrossAlignment.center,
                        children: [
                          for (final link in SiteNavigation.legal)
                            _FooterLink(
                              label: link.label,
                              path: link.path,
                              small: true,
                            ),
                        ],
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

/// "© 2026 Ranjana Group of Industries Private Limited All rights reserved." —
/// no doubled full stop when the name already ends with one.
String _copyright() {
  const name = CompanyInfo.legalEntityName ?? CompanyInfo.brandName;
  final end = name.endsWith('.') ? '' : '.';
  return '© ${DateTime.now().year} $name$end All rights reserved.';
}

class _BrandColumn extends StatelessWidget {
  const _BrandColumn();

  @override
  Widget build(BuildContext context) {
    final text = Theme.of(context).textTheme;
    return ConstrainedBox(
      constraints: const BoxConstraints(maxWidth: 380),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const BrandWordmark(),
          const SizedBox(height: AppSpacing.md),
          if (CompanyInfo.legalEntityName != null)
            Text(
              CompanyInfo.legalEntityName!,
              style: text.titleSmall?.copyWith(color: AppColors.white),
            ),
          const SizedBox(height: AppSpacing.xs),
          Text(
            'Transforming used oil into Re-Refined Base Oil (RRBO), '
            'lubricants and grease for industrial applications across India.',
            style: text.bodySmall?.copyWith(
              color: AppColors.onPrimaryMuted,
              height: 1.6,
            ),
          ),
          const SizedBox(height: AppSpacing.md),
          // Recognition badge.
          Container(
            padding: const EdgeInsets.symmetric(
              horizontal: AppSpacing.sm,
              vertical: 6,
            ),
            decoration: BoxDecoration(
              color: AppColors.highlight.withValues(alpha: 0.1),
              borderRadius: BorderRadius.circular(999),
              border: Border.all(
                color: AppColors.highlight.withValues(alpha: 0.45),
              ),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                const Icon(
                  Icons.emoji_events_outlined,
                  size: 16,
                  color: AppColors.highlight,
                ),
                const SizedBox(width: 6),
                Flexible(
                  child: Text(
                    'National Award Winner',
                    style: text.labelMedium?.copyWith(
                      color: AppColors.highlight,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
              ],
            ),
          ),
          const SocialMediaLinks(
            title: 'Follow us',
            verifiedOnly: true,
            padding: EdgeInsets.only(top: AppSpacing.lg),
          ),
        ],
      ),
    );
  }
}

/// Column heading: white label with a short orange accent underneath.
class _ColumnTitle extends StatelessWidget {
  const _ColumnTitle(this.title);
  final String title;

  @override
  Widget build(BuildContext context) {
    return Semantics(
      container: true,
      header: true,
      child: Padding(
        padding: const EdgeInsets.only(bottom: AppSpacing.md),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              title,
              style: Theme.of(context).textTheme.titleSmall?.copyWith(
                color: AppColors.white,
                fontWeight: FontWeight.w700,
              ),
            ),
            const SizedBox(height: 8),
            Container(width: 28, height: 2, color: AppColors.accent),
          ],
        ),
      ),
    );
  }
}

class _LinkColumn extends StatelessWidget {
  const _LinkColumn({required this.title, required this.links});

  final String title;
  final List<NavLink> links;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _ColumnTitle(title),
        for (final link in links)
          _FooterLink(label: link.label, path: link.path),
      ],
    );
  }
}

/// Muted link that turns orange (with a small arrow) on hover / focus.
class _FooterLink extends StatefulWidget {
  const _FooterLink({
    required this.label,
    required this.path,
    this.small = false,
  });

  final String label;
  final String path;
  final bool small;

  @override
  State<_FooterLink> createState() => _FooterLinkState();
}

class _FooterLinkState extends State<_FooterLink> {
  bool _active = false;

  @override
  Widget build(BuildContext context) {
    final text = Theme.of(context).textTheme;
    final color = _active ? AppColors.accent : AppColors.onPrimaryMuted;
    return TextButton(
      onPressed: () => context.go(widget.path),
      onHover: (h) => setState(() => _active = h),
      onFocusChange: (f) => setState(() => _active = f),
      style: TextButton.styleFrom(
        overlayColor: Colors.transparent,
        minimumSize: Size(0, widget.small ? 32 : 36),
        tapTargetSize: MaterialTapTargetSize.shrinkWrap,
        padding: EdgeInsets.zero,
        alignment: Alignment.centerLeft,
        foregroundColor: color,
        textStyle: text.bodySmall?.copyWith(
          fontSize: widget.small ? 13 : 14,
          fontWeight: FontWeight.w400,
        ),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          if (!widget.small)
            AnimatedContainer(
              duration: const Duration(milliseconds: 150),
              width: _active ? 14 : 0,
              child: _active
                  ? const Icon(
                      Icons.chevron_right,
                      size: 14,
                      color: AppColors.accent,
                    )
                  : null,
            ),
          // Wraps instead of overflowing in narrow columns / large text.
          Flexible(child: Text(widget.label)),
        ],
      ),
    );
  }
}

class _ContactColumn extends StatelessWidget {
  const _ContactColumn();

  @override
  Widget build(BuildContext context) {
    const email = CompanyInfo.enquiryEmail;
    const phone = CompanyInfo.businessPhone;
    const address = CompanyInfo.registeredAddress;
    const gstin = CompanyInfo.gstin;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const _ColumnTitle('Get in Touch'),
        if (email != null)
          _ContactRow(
            icon: Icons.mail_outline,
            label: 'Email',
            value: email,
            url: ContactLinks.mailto(email).toString(),
            copyText: email,
            copyLabel: 'email',
          ),
        if (phone != null)
          _ContactRow(
            icon: Icons.phone_outlined,
            label: 'Phone',
            value: phone,
            url: ContactLinks.tel(phone).toString(),
            copyText: phone,
            copyLabel: 'phone number',
          ),
        if (address != null)
          _ContactRow(
            icon: Icons.location_on_outlined,
            label: 'Registered Office / Plant Address',
            value: address,
            copyText: CompanyInfo.addressOneLine,
            copyLabel: 'address',
            directionsUrl: CompanyInfo.mapsPlaceUrl,
          ),
        if (gstin != null)
          const _ContactRow(
            icon: Icons.receipt_long_outlined,
            label: 'GSTIN',
            value: gstin,
            copyText: gstin,
            copyLabel: 'GSTIN',
          ),
      ],
    );
  }
}

/// Icon tile + small label + value. Links open externally; values with
/// [copyText] get a copy button; [directionsUrl] adds "Get Directions".
class _ContactRow extends StatefulWidget {
  const _ContactRow({
    required this.icon,
    required this.label,
    required this.value,
    this.url,
    this.copyText,
    this.copyLabel,
    this.directionsUrl,
  });

  final IconData icon;
  final String label;
  final String value;
  final String? url;
  final String? copyText;
  final String? copyLabel;
  final String? directionsUrl;

  @override
  State<_ContactRow> createState() => _ContactRowState();
}

class _ContactRowState extends State<_ContactRow> {
  bool _hovered = false;
  bool _focused = false;

  @override
  Widget build(BuildContext context) {
    final text = Theme.of(context).textTheme;
    final link = widget.url != null;
    final valueText = Text(
      widget.value,
      key: Key('footer-contact-${widget.label}'),
      style: text.bodySmall?.copyWith(
        color: link && (_hovered || _focused)
            ? AppColors.accent
            : AppColors.white,
        fontWeight: link ? FontWeight.w600 : FontWeight.w400,
        height: 1.55,
      ),
    );

    Widget value = valueText;
    if (link) {
      value = Semantics(
        link: true,
        label: '${widget.label}: ${widget.value}',
        excludeSemantics: true,
        // Keyboard: a tab stop, Enter / Space open the link; focus shows
        // the hover colour plus an outline.
        child: FocusableActionDetector(
          mouseCursor: SystemMouseCursors.click,
          onShowHoverHighlight: (v) => setState(() => _hovered = v),
          onShowFocusHighlight: (v) => setState(() => _focused = v),
          actions: {
            ActivateIntent: CallbackAction<ActivateIntent>(
              onInvoke: (_) {
                openExternalUrl(widget.url!);
                return null;
              },
            ),
          },
          child: GestureDetector(
            onTap: () => openExternalUrl(widget.url!),
            child: Container(
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(2),
                border: Border.all(
                  color: _focused ? AppColors.accent : Colors.transparent,
                  width: 2,
                ),
              ),
              child: valueText,
            ),
          ),
        ),
      );
    } else if (widget.copyText != null) {
      value = SelectableText(widget.value, style: valueText.style);
    }
    if (widget.copyText != null) {
      value = Row(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Flexible(child: value),
          const SizedBox(width: 4),
          CopyButton(
            key: Key('footer-copy-${widget.copyLabel}'),
            text: widget.copyText!,
            label: widget.copyLabel ?? widget.label,
            color: AppColors.accent,
            compact: true,
          ),
        ],
      );
    }
    if (widget.directionsUrl != null) {
      value = Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          value,
          const SizedBox(height: 2),
          DirectionsButton(
            url: widget.directionsUrl!,
            compact: true,
            color: AppColors.accent,
          ),
        ],
      );
    }

    return Padding(
      padding: const EdgeInsets.only(bottom: AppSpacing.md),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 34,
            height: 34,
            decoration: BoxDecoration(
              color: AppColors.white.withValues(alpha: 0.06),
              borderRadius: BorderRadius.circular(8),
              border: Border.all(color: AppColors.white.withValues(alpha: 0.1)),
            ),
            child: Icon(widget.icon, size: 17, color: AppColors.accent),
          ),
          const SizedBox(width: AppSpacing.sm),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  widget.label,
                  style: text.labelSmall?.copyWith(
                    color: AppColors.onPrimaryMuted,
                  ),
                ),
                const SizedBox(height: 2),
                value,
              ],
            ),
          ),
        ],
      ),
    );
  }
}
