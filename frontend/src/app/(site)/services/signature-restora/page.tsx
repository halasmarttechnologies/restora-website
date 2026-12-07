import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { SIGNATURE_RESTORA_PAGE } from "@/constants/services/signature-restora";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["signature-restora"],
  path: "/services/signature-restora",
});

/** /services/signature-restora: content in `constants/services/signature-restora.ts`, layout in `ServicePage`. */
export default function SignatureRestoraPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            { name: SIGNATURE_RESTORA_PAGE.service.name, path: "/services/signature-restora" },
          ],
          serviceNode(SIGNATURE_RESTORA_PAGE.service, SERVICE_SEO["signature-restora"].description),
        )}
      />
      <ServicePage {...SIGNATURE_RESTORA_PAGE} />
    </>
  );
}
