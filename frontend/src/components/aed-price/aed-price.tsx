import { messages } from "@/i18n";
import { formatAed } from "@/lib/pricing";

import type { AedPriceProps } from "./aed-price.types";

/**
 * An amount in AED, with the usual amount struck through when it is higher (an offer runs).
 * Screen readers hear "AED 350, Usually AED 450" from hidden text instead (most say nothing
 * for `<s>`).
 */
export function AedPrice({ amount, usual, className = "" }: AedPriceProps) {
  return (
    <span className={className}>
      <span className="whitespace-nowrap">{formatAed(amount)}</span>
      {usual !== undefined && usual > amount && (
        <>
          <span className="sr-only">{`, ${messages.price.usually} ${formatAed(usual)}`}</span>
          <s aria-hidden="true" className="ml-1 whitespace-nowrap opacity-55">
            {formatAed(usual)}
          </s>
        </>
      )}
    </span>
  );
}
