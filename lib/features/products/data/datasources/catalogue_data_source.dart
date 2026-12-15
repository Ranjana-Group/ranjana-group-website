import 'product_data_source.dart';

/// ===========================================================================
/// RANJANA GROUP PRODUCT CATALOGUE
///
/// Product categories SUPPLIED BY RANJANA GROUP: Base Oil, Lubricants,
/// Grease. The Light, Medium and Heavy RRBO grades are confirmed. Base Oil
/// technical specifications, applications, packaging and TDS/SDS documents
/// remain pending until verified information is supplied.
///
/// Do not add technical values or unverified product claims.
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
    List<String> grades = const [],
    bool contentPending = false,
  }) => {
    'slug': slug,
    'name': name,
    'category': slug,
    'featured': true,
    'contentPending': contentPending,
    'shortDescription': description,
    'fullDescription': description,
    'image': image,
    'grades': grades,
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
          'Ranjana Group of Industries offers Re-Refined Base Oil (RRBO) '
          'in Light, Medium and Heavy grades. Located at MIDC Butibori, '
          'Nagpur, Maharashtra, the company welcomes business enquiries '
          'for product details and bulk supply requirements.',
      grades: const ['Light', 'Medium', 'Heavy'],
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
      contentPending: true,
    ),
    _category(
      slug: 'grease',
      name: 'Grease',
      image: 'assets/images/products/grease.webp',
      description:
          'High-consistency lubricating greases formulated to prevent friction, '
          'corrosion, and wear in demanding mechanical systems.',
      applications: ['Bearings', 'Gears', 'Heavy-duty industrial machinery'],
      contentPending: true,
    ),
  ];
}
