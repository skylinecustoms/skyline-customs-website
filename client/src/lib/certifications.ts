/**
 * Manufacturer certifications / partners shown on /about and in blog author boxes.
 */
export interface Certification { name: string; short: string; url: string; product: string; what: string; warranty: string }

export const CERTIFICATIONS: Certification[] = [
  {
    name: "PURE PPF",
    short: "PURE PPF",
    url: "https://www.pureprotectionfilm.com/",
    product: "Crystal Series clear paint protection film",
    what: "8 mil TPU film with a self-healing, hydrophobic ceramic topcoat, cut on pattern software for an edge-to-edge fit. Skyline Customs is an accredited PURE PPF installer.",
    warranty: "12-year manufacturer warranty against bubbling, cracking, delamination, and discoloration.",
  },
  {
    name: "GeoShield Window Films",
    short: "GeoShield",
    url: "https://www.geoshieldtint.com/",
    product: "Pro Nano Ceramic window film",
    what: "Non-metalized ceramic tint with 99% UV and 80–83% infrared rejection, signal-safe for EVs and phones.",
    warranty: "Nationwide lifetime warranty against fading, bubbling, and peeling.",
  },
  {
    name: "System X Ceramic Protection",
    short: "System X",
    url: "https://www.systemx.com/",
    product: "Pro+ (6-year) & Max G+ (10-year) ceramic coatings",
    what: "Professional-only 9H ceramic coatings, SGS tested and Boeing spec approved, applied after paint correction for gloss, chemical resistance, and easy washing. Certified System X dealer.",
    warranty: "6-year (Pro+) and 10-year (Max G+) registered warranties.",
  },
];
