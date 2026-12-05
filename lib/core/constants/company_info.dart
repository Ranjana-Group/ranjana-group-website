/// Single source of truth for company facts.
///
/// RULE: never put unverified information here, except dummy values listed in
/// [CompanyInfo.demoValues] (labelled DEMO DATA, never linked). Every other
/// value that the business has not yet supplied is `null` and the UI renders
/// [kBusinessDataPlaceholder] instead. Because contact values are null,
/// no `tel:`, `mailto:` or WhatsApp links are generated for fake numbers.
// Fields stay nullable so any value can be set back to null (placeholder).
// ignore_for_file: unnecessary_nullable_for_final_variable_declarations
library;

/// Shown wherever real business information has not yet been supplied.
const String kBusinessDataPlaceholder = 'PLACEHOLDER — BUSINESS DATA REQUIRED';

/// Label applied to sample catalogue / news content.
const String kDemoDataLabel = 'DEMO DATA';

abstract final class CompanyInfo {
  // ---- Confirmed by brief --------------------------------------------------
  static const String brandName = 'Ranjana Group of Industries Private Limited';

  /// Suggested tagline from the brief — pending final approval.
  static const String tagline = 'Refined Products. Responsible Manufacturing.';

  // ---- Supplied by Ranjana Group of Industries Private Limited (use verbatim) ----------------------------
  static const String? legalEntityName =
      'Ranjana Group of Industries Private Limited';

  /// Recognition line shown with the legal name.
  static const String recognition = '(A National Award Winner Industries)';

  static const String? yearEstablished = '2020';

  /// Registered office / plant address (supplied Dec 2026), split into
  /// lines for display. Use [addressOneLine] when copying or searching.
  static const String? registeredAddress =
      'Plot B-95/96, MIDC Butibori,\n'
      'Taluka Hingana, Nagpur,\n'
      'Maharashtra - 441122';
  static const String? plantAddress = registeredAddress;
  static const String? gstin = '27AAKCR0736P1ZT';

  // ---- PLACEHOLDER — BUSINESS DATA REQUIRED --------------------------------
  static const String? cin = null;

  // ---- Contact details supplied by Ranjana Group of Industries Private Limited (Nov 2026) ---------------
  /// Business phone (shown as a tap-to-call link).
  static const String? businessPhone = '+91 9373307882';

  /// WhatsApp number, E.164 digits only (no +), for `https://wa.me/` links.
  static const String? whatsappNumber = '919373307882';

  /// The same WhatsApp number formatted for display.
  static const String? whatsappDisplay = '+91 9373307882';

  /// Enquiry email (shown as a mailto: link).
  static const String? enquiryEmail = 'info@ranjanaindustries.com';
  static const String? officeHours = null;

  /// Google Maps search query for the plant/office (fallback only).
  static const String? mapsQuery =
      'Plot B-95/96, MIDC Butibori, Taluka Hingana, Nagpur, Maharashtra 441122';

  /// Official Google Maps place for Ranjana Group of Industries Private Limited
  /// (supplied Dec 2026); used by every "Get Directions" button.
  static const String? mapsPlaceUrl =
      'https://www.google.com/maps/place/Ranjana+Group+of+Industries+Private+Limited/data=!4m2!3m1!1s0x0:0xa931b99f3ae317b4?sa=X&ved=1t:2428&ictx=111';

  // Social media profile URLs: see social_links.dart (SocialMediaConfig).

  /// Dummy values currently in use. They are tagged DEMO DATA in the UI and
  /// are never rendered as tel: / mailto: / WhatsApp links. Remove a value
  /// from this set when replacing it with the real one.
  static const Set<String> demoValues = {};

  /// Whether [value] is a dummy placeholder value.
  static bool isDemo(String? value) =>
      value != null && demoValues.contains(value);

  /// [registeredAddress] on one line, for copying.
  static String? get addressOneLine => registeredAddress?.replaceAll('\n', ' ');

  /// Returns [value] or the standard placeholder text.
  static String display(String? value) => value ?? kBusinessDataPlaceholder;
}
