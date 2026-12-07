import type { Metadata } from "next";

import { ServicesOverview } from "@/components/services-overview";
import { SERVICES_OVERVIEW } from "@/constants/services-menu";
import { pageMetadata } from "@/config/metadata";
import { PAGE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceListNode } from "@/lib/structured-data";
import { SERVICES } from "@/constants/services";

export const metadata: Metadata = pageMetadata({ ...PAGE_SEO.services, path: "/services" });

/** /services: every service, filterable by category. Each card links to its own page. */
export default function ServicesPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [HOME_CRUMB, { name: "Services", path: "/services" }],
          serviceListNode(SERVICES),
        )}
      />
      <ServicesOverview {...SERVICES_OVERVIEW} />
    </>
  );
}
