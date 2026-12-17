import type { Metadata } from "next";

import { Packages } from "@/components/packages";
import { ServicesOverview } from "@/components/services-overview";
import { PACKAGES_CONTENT } from "@/constants/packages";
import { SERVICES_OVERVIEW } from "@/constants/services-menu";
import { pageMetadata } from "@/config/metadata";
import { PAGE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceListNode } from "@/lib/structured-data";
import { SERVICES } from "@/constants/services";

export const metadata: Metadata = pageMetadata({ ...PAGE_SEO.services, path: "/services" });

/** /services: every service, filterable by category, then the price list. */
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
      <Packages {...PACKAGES_CONTENT} />
    </>
  );
}
