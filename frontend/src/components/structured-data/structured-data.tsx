import { serializeJsonLd } from "@/lib/structured-data";

/**
 * A JSON-LD block for search engines. The data is our own (built from constants), and it is
 * escaped anyway (`serializeJsonLd`), so nothing in it can break out of the script element.
 * Browsers don't run `application/ld+json`, so the Content-Security-Policy is unaffected.
 */
export function StructuredData({ data }: { readonly data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escaped by serializeJsonLd; React would otherwise HTML-escape the JSON and break it.
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
