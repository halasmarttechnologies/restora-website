import type { ReactNode } from "react";

export interface RevealOnViewProps {
  readonly children: ReactNode;
  /** Classes for the wrapper, e.g. its size in a list. */
  readonly className?: string;
}
