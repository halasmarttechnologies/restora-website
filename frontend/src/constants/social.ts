/** Restora's social accounts. Add one here to link it from the footer and Google's data. */
export const INSTAGRAM = {
  handle: "restora_ae",
  url: "https://www.instagram.com/restora_ae/",
} as const;

/** Every account, for the footer and the business's `sameAs` in structured data. */
export const SOCIAL_LINKS = [{ label: "Instagram", href: INSTAGRAM.url }] as const;
