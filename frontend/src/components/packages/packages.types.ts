/** One price on the list, with its own "Book now". */
export interface PackageItem {
  /** "60 min", "10-session package". */
  readonly name: string;
  /** What it costs in AED. */
  readonly price: number;
  /** The usual price while an offer runs; struck through when higher than `price`. */
  readonly usualPrice?: number;
  /** Small print under the price, e.g. "Per person". */
  readonly note?: string;
  /** Where "Book now" goes. Another site (Fresha, WhatsApp) opens in a new tab. */
  readonly href: string;
}

/** Prices shown together under a small heading ("Sessions", "Packages"). */
export interface PackageGroup {
  readonly heading: string;
  readonly items: readonly PackageItem[];
}

export interface PackagesProps {
  readonly heading: string;
  readonly intro: string;
  readonly groups: readonly PackageGroup[];
}

export interface PackageCardProps {
  readonly item: PackageItem;
}
