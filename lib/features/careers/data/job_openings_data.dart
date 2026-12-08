/// Published and sample job openings as plain data (no Flutter imports),
/// so the static page generator (tool/seo) can give each published
/// opening its own crawlable page.
library;

import '../domain/job_opening.dart';

/// THE place to publish real job openings.
///
/// To publish an opening, add a [JobOpening] to [publishedJobOpenings]
/// using only details confirmed by the company (leave unknown fields out;
/// they are then not shown). While this list is empty the Careers page
/// shows a "no open positions" message and the "Submit Your Profile" form.
///
/// Example:
/// ```dart
/// JobOpening(
///   slug: 'quality-control-chemist',
///   title: 'Quality Control Chemist',
///   department: 'Quality & Laboratory',
///   location: '<City, State>',
///   employmentType: 'Full-time',
///   summary: 'Test incoming used oil and finished products ...',
///   responsibilities: ['...'],
///   qualifications: ['...'],
/// ),
/// ```
const publishedJobOpenings = <JobOpening>[];

/// Development-only SAMPLE openings, for checking the layout locally.
/// They are NOT real vacancies, are labelled SAMPLE, and are never included
/// in production builds (see [jobOpeningsProvider]).
const sampleJobOpenings = <JobOpening>[
  JobOpening(
    slug: 'sample-plant-operator',
    title: 'Plant Operator (SAMPLE)',
    department: 'Manufacturing & Operations',
    location: 'Sample location',
    employmentType: 'Full-time',
    summary:
        'SAMPLE opening for layout testing only — not a real vacancy. '
        'Operate re-refining equipment safely and keep production records.',
    responsibilities: [
      'Sample responsibility: run assigned process equipment.',
      'Sample responsibility: record readings and report issues.',
    ],
    qualifications: ['Sample requirement: relevant technical qualification.'],
    isSample: true,
  ),
  JobOpening(
    slug: 'sample-lab-assistant',
    title: 'Laboratory Assistant (SAMPLE)',
    department: 'Quality & Laboratory',
    summary:
        'SAMPLE opening for layout testing only — not a real vacancy. '
        'Support routine testing of oil samples.',
    isSample: true,
  ),
];
