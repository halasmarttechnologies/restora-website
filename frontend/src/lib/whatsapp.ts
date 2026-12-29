import { WHATSAPP } from "@/constants/booking";

/** A wa.me link that opens a chat with Restora with `text` already typed. */
export function whatsappLink(text: string): string {
  return `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(text)}`;
}
