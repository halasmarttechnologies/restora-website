import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { DEEP_TISSUE_PAGE } from "@/constants/services/deep-tissue";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["deep-tissue"],
  path: "/services/deep-tissue",
});

/** /services/deep-tissue: content in `constants/services/deep-tissue.ts`, layout in `ServicePage`. */
export default function DeepTissuePage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            { name: DEEP_TISSUE_PAGE.service.name, path: "/services/deep-tissue" },
          ],
          serviceNode(DEEP_TISSUE_PAGE.service, SERVICE_SEO["deep-tissue"].description),
        )}
      />
      <ServicePage {...DEEP_TISSUE_PAGE} />
    </>
  );
}
