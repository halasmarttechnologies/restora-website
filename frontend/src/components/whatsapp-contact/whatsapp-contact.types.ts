export interface WhatsAppContactProps {
  /** Typed into the chat when the visitor taps "Chat on WhatsApp", ready to send. */
  readonly message: string;
  /** Spacing from the surrounding layout (e.g. margins). */
  readonly className?: string;
}
