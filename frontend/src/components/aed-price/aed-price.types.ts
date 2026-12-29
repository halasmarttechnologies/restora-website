export interface AedPriceProps {
  /** What it costs, in AED. */
  readonly amount: number;
  /** The usual amount; shown struck through only when it is more than `amount`. */
  readonly usual?: number;
  readonly className?: string;
}
