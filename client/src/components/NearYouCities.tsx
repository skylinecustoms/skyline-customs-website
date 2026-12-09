/**
 * "{Brand} PPF near you": the brand and model hubs name the cities their
 * owners drive in from and link each city's PPF page, so a "tesla ppf near me"
 * search lands on the Tesla page instead of a single city page.
 */
import { Link } from "wouter";
import { CITIES, CITY_ORDER, cityPath, cityServices } from "@/lib/localSeo";

export default function NearYouCities({ brand }: { brand: string }) {
  const cities = CITY_ORDER.filter((c) => !CITIES[c].isHome && cityServices(CITIES[c]).includes("ppf")).slice(0, 12);
  return (
    <section className="py-16 bg-[#0D0D0D] border-t border-zinc-800">
      <div className="container max-w-5xl">
        <p className="text-[#E85D04] text-sm font-bold tracking-[0.3em] uppercase mb-3">{brand} PPF near you</p>
        <h2 className="font-['Bebas_Neue',sans-serif] text-4xl md:text-5xl text-white mb-4">ONE SHOP IN CHANTILLY, {brand.toUpperCase()}S FROM THE WHOLE DMV</h2>
        <p className="text-zinc-300 leading-relaxed max-w-3xl mb-8">
          Every {brand} we film is done at 4215 Walney Rd in Chantilly, one turn off Route 28 and minutes from Dulles. Most owners drop the car at 9 AM and pick it up the same afternoon; a full front with a ceramic coating is two days. Here is the drive from the places our {brand} customers come from most.
        </p>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-800">
          {cities.map((name) => {
            const c = CITIES[name];
            return (
              <li key={name} className="bg-[#0D0D0D] p-5">
                <Link href={cityPath("ppf", name)} className="text-white font-semibold hover:text-[#E85D04] transition-colors">{brand} PPF for {c.name}, {c.state} drivers</Link>
                <p className="text-zinc-500 text-sm mt-1">{c.heroDrive.charAt(0).toUpperCase()}{c.heroDrive.slice(1)}.</p>
              </li>
            );
          })}
        </ul>
        <p className="text-zinc-500 text-sm mt-6">Not listed? We serve all of Northern Virginia, Maryland, and DC. <Link href="/service-areas" className="text-[#E85D04] underline underline-offset-2 decoration-1 hover:decoration-2">See every service area</Link>.</p>
      </div>
    </section>
  );
}
