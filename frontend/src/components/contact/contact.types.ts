import type { ContactValues } from "@/lib/contact";

export interface ContactFormProps {
  /** Options for the "Contact reason" select. */
  readonly reasons: readonly string[];
  /** Accessible name of the form. Defaults to "Contact us". */
  readonly label?: string;
  /** Values to start with (e.g. a booking's reason and service). */
  readonly initialValues?: Partial<ContactValues>;
}

export interface AttachmentFieldProps {
  readonly files: readonly File[];
  readonly error?: string | undefined;
  readonly onAdd: (files: readonly File[]) => void;
  readonly onRemove: (index: number) => void;
}
