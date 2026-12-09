/**
 * "Getting here from {city}" on the city × service pages: the drive, a
 * directions link from that city, hours, and a map that loads only when the
 * visitor asks for it (a live Google map on 90+ pages would cost every visitor
 * the embed's scripts). Server-rendered text, so each page states its own route.
 */
import { useState } from "react";
import { Clock, MapPin, Navigation } from "lucide-react";
import { SHOP_ADDRESS, type City } from "@/lib/localSeo";

const DEST = "4215 Walney Rd Suite 1A, Chantilly, VA 20151";
const EMBED = `https://www.google.com/maps?q=${encodeURIComponent(`Skyline Customs, ${DEST}`)}&output=embed`;

export default function GettingHere({ city, serviceLabel }: { city: City; serviceLabel: string }) {
  const [showMap, setShowMap] = useState(false);
  const origin = `${city.name}, ${city.state === "DC" ? "DC" : city.state}`;
  const directions = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(DEST)}`;
  const drive = city.driveSentence.replace(/\s+/g, " ").trim();
  return (
    <section className="py-16 bg-[#0A0A0A] border-t border-zinc-800" aria-labelledby="getting-here">
      <div className="container max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <div>
          <p className="text-[#E85D04] text-sm font-bold tracking-[0.3em] uppercase mb-3">Getting here from {city.name}</p>
          <h2 id="getting-here" className="font-['Bebas_Neue',sans-serif] text-4xl md:text-5xl text-white mb-5">ONE SHOP, ONE TRIP FROM {city.name.toUpperCase()}</h2>
          <p className="text-zinc-300 leading-relaxed text-lg mb-6">{drive} Every {serviceLabel.toLowerCase()} job is done in our own bay, never subcontracted, and you inspect the car under the lights with us before you pay the balance.</p>
          <ul className="space-y-3 text-zinc-300 text-sm">
            <li className="flex items-start gap-3"><MapPin className="w-4 h-4 text-[#E85D04] mt-0.5 shrink-0" /><span>{SHOP_ADDRESS}. Free parking on site, one turn off Route 28.</span></li>
            <li className="flex items-start gap-3"><Clock className="w-4 h-4 text-[#E85D04] mt-0.5 shrink-0" /><span>Monday to Friday, 9 AM to 6 PM. Drop off at 9 and most one-day jobs are ready the same afternoon; we text you when the car is done.</span></li>
            <li className="flex items-start gap-3"><Navigation className="w-4 h-4 text-[#E85D04] mt-0.5 shrink-0" /><a href={directions} target="_blank" rel="noopener noreferrer" data-cta={`directions-${city.slug}`} className="text-[#E85D04] underline underline-offset-2 decoration-1 hover:decoration-2">Directions from {origin} to the shop</a></li>
          </ul>
        </div>
        <div className="border border-zinc-800 bg-[#0D0D0D] aspect-[4/3] relative overflow-hidden">
          {showMap ? (
            <iframe title={`Map to Skyline Customs from ${origin}`} src={EMBED} className="absolute inset-0 w-full h-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          ) : (
            <button type="button" onClick={() => setShowMap(true)} className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center p-6 hover:bg-[#111] transition-colors" aria-label="Show the map to Skyline Customs">
              <MapPin className="w-10 h-10 text-[#E85D04]" />
              <span className="text-white font-semibold">Skyline Customs, Chantilly, VA</span>
              <span className="text-zinc-400 text-sm">{drive.split(".")[0]}.</span>
              <span className="mt-2 inline-flex items-center gap-2 border border-[#E85D04] text-[#E85D04] text-xs font-bold tracking-widest uppercase px-4 py-2">Show map</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
