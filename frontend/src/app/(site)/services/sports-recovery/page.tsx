import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { SPORTS_RECOVERY_PAGE } from "@/constants/services/sports-recovery";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["sports-recovery"],
  path: "/services/sports-recovery",
});

/** /services/sports-recovery: content in `constants/services/sports-recovery.ts`, layout in `ServicePage`. */
export default function SportsRecoveryPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            { name: SPORTS_RECOVERY_PAGE.service.name, path: "/services/sports-recovery" },
          ],
          serviceNode(SPORTS_RECOVERY_PAGE.service, SERVICE_SEO["sports-recovery"].description),
        )}
      />
      <ServicePage {...SPORTS_RECOVERY_PAGE} />
    </>
  );
}
