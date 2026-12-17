import { messages } from "@/i18n";
import { formatAed, type Quote } from "@/lib/booking";

/**
 * An amount in AED, with the usual amount struck through when it is higher (an offer runs).
 * Screen readers hear "AED 350, Usually AED 450" from hidden text instead (most say nothing
 * for `<s>`).
 */
export function AedPrice({
  amount,
  usual,
  className = "",
}: {
  readonly amount: number;
  /** The usual amount; shown only when it is more than `amount`. */
  readonly usual?: number;
  readonly className?: string;
}) {
  return (
    <span className={className}>
      <span className="whitespace-nowrap">{formatAed(amount)}</span>
      {usual !== undefined && usual > amount && (
        <>
          <span className="sr-only">{`, ${messages.booking.usually} ${formatAed(usual)}`}</span>
          <s aria-hidden="true" className="ml-1 whitespace-nowrap opacity-55">
            {formatAed(usual)}
          </s>
        </>
      )}
    </span>
  );
}

/** A quote's price per person (or for the whole booking), or "price on request" without one. */
export function PriceTag({
  price,
  total = false,
  className = "",
}: {
  readonly price: Quote | null;
  /** Show the whole booking's price instead of the price per person. */
  readonly total?: boolean;
  readonly className?: string;
}) {
  if (!price) return <span className={className}>{messages.booking.priceOnRequest}</span>;

  return (
    <AedPrice
      amount={total ? price.total : price.perPerson}
      usual={total ? price.regularTotal : price.regularPerPerson}
      className={className}
    />
  );
}
