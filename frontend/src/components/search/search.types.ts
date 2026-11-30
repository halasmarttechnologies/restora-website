import type { CallToAction } from "@/types/call-to-action";
import type { Service } from "@/types/service";

export interface SearchDialogProps {
  /** Everything that can be found. */
  readonly services: readonly Service[];
  /** Shown when nothing matches (the page with every service). */
  readonly allServices: CallToAction;
  /** Typography of the trigger, to match the navbar items next to it. */
  readonly triggerClassName?: string;
}

export interface SearchResultsProps {
  readonly services: readonly Service[];
}
