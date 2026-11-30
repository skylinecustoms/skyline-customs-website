/**
 * The ceramic coating special: one place for its price, regular price, warranty and
 * lead tag, read by the promo page (/promo-ceramic) and by the quote form's "this
 * month's specials" cards. It runs through the end of the current month.
 */
export const CERAMIC_SPECIAL = {
  title: "Ceramic Special",
  slug: "ceramic-special",
  tag: "ceramic-special-promo",
  brand: "System X",
  price: 495,
  was: 1495,
  warranty: "10-year",
} as const;

export const CERAMIC_PRICE_TXT = `$${CERAMIC_SPECIAL.price}`;
export const CERAMIC_WAS_TXT = `$${CERAMIC_SPECIAL.was.toLocaleString("en-US")}`;
export const CERAMIC_OFF_TXT = `$${(CERAMIC_SPECIAL.was - CERAMIC_SPECIAL.price).toLocaleString("en-US")}`;
/** What the lead's note and the GHL conversation say the deal is. */
export const CERAMIC_DEAL = `${CERAMIC_PRICE_TXT} ${CERAMIC_SPECIAL.brand} ceramic coating on the paint (regular ${CERAMIC_WAS_TXT}), ${CERAMIC_SPECIAL.warranty} warranty`;

/** The special runs through the end of the current month, e.g. "December 31, 2026". */
export function endOfMonth(): string {
  const d = new Date();
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0);
  return last.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}
