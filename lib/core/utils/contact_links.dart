/// Builders for contact links. Callers must only pass REAL contact values;
/// placeholders (null) are never turned into links.
abstract final class ContactLinks {
  /// `tel:` link; keeps digits and a leading +.
  static Uri tel(String phone) =>
      Uri(scheme: 'tel', path: _phoneDigits(phone, keepPlus: true));

  /// `mailto:` link with an optional subject and pre-filled body.
  static Uri mailto(String email, {String? subject, String? body}) => Uri(
    scheme: 'mailto',
    path: email.trim(),
    query: [
      if (subject != null) 'subject=${Uri.encodeComponent(subject)}',
      if (body != null) 'body=${Uri.encodeComponent(body)}',
    ].join('&').nullIfEmpty,
  );

  /// WhatsApp click-to-chat (`https://wa.me/<digits>`), optional prefilled
  /// text. The text is percent-encoded (spaces as %20, line breaks as %0A,
  /// emoji as UTF-8) as WhatsApp documents, not form-encoded with '+'.
  static Uri whatsapp(String number, {String? text}) => Uri(
    scheme: 'https',
    host: 'wa.me',
    path: '/${_phoneDigits(number, keepPlus: false)}',
    query: text == null ? null : 'text=${Uri.encodeComponent(text)}',
  );

  /// Opens a Google Maps place or directions URL as given.
  static Uri maps(String url) => Uri.parse(url);

  /// Google Maps search for an address or place name.
  static Uri mapsSearch(String query) => Uri.https(
    'www.google.com',
    '/maps/search/',
    {'api': '1', 'query': query},
  );

  static String _phoneDigits(String raw, {required bool keepPlus}) {
    final trimmed = raw.trim();
    final digits = trimmed.replaceAll(RegExp(r'\D'), '');
    return keepPlus && trimmed.startsWith('+') ? '+$digits' : digits;
  }
}

extension on String {
  String? get nullIfEmpty => isEmpty ? null : this;
}
