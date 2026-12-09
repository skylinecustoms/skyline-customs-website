/**
 * The "Areas we serve" list in the footer. Split out and loaded lazily so the
 * city data module stays out of the main bundle (the footer is on every page).
 */
import { Link } from "wouter";
import { CITIES, CITY_ORDER, cityPath } from "@/lib/localSeo";

export default function FooterCities() {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
      {CITY_ORDER.filter((city) => !CITIES[city]?.isHome).map((city) => (
        <li key={city}>
          <Link href={cityPath("ppf", city)} className="text-[oklch(0.66_0.01_285)] text-sm hover:text-brand-orange transition-colors">
            {city}
          </Link>
        </li>
      ))}
    </ul>
  );
}
