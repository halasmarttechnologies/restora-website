/**
 * Cleaning for text a visitor types into the booking form before it goes into the WhatsApp
 * message. The message is read by Restora's team, so nothing typed may pass for the message's
 * own lines or hide what it says.
 */

/**
 * Control characters, and characters that reorder or hide text: bidirectional overrides and
 * isolates (which can make "AED 350" display as something else), zero-width characters and
 * the byte-order mark. Tab, line feed and carriage return are handled as whitespace instead.
 */
const HIDDEN =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u061C\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g;

/** WhatsApp's formatting marks (*bold*, _italic_, ~strike~, `code`). */
const FORMATTING = /[*_~`]/g;

/** At most `max` characters, counting an emoji as one and never splitting it. */
function truncate(text: string, max: number): string {
  const characters = Array.from(text);
  return characters.length > max ? characters.slice(0, max).join("").trimEnd() : text;
}

/** Length in characters, counting an emoji as one. */
export function characterCount(text: string): number {
  return Array.from(text).length;
}

/** One line of text: formatting and hidden characters removed, whitespace joined. */
export function cleanLine(value: string, max = Infinity): string {
  const text = value.replace(HIDDEN, "").replace(FORMATTING, "").replace(/\s+/g, " ").trim();
  return truncate(text, max);
}

/**
 * Text that may run over several lines (notes): line breaks kept, at most one blank line in a
 * row, and quote marks (">") at the start of a line removed with the formatting.
 */
export function cleanParagraph(value: string, max = Infinity): string {
  const text = value
    .replace(/\r\n?/g, "\n")
    .replace(HIDDEN, "")
    .replace(FORMATTING, "")
    .split("\n")
    .map((line) =>
      line
        .replace(/^\s*(>\s*)+/, "")
        .replace(/\s+/g, " ")
        .trim(),
    )
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return truncate(text, max);
}
