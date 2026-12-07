import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { PRENATAL_PAGE } from "@/constants/services/prenatal";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["prenatal"],
  path: "/services/prenatal",
});

/** /services/prenatal: content in `constants/services/prenatal.ts`, layout in `ServicePage`. */
export default function PrenatalPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            { name: PRENATAL_PAGE.service.name, path: "/services/prenatal" },
          ],
          serviceNode(PRENATAL_PAGE.service, SERVICE_SEO["prenatal"].description),
        )}
      />
      <ServicePage {...PRENATAL_PAGE} />
    </>
  );
}
