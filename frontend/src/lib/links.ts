/** True for a link to another site (Fresha, WhatsApp, Instagram), which opens in a new tab. */
export const isExternal = (href: string): boolean => /^https?:\/\//.test(href);

/**
 * Attributes for a link: another site opens in a new tab, without access to this page
 * (`noopener`) and without being told which page sent the visitor (`noreferrer`).
 */
export function linkTargetProps(href: string): { target?: "_blank"; rel?: string } {
  return isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
}
