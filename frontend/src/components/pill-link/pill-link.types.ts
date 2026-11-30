import type { CallToAction } from "@/types/call-to-action";
import type { TextCasing } from "@/types/text-casing";

export interface PillLinkProps extends CallToAction {
  /** `light` sits on photos and video; `dark` on light surfaces. Defaults to `light`. */
  readonly tone?: "light" | "dark";
  /** Letter case of the label. Defaults to `upper`; menus use `lower`. */
  readonly casing?: TextCasing;
  /** Spacing from the surrounding layout (e.g. margins). */
  readonly className?: string;
}
