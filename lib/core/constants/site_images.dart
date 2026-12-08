/// A photograph used on the site.
class SiteImage {
  const SiteImage(
    this.asset, {
    required this.alt,
    this.isSample = true,
    this.wideAsset,
    this.ultraWideAsset,
  });

  /// Asset path (bundled) or absolute URL.
  final String asset;

  /// Optional higher-resolution variant (≥1920 px) used when the image is
  /// rendered wider than [wideThreshold] physical pixels (e.g. full-width
  /// hero on large screens). Same photo, same licence.
  final String? wideAsset;

  /// Optional 2560 px variant for very large screens (rendered wider than
  /// [ultraWideThreshold] physical pixels). Same photo, same licence.
  final String? ultraWideAsset;

  /// Physical pixel width above which [wideAsset] is preferred.
  static const double wideThreshold = 1280;

  /// Physical pixel width above which [ultraWideAsset] is preferred.
  static const double ultraWideThreshold = 1920;

  /// Asset to load for a given rendered width (logical px × device ratio).
  String assetFor(double physicalWidth) {
    if (ultraWideAsset != null && physicalWidth > ultraWideThreshold) {
      return ultraWideAsset!;
    }
    return (wideAsset != null && physicalWidth > wideThreshold)
        ? wideAsset!
        : asset;
  }

  /// Alt text describing what the photo ACTUALLY shows (for stock photos,
  /// never describe them as Ranjana Group of Industries Private Limited facilities).
  final String alt;

  /// True for temporary stock photos. The UI tags these "SAMPLE IMAGE" so
  /// they are never mistaken for Ranjana Group of Industries Private Limited facilities or products.
  final bool isSample;

  /// All files backing this image (standard + wide variants).
  List<String> get files => [asset, ?wideAsset, ?ultraWideAsset];
}

/// Single registry of site photography.
///
/// All current entries are TEMPORARY SAMPLE stock photos (Unsplash License,
/// see assets/images/sample/CREDITS.md). To use real photography, add the
/// file under assets/images/ and replace the entry here with
/// `SiteImage('assets/images/<file>', alt: '…', isSample: false)`.
abstract final class SiteImages {
  static const _dir = 'assets/images/sample';

  static const refinery = SiteImage(
    '$_dir/refinery-columns.webp',
    alt: 'Refinery distillation columns against a blue sky',
  );
  static const storageTanks = SiteImage(
    '$_dir/storage-tanks.webp',
    alt: 'Large white industrial storage tanks',
  );

  /// Partner With Us banner: same photo as [storageTanks], shown without
  /// the SAMPLE IMAGE tag (requested Dec 2026).
  static const partnerBanner = SiteImage(
    '$_dir/storage-tanks.webp',
    alt: 'Large white industrial storage tanks',
    isSample: false,
  );
  static const usedOilDrums = SiteImage(
    '$_dir/used-drums.webp',
    wideAsset: '$_dir/used-drums-wide.webp',
    ultraWideAsset: '$_dir/used-drums-xwide.webp',
    alt: 'Stacked used oil drums',
  );
  static const laboratory = SiteImage(
    '$_dir/laboratory.webp',
    alt: 'Laboratory technician holding a test tube sample',
  );
  static const productionLine = SiteImage(
    '$_dir/production-line.webp',
    alt: 'Automated production line machinery in a factory',
  );
  static const sustainability = SiteImage(
    'assets/images/about/sustainability-banner-lab-dec26.webp',
    alt:
        'Ranjana Group of Industries Private Limited oil testing laboratory '
        'with sample bottles and glassware',
    isSample: false,
  );

  // ---- Product category images (sample stock photos) ----------------------
  static const baseOil = SiteImage(
    'assets/images/products/base-oil.webp',
    alt: 'Ranjana base oil samples in two glass beakers',
    isSample: false,
  );
  static const lubricants = SiteImage(
    'assets/images/products/lubricant-oil.webp',
    alt: 'Ranjana lubricant oil sample in a glass beaker',
    isSample: false,
  );
  static const grease = SiteImage(
    'assets/images/products/grease.webp',
    alt: 'Ranjana grease samples in two tubs',
    isSample: false,
  );

  // ---- Who We Are: real Ranjana Group of Industries Private Limited site photos -------------------------
  static const whoWeAre1 = SiteImage(
    'assets/images/about/who-we-are-1-dec26b.webp',
    alt:
        'Ranjana Group of Industries Private Limited plant yard with storage tanks and production sheds',
    isSample: false,
  );
  static const whoWeAre2 = SiteImage(
    'assets/images/about/who-we-are-2-dec26.webp',
    alt:
        'Processing plant with pumps, process piping and a blue storage vessel',
    isSample: false,
  );
  static const whoWeAre3 = SiteImage(
    'assets/images/about/who-we-are-3-dec26.webp',
    alt:
        'Ranjana Group of Industries Private Limited in-house laboratory with test equipment and oil samples',
    isSample: false,
  );
  static const whoWeAre4 = SiteImage(
    'assets/images/about/who-we-are-4-dec26.webp',
    alt:
        'Process piping and heat exchangers on the Ranjana Group of Industries Private Limited plant floor',
    isSample: false,
  );

