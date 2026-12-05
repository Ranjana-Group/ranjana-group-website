/// A published legal document.
///
/// Each section has paragraphs; a paragraph starting with "• " is shown as
/// a bullet point.
class LegalDocument {
  const LegalDocument({
    required this.title,
    required this.sections,
    required this.lastUpdated,
    required this.intro,
  });

  final String title;
  final String lastUpdated;

  /// Short summary shown above the contents list.
  final String intro;
  final List<({String heading, List<String> body})> sections;
}

abstract final class LegalContent {
  static const _site = 'ranjana-group.web.app';

  /// Supplied by Ranjana Group of Industries Private Limited (5 Dec 2026).
  static const privacy = LegalDocument(
    title: 'Privacy Policy',
    intro:
        'This policy explains how Ranjana Group of Industries Private Limited collects, uses '
        'and protects the information you share when you visit our website '
        'or send us an enquiry.',
    lastUpdated: 'December 5, 2026',
    sections: [
      (
        heading: 'Who we are',
        body: [
          'This website ($_site) is operated by Ranjana Group of Industries Private Limited '
              '("we," "our," or "us"), an Indian manufacturing company '
              'established in 2020 specializing in Re-Refined Base Oil (RRBO), '
              'industrial lubricants, and grease.',
          '• Registered Office / Plant Address: Plot B-95/96, MIDC Butibori, '
              'Taluka Hingana, Nagpur, Maharashtra - 441122',
          '• Privacy Contact Email: info@ranjanaindustries.com',
        ],
      ),
      (
        heading: 'Information we collect',
        body: [
          'When you browse our website or submit a product/quotation enquiry, '
              'we may collect:',
          '• Enquiry & Business Contact Information: Contact person’s name, '
              'company name, business email address, mobile/WhatsApp number, '
              'country, product and quantity requirements, delivery location, '
              'and any additional details included in your message.',
          '• Technical & Usage Data: Basic device and browser information, IP '
              'address, referring URLs, and pages visited, collected '
              'automatically to maintain website security and performance.',
        ],
      ),
      (
        heading: 'How we use your information',
        body: [
          'We process your information strictly for legitimate business '
              'purposes and based on your consent when submitting an enquiry:',
          '• To evaluate and respond to your product enquiries, Technical Data '
              'Sheet (TDS) / Safety Data Sheet (SDS) requests, and bulk '
              'quotation requests.',
          '• To communicate with you regarding order fulfillment, logistics, '
              'and customer support.',
          '• To maintain internal business records and improve our website '
              'and product offerings.',
        ],
      ),
      (
        heading: 'Sharing and international transfers',
        body: [
          'We do not sell, rent, or trade your personal or business contact '
              'data. We may share your information only with:',
          '• Service Providers: Trusted third-party providers that support our '
              'website hosting (Google Firebase), email delivery, and business '
              'communications (such as WhatsApp Business when you initiate a '
              'chat), bound by confidentiality obligations.',
          '• Legal & Regulatory Authorities: Where required to comply with '
              'applicable Indian laws, tax regulations, or lawful government '
              'requests.',
          'Because our cloud hosting and communication infrastructure may '
              'operate on servers outside India, your data may be transferred '
              'and processed internationally with appropriate technical and '
              'organizational safeguards.',
        ],
      ),
      (
        heading: 'Data retention',
        body: [
          'We retain enquiry and quotation records only for as long as '
              'necessary to fulfill your request, maintain ongoing B2B '
              'commercial relationships, and comply with applicable legal, '
              'accounting, or regulatory requirements in India.',
        ],
      ),
      (
        heading: 'Your rights',
        body: [
          "Under applicable data protection laws (including India's Digital "
              'Personal Data Protection Act, 2023), you have the right to '
              'request access to, correction of, or deletion of the personal '
              'data you have submitted to us, as well as the right to withdraw '
              'consent for future communications. To exercise these rights or '
              'raise a privacy grievance, please contact our Grievance Officer '
              '/ Privacy Contact at info@ranjanaindustries.com or call '
              '+91 9373307882.',
        ],
      ),
      (
        heading: 'Cookies and analytics',
        body: [
          'Our website currently uses only essential technical storage '
              'required for basic site functionality and security. We do not '
              'use third-party advertising trackers. If analytics tools or '
              'embedded interactive maps are added in the future, this policy '
              'will be updated accordingly.',
        ],
      ),
      (
        heading: 'Changes to this policy',
        body: [
          'We may update this Privacy Policy periodically to reflect '
              'operational or legal changes. Any updates will be published on '
              'this page with a revised "Last Updated" date.',
        ],
      ),
    ],
  );

