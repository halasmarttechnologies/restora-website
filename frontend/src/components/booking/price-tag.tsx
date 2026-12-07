import { messages } from "@/i18n";
import { formatAed, type Quote } from "@/lib/booking";

/**
 * A price, with the usual price struck through while an offer runs. Screen readers hear
 * "AED 350, Usually AED 450" from hidden text instead (most say nothing for `<s>`).
 */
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

  const amount = total ? price.total : price.perPerson;
  const usual = total ? price.regularTotal : price.regularPerPerson;
  return (
    <span className={className}>
      <span className="whitespace-nowrap">{formatAed(amount)}</span>
      {price.offer && (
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
