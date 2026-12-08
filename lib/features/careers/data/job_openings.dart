import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/constants/app_config.dart';
import '../domain/job_opening.dart';
import 'job_openings_data.dart';

export 'job_openings_data.dart';

/// Openings shown on the site: the published ones, plus the samples in
/// debug / preview builds only.
final jobOpeningsProvider = Provider<List<JobOpening>>(
  (ref) => [
    ...publishedJobOpenings,
    if (AppConfig.isPreviewBuild) ...sampleJobOpenings,
  ],
);