  /// Supplied by Ranjana Group of Industries Private Limited (5 Dec 2026).
  static const terms = LegalDocument(
    title: 'Terms & Conditions',
    intro:
        'These terms set out the rules for using our website and explain how '
        'product information and enquiries are handled.',
    lastUpdated: 'December 5, 2026',
    sections: [
      (
        heading: 'About these terms',
        body: [
          'These Terms & Conditions govern your access to and use of $_site, '
              'operated by Ranjana Group of Industries Private Limited ("Company," "we," or '
              '"us"). By accessing this website or submitting an enquiry, you '
              'agree to comply with these terms.',
        ],
      ),
      (
        heading: 'Use of the website',
        body: [
          'This website is intended for lawful B2B informational and '
              'commercial enquiry purposes. You agree not to misuse the site, '
              'attempt unauthorized access, introduce malicious code, or '
              'scrape, copy, or redistribute website content for competing '
              'commercial use without written permission.',
        ],
      ),
      (
        heading: 'Product information',
        body: [
          'Descriptions, visuals, and general applications of Re-Refined Base '
              'Oil (RRBO), Lubricants, and Grease presented on this website '
              'are for general informational purposes only. Official Technical '
              'Data Sheets (TDS) and Safety Data Sheets (SDS) prevail over '
              'website summaries, and product specifications are subject to '
              'change without prior notice as part of continuous '
              'manufacturing improvements.',
        ],
      ),
      (
        heading: 'Enquiries and quotations',
        body: [
          'Submitting a product enquiry or quote request through our website '
              'or WhatsApp does not constitute a binding order or contract. '
              'All commercial sales, pricing, minimum order quantities, and '
              'delivery terms are governed exclusively by formal quotations, '
              'purchase orders, or supply agreements issued by Ranjana Group of Industries Private Limited '
              'of Industries.',
        ],
      ),
      (
        heading: 'Intellectual property',
        body: [
          'All text, graphics, process diagrams, product photography, '
              'trademarks, and the Ranjana Group of Industries Private Limited brand name and '
              'logo displayed on this website are the intellectual property of '
              'Ranjana Group of Industries Private Limited (or used with permission) and are '
              'protected under applicable copyright and trademark laws.',
        ],
      ),
      (
        heading: 'Liability',
        body: [
          'To the maximum extent permitted by applicable law, Ranjana Group of Industries Private Limited of '
              'Industries provides this website on an "as-is" basis and shall '
              'not be liable for any indirect, incidental, or consequential '
              'damages arising from your reliance on general website '
              'information or temporary site unavailability. Industrial buyers '
              'are responsible for verifying product suitability against their '
              'specific equipment requirements via official TDS/SDS '
              'documentation.',
        ],
      ),
      (
        heading: 'Governing law',
        body: [
          'These Terms & Conditions shall be governed by and construed in '
              'accordance with the laws of India, and any disputes shall be '
              'subject to the exclusive jurisdiction of the competent courts in '
              'Nagpur, Maharashtra, India.',
        ],
      ),
      (
        heading: 'Contact',
        body: [
          'For questions regarding these Terms & Conditions, please contact us '
              'at info@ranjanaindustries.com or +91 9373307882.',
        ],
      ),
    ],
  );
}
