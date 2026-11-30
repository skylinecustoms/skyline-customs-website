/**
 * The tint special, one orange band linking to /promo-tint. Shown on the tint
 * service page, the tint city pages, and the services overview.
 */
import { Link } from "wouter";
import { ArrowRight, Sun } from "lucide-react";
import { TINT_OFF_TXT, TINT_SPECIAL, tintPriceTxt } from "@/lib/tintSpecial";

export default function TintPromoBanner({ cta = "tint-promo-banner" }: { cta?: string }) {
  const [rear, full] = TINT_SPECIAL.packages;
  return (
    <section className="bg-[#E85D04] text-black">
      <div className="container py-5 md:py-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
        <div className="flex items-center gap-4">
          <Sun className="w-10 h-10 shrink-0" strokeWidth={1.75} />
          <div>
            <p className="font-display text-3xl md:text-4xl leading-none tracking-wide">{TINT_OFF_TXT} OFF CERAMIC WINDOW TINT THIS MONTH</p>
            <p className="text-black/90 text-sm md:text-base mt-1">{rear.short} {tintPriceTxt(rear)} or {full.short.toLowerCase()} {tintPriceTxt(full)}. {TINT_SPECIAL.film}, Virginia-legal shades, lifetime warranty.</p>
          </div>
        </div>
        <Link href="/promo-tint" data-cta={cta} className="cta cta-alt md:ml-auto shrink-0 inline-flex items-center justify-center gap-2 bg-black text-white font-display text-xl tracking-[0.1em] uppercase px-7 py-4 hover:bg-zinc-900 transition-colors">See the special <ArrowRight className="w-5 h-5" /></Link>
      </div>
    </section>
  );
}
