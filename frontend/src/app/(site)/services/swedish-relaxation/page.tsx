import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { SWEDISH_RELAXATION_PAGE } from "@/constants/services/swedish-relaxation";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["swedish-relaxation"],
  path: "/services/swedish-relaxation",
});

/** /services/swedish-relaxation: content in `constants/services/swedish-relaxation.ts`, layout in `ServicePage`. */
export default function SwedishRelaxationPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            { name: SWEDISH_RELAXATION_PAGE.service.name, path: "/services/swedish-relaxation" },
          ],
          serviceNode(
            SWEDISH_RELAXATION_PAGE.service,
            SERVICE_SEO["swedish-relaxation"].description,
          ),
        )}
      />
      <ServicePage {...SWEDISH_RELAXATION_PAGE} />
    </>
  );
}
