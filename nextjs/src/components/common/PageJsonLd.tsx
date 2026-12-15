import type { AppRoute } from "@/config/routes";
import { pageGraph } from "@/lib/seo";

import { JsonLd } from "./JsonLd";

/** JSON-LD graph of a page: organization, website, page type, breadcrumb. */
export function PageJsonLd({ route }: { route: AppRoute }) {
  return <JsonLd data={pageGraph(route.path)} />;
}
