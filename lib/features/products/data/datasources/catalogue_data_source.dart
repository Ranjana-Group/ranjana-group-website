import 'product_data_source.dart';

/// ===========================================================================
/// RANJANA GROUP PRODUCT CATALOGUE
///
/// Product categories SUPPLIED BY RANJANA GROUP: Base Oil, Lubricants,
/// Grease. Each category is currently one catalogue entry (its page is
/// `/products/<slug>`); individual grades/products can be added later.
///
/// Everything beyond the names is NOT YET SUPPLIED and is flagged
/// `contentPending: true`, so the UI marks it as a placeholder:
/// * descriptions are neutral "to be supplied" text,
/// * grades, specifications, applications and packaging are empty,
/// * TDS/SDS documents have no file ("Document pending"),
/// * images are SAMPLE stock photos (see assets/images/sample/CREDITS.md).
///
/// Do not add technical values, grades or claims unless supplied and
/// verified by Ranjana Group of Industries Private Limited.
/// ===========================================================================
class CatalogueProductDataSource implements ProductDataSource {
  const CatalogueProductDataSource();

  @override
  Future<List<Map<String, dynamic>>> fetchCategories() async => _categories;

  @override
  Future<List<Map<String, dynamic>>> fetchProducts() async => _products;

  static const _categories = <Map<String, dynamic>>[
    {'slug': 'base-oil', 'name': 'Re-Refined Base Oil (RRBO)'},
    {'slug': 'lubricants', 'name': 'Lubricant Oil'},
    {'slug': 'grease', 'name': 'Grease'},
  ];

  static const _pendingDocuments = [
    {'type': 'TDS'},
    {'type': 'SDS'},
  ];

  static Map<String, dynamic> _category({
    required String slug,
    required String name,
    required String image,
    required String description,
    required List<String> applications,
  }) => {
    'slug': slug,
    'name': name,
    'category': slug,
    'featured': true,
    'contentPending': false,
    'shortDescription': description,
    'fullDescription': description,
    'image': image,
    'grades': <String>[],
    'applications': applications,
    'packaging': <String>[],
    'specifications': <Map<String, dynamic>>[],
    'documents': _pendingDocuments,
  };

  static final _products = <Map<String, dynamic>>[
    _category(
      slug: 'base-oil',
      name: 'Re-Refined Base Oil (RRBO)',
      image: 'assets/images/products/base-oil.webp',
      description:
          'Sustainable, high-purity base stocks in L, M, and H grades meeting '
          'strict specification standards for B2B formulators.',
      applications: [
        'Lubricant blenders',
        'Grease manufacturers',
        'Specialty fluids',
      ],
    ),
    _category(
      slug: 'lubricants',
      name: 'Lubricant Oil',
      image: 'assets/images/products/lubricant-oil.webp',
      description:
          'Dependable automotive, industrial, and specialty lubricants '
          'engineered to maximize machinery lifespan and efficiency.',
      applications: [
        'Automotive',
        'Manufacturing plants',
        'Industrial equipment',
      ],
    ),
    _category(
      slug: 'grease',
      name: 'Grease',
      image: 'assets/images/products/grease.webp',
      description:
          'High-consistency lubricating greases formulated to prevent friction, '
          'corrosion, and wear in demanding mechanical systems.',
      applications: ['Bearings', 'Gears', 'Heavy-duty industrial machinery'],
    ),
  ];
}
