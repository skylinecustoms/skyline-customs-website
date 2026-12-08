/**
 * The ceramic coating special: one place for its price, regular price, warranty and
 * lead tag, read by the promo page (/promo-ceramic) and by the quote form's "this
 * month's specials" cards. It runs through the end of the current month.
 */
export const CERAMIC_SPECIAL = {
  title: "Ceramic Special",
  slug: "ceramic-special",
  tag: "ceramic-special-promo",
  brand: "System X Max G+",
  price: 495,
  was: 1495,
  warranty: "10-year",
} as const;

export const CERAMIC_PRICE_TXT = `$${CERAMIC_SPECIAL.price}`;
export const CERAMIC_WAS_TXT = `$${CERAMIC_SPECIAL.was.toLocaleString("en-US")}`;
export const CERAMIC_OFF_TXT = `$${(CERAMIC_SPECIAL.was - CERAMIC_SPECIAL.price).toLocaleString("en-US")}`;
/** What the coating is and why, shown on the promo page and the ceramic service page the way PURE PPF is on the PPF page. */
export const SYSTEM_X = {
  name: "System X Max G+",
  maker: "System X",
  dealer: "Skyline Customs is a certified System X dealer, and the 10-year warranty is only valid when a certified dealer installs the coating.",
  benefits: [
    { title: "Graphene-Infused Ceramic", desc: "Max G+ adds graphene to the SiO2 ceramic, which lowers the surface temperature of the paint and cuts water spotting, the weak point of older coatings." },
    { title: "10-Year Registered Warranty", desc: "Registered to your VIN with System X against chemical staining, UV fading, and water spotting for ten years, and it transfers if you sell." },
    { title: "9H+ Hardness", desc: "A hard, slick glass layer over the clear coat: wash marring, light scratches, and etching from bugs and bird droppings stop at the coating." },
    { title: "Extreme Hydrophobics", desc: "Water beads and sheets off, pulling road film with it. A salted winter drive rinses clean at a touchless wash." },
    { title: "Chemical and UV Resistance", desc: "Brine, bug acids, bird droppings, tree sap, and harsh soaps do not stain it, and the sun does not dull the gloss." },
    { title: "Deep, Lasting Gloss", desc: "A candy-like depth over corrected paint that stays through the warranty, not a season. No wax, no sealant, ever again." },
  ],
} as const;

/** What the lead's note and the GHL conversation say the deal is. */
export const CERAMIC_DEAL = `${CERAMIC_PRICE_TXT} ${CERAMIC_SPECIAL.brand} ceramic coating on the paint (regular ${CERAMIC_WAS_TXT}), ${CERAMIC_SPECIAL.warranty} warranty`;

/** The special runs through the end of the current month, e.g. "December 31, 2026". */
export function endOfMonth(): string {
  const d = new Date();
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0);
  return last.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}
