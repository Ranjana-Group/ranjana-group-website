/// Search-facing copy: page titles and meta descriptions written for the
/// search results page, one keyword cluster per page (no cannibalisation).
///
/// Pure Dart (no Flutter imports): shared by the app (document title and
/// meta tags after navigation) and by the static page generator
/// (tool/seo), so crawlers and visitors always see the same copy.
///
/// Every statement here is taken from the site's own verified content
/// (products, grades, location, process, compliance). Do not add claims
/// that the pages themselves do not make.
library;

/// Short brand used in title suffixes (the full legal name is too long
/// for a search result title).
const seoBrand = 'Ranjana Group of Industries';

typedef SeoCopy = ({String title, String description});

/// Product page copy by catalogue slug.
const productSeo = <String, SeoCopy>{
  'base-oil': (
    title: 'Re-Refined Base Oil (RRBO) Manufacturer – L, M, H Grades',
    description:
        'Re-Refined Base Oil (RRBO) in Light, Medium and Heavy grades from '
        'our MIDC Butibori, Nagpur refinery, for lubricant blenders, grease '
        'manufacturers and specialty fluids.',
  ),
  'lubricants': (
    title: 'Industrial & Automotive Lubricant Oil Manufacturer',
    description:
        'Automotive, industrial and specialty lubricant oils made from '
        'Re-Refined Base Oil at our Nagpur facility, for manufacturing '
        'plants and industrial equipment. Bulk B2B supply across India.',
  ),
  'grease': (
    title: 'Industrial Grease Manufacturer & Supplier',
    description:
        'Lubricating greases for bearings, gears and heavy-duty industrial '
        'machinery, manufactured in-house in Nagpur, Maharashtra. Bulk '
        'enquiries from B2B buyers across India.',
  ),
};
