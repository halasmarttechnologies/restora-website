import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { REFLEXOLOGY_PAGE } from "@/constants/services/reflexology";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["reflexology"],
  path: "/services/reflexology",
});

/** /services/reflexology: content in `constants/services/reflexology.ts`, layout in `ServicePage`. */
export default function ReflexologyPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            { name: REFLEXOLOGY_PAGE.service.name, path: "/services/reflexology" },
          ],
          serviceNode(REFLEXOLOGY_PAGE.service, SERVICE_SEO["reflexology"].description),
        )}
      />
      <ServicePage {...REFLEXOLOGY_PAGE} />
    </>
  );
}
