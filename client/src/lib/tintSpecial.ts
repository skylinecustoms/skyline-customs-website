/**
 * The window tint special: two packages, $100 off each, through the end of the
 * current month. One place for the numbers, read by the promo page (/promo-tint),
 * the quote form's specials cards, the Services menu and the tint service page.
 */
export const TINT_SPECIAL = {
  title: "Tint Special",
  slug: "tint-special",
  tag: "tint-special-promo",
  film: "GeoShield Pro Nano Ceramic",
  off: 100,
  packages: [
    { key: "rear", name: "Four side windows + rear window", short: "4 sides + rear", price: 500, was: 600, note: "Every window behind the windshield, in the darkest legal shade for your car" },
    { key: "full", name: "Full car with windshield", short: "Full car + windshield", price: 650, was: 750, note: "Four sides, the rear window, and a clear ceramic film on the windshield that cuts heat without darkening your view" },
  ],
} as const;

export type TintPackage = (typeof TINT_SPECIAL.packages)[number];
const money = (n: number) => `$${n.toLocaleString("en-US")}`;
export const TINT_OFF_TXT = money(TINT_SPECIAL.off);
export const tintPriceTxt = (p: TintPackage) => money(p.price);
export const tintWasTxt = (p: TintPackage) => money(p.was);
/** "4 sides + rear $500 (was $600) or full car + windshield $650 (was $750)" */
export const TINT_PRICES_LINE = TINT_SPECIAL.packages.map((p) => `${p.short} ${money(p.price)} (was ${money(p.was)})`).join(" or ");
/** What the lead's note and the GHL conversation say the deal is. */
export const TINT_DEAL = `${TINT_OFF_TXT} off ${TINT_SPECIAL.film} window tint: ${TINT_PRICES_LINE}, lifetime warranty`;
export { endOfMonth } from "@/lib/ceramicSpecial";
