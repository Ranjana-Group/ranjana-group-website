import 'package:flutter_test/flutter_test.dart';
import 'package:ranjana_group/core/seo/page_meta.dart';

void main() {
  test('inner page title has brand suffix', () {
    const m = PageMeta(title: 'About Us', description: 'd', path: '/about');
    expect(m.documentTitle, 'About Us | Ranjana Group of Industries');
  });

  test('home title is used as is (it already leads with the brand)', () {
    const m = PageMeta(
      title:
          'Ranjana Group of Industries | RRBO, Base Oil & Lubricants Manufacturer',
      description: 'd',
      path: '/',
      isHome: true,
    );
    expect(
      m.documentTitle,
      'Ranjana Group of Industries | RRBO, Base Oil & Lubricants Manufacturer',
    );
  });

  test('no canonical URL is emitted while SITE_URL is not configured', () {
    const m = PageMeta(title: 't', description: 'd', path: '/about');
    expect(m.canonicalUrl, isNull);
  });
}