  /// Oil testing laboratory scene (carousel slide 3).
  static const laboratoryHero = SiteImage(
    'assets/images/hero-laboratory.webp',
    alt:
        'Technicians testing oil samples in a laboratory, with beakers of '
        'base oil and bowls of grease in front',
    isSample: false,
  );

  /// Ranjana Group of Industries Private Limited re-refining plant interior (carousel slide 4), 16:9.
  static const plantHero = SiteImage(
    'assets/images/hero-plant.webp',
    alt:
        'Re-refining process equipment, piping and oil drums inside the '
        'Ranjana Group of Industries Private Limited plant',
    isSample: false,
  );

  // NOTE: images are cached by browsers for 30 days. When replacing an
  // image, save it under a NEW file name so visitors get the new one.
  /// Homepage carousel banners (finished artwork with built-in text). Phones
  /// load the 1280 px version; wider screens the full 2400 px artwork.
  static const carouselBanner1 = SiteImage(
    'assets/images/hero-banner-dec26d-mobile.webp',
    wideAsset: 'assets/images/hero-banner-dec26d.webp',
    alt:
        "India's leading manufacturer of Re-Refined Base Oil (RRBO), "
        'high-performance lubricants and grease: oil samples and grease in '
        'a re-refining plant',
    isSample: false,
  );

  /// Ranjana Group of Industries Private Limited storage tank farm (About page banner).
  static const aboutBanner = SiteImage(
    'assets/images/about/about-banner.webp',
    alt:
        'Storage tanks and oil drums at the Ranjana Group of Industries Private Limited plant',
    isSample: false,
  );

  /// Ranjana Group of Industries Private Limited in-house laboratory (Quality page banner).
  static const qualityBanner = SiteImage(
    'assets/images/about/quality-banner.webp',
    alt:
        'Technicians at work in the Ranjana Group of Industries Private Limited in-house laboratory',
    isSample: false,
  );

  /// Ranjana Group of Industries Private Limited re-refining plant interior (Manufacturing page, Refinery).
  static const refineryPlantInterior = SiteImage(
    'assets/images/about/refinery-overview-dec26.webp',
    alt:
        'Inside the Ranjana Group of Industries Private Limited re-refining plant: distillation columns, '
        'pumps and process piping',
    isSample: false,
  );

  /// Ranjana Group of Industries Private Limited tank farm and plant buildings (Manufacturing page,
  /// Storage).
  static const refineryTankFarm = SiteImage(
    'assets/images/about/storage-facilities-dec26.webp',
    alt:
        'Storage tank farm with tall vertical tanks at the Ranjana Group of Industries Private Limited plant',
    isSample: false,
  );

  /// Ranjana Group of Industries Private Limited re-refining reactors (Sustainability page, Re-Refining).
  static const reRefiningReactors = SiteImage(
    'assets/images/about/re-refining-reactors.webp',
    alt:
        'Re-refining reactors, process tanks and oil drums inside the '
        'Ranjana Group of Industries Private Limited plant',
    isSample: false,
  );

  /// Ranjana Group of Industries Private Limited facility interior (Manufacturing page, infrastructure).
  static const productionInfrastructure = SiteImage(
    'assets/images/about/production-infrastructure.webp',
    alt:
        'Inside the Ranjana Group of Industries Private Limited facility: testing benches and equipment',
    isSample: false,
  );

  /// Laboratory photos for the Production infrastructure carousel
  /// (Manufacturing page).
  static const productionInfrastructureGallery = <SiteImage>[
    SiteImage(
      'assets/images/about/infra-refinery-dec26.webp',
      alt: 'Refinery floor with filter presses, reactors and process piping',
      isSample: false,
    ),
    SiteImage(
      'assets/images/about/infra-storage-dec26b.webp',
      alt: 'Storage tank farm at the Butibori plant',
      isSample: false,
    ),
    SiteImage(
      'assets/images/about/infra-laboratory-dec26b.webp',
      alt: 'Laboratory bench with oil samples and testing glassware',
      isSample: false,
    ),
    SiteImage(
      'assets/images/about/infra-dispatch-dec26b.webp',
      alt: 'Truck at the dispatch bay beside the storage tanks',
      isSample: false,
    ),
  ];

  /// Ranjana Group of Industries Private Limited laboratory (Industries page, product applications).
  static const productApplicationsLab = SiteImage(
    'assets/images/about/product-applications-lab.webp',
    alt:
        'Technicians testing products in the Ranjana Group of Industries Private Limited laboratory',
    isSample: false,
  );

  static const all = [
    refinery,
    storageTanks,
    partnerBanner,
    usedOilDrums,
    laboratory,
    productionLine,
    sustainability,
    baseOil,
    lubricants,
    grease,
  ];

  /// Looks up a registered image by its standard asset path.
  static SiteImage? byAsset(String asset) {
    for (final i in all) {
      if (i.asset == asset) return i;
    }
    return null;
  }
}
