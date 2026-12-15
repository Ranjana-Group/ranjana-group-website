/// Search-facing copy: page titles and meta descriptions written for the
/// search results page, one keyword cluster per page (no cannibalisation).
///
/// Pure Dart (no Flutter imports): shared by the app (document title and
/// meta tags after navigation) and by the static page generator
/// (tool/seo), so crawlers and visitors always see the same copy.
///
/// Every statement here is taken from the site's own verified content
/// (products, grades, specifications, applications, compliance). Do not add
/// claims that the pages themselves do not make.
library;

/// Short brand used in title suffixes (the full legal name is too long
/// for a search result title).
const seoBrand = 'Ranjana Group of Industries';

typedef SeoCopy = ({String title, String description});

/// Product page copy by catalogue slug.
const productSeo = <String, SeoCopy>{
  'base-oil': (
    title: 'Re-Refined Base Oil (RRBO) – Light, Medium & Heavy Grades | Ranjana Group',
    description:
        'Explore Light, Medium and Heavy grade re-refined base oil (RRBO) from Ranjana Group of Industries, Nagpur. Contact us for product details and bulk enquiries.',
  ),
  'lubricants': (
    title: 'Industrial & Automotive Lubricant Oil | Ranjana Group',
    description:
        'Explore automotive, industrial and specialty lubricant oils from Ranjana Group of Industries in Nagpur. Enquire about B2B and bulk supply.',
  ),
  'grease': (
    title: 'Industrial Grease Manufacturer & Supplier | Ranjana Group',
    description:
        'Explore lubricating grease for bearings, gears and heavy-duty industrial machinery from Ranjana Group of Industries, Nagpur, Maharashtra.',
  ),
};
