/**
 * JSON for a `<script type="application/ld+json">` block. `JSON.stringify` alone is not safe
 * inside HTML: a value containing "</script>" would end the block early and whatever followed
 * would run as page markup. Escaping `<`, `>` and `&` (and the two line separators JavaScript
 * once treated as line breaks) keeps the JSON identical once parsed but inert in HTML.
 */
const UNSAFE = /[<>&\u2028\u2029]/g;

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(
    UNSAFE,
    (character) => `\\u${character.charCodeAt(0).toString(16).padStart(4, "0")}`,
  );
}
