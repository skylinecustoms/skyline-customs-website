/**
 * /promo-tint: the window tint special, laid out like the ceramic special
 * (/promo-ceramic): hero with the two package cards, problem, offer, what you
 * get, why GeoShield, process, demo, reviews, claim form, FAQ, final CTA,
 * sticky mobile bar, exit prompt. $100 off either package through the end of
 * the month: four sides + rear window, or the full car with a clear ceramic
 * windshield film. Only GeoShield is named here. Leads use the shared promo
 * form, tagged tint-special-promo with the tint lead service. Numbers come from
 * client/src/lib/tintSpecial.ts.
 */
import { useEffect } from "react";
import { Link } from "wouter";
import { AlertTriangle, ArrowRight, CheckCircle, Clock, Eye, Layers, Lock, MessageSquare, Phone, Shield, Star, Sun, Thermometer, Wrench } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeatDemo from "@/components/demos/HeatDemo";
import TintShadeDemo from "@/components/demos/TintShadeDemo";
import { TINT_SHADES } from "@/lib/tintShades";
import SEO from "@/components/SEO";
import Testimonials from "@/components/Testimonials";
import PromoQuoteForm from "@/components/PromoQuoteForm";
import ExitPrompt from "@/components/ExitPrompt";
import LeadPulse from "@/components/LeadPulse";
import ServiceCityLinks from "@/components/ServiceCityLinks";
import { reviewRating, reviewTotal, reviewsPlus } from "@shared/live";
import { CountdownTimer, FaqAccordion, timeLeftLabel } from "@/pages/JuneSpecial";
import { TINT_DEAL, TINT_OFF_TXT, TINT_SPECIAL, endOfMonth, tintPriceTxt, tintWasTxt, type TintPackage } from "@/lib/tintSpecial";

const BASE_URL = "https://www.skylinecustomshop.com";
const PATH = "/promo-tint";
const PHONE = "(703) 775-4383";
const TEL = "tel:+17037754383";
const SMS = "sms:+17037754383?&body=TINT";
const HERO = "/images/tint-full-windshield_f5c08a9c.webp";
const [REAR, FULL] = TINT_SPECIAL.packages;

const BTN = "inline-flex items-center justify-center gap-2 font-display text-lg md:text-xl tracking-[0.1em] uppercase px-8 py-4 md:py-5 transition-colors";
const BTN_PRIMARY = `cta ${BTN} bg-[#E85D04] text-black hover:bg-orange-600`;
const BTN_ON_ORANGE = `cta cta-alt ${BTN} bg-black text-white hover:bg-zinc-900`;
const BTN_ON_ORANGE_OUTLINE = `cta cta-alt ${BTN} border border-black/60 text-black hover:bg-black hover:text-white`;
const FINE_PRINT = "text-zinc-400 text-xs tracking-wide";

const PHOTOS = [
  { src: "/images/w/tint-full-windshield_f5c08a9c-960.webp", alt: "Full car ceramic window tint with a clear windshield film at Skyline Customs in Chantilly, VA" },
  { src: "/images/w/tint-full_9d855a15-960.webp", alt: "SUV with GeoShield ceramic tint on every window behind the windshield, Chantilly VA" },
  { src: "/images/w/tint_1_fa203376-960.webp", alt: "Ceramic window tint being installed at Skyline Customs" },
  { src: "/images/w/tint_2_9df4da50-960.webp", alt: "Sedan tinted to Virginia's legal limits at Skyline Customs" },
  { src: "/images/w/tint-basic_dbb25149-960.webp", alt: "Rear windows tinted in GeoShield ceramic film, Chantilly VA" },
];

const FAQS = [
  { q: "What exactly is in each package?", a: `${REAR.name}: every window behind the windshield in ${TINT_SPECIAL.film}, ${tintPriceTxt(REAR)} this month instead of ${tintWasTxt(REAR)}. ${FULL.name}: the same four sides and rear window plus a clear ceramic film across the windshield, ${tintPriceTxt(FULL)} instead of ${tintWasTxt(FULL)}. Both include the lifetime warranty and a shade metered to Virginia law before the car leaves.` },
  { q: "Is windshield tint legal in Virginia?", a: "Dark windshield tint is not, and we will not install it without a DMV medical exemption. The windshield film in the full-car package is a clear ceramic film that passes the light the law requires and still rejects most of the infrared heat and 99% of UV, so the cabin stays cooler without changing your forward view." },
  { q: "How dark can I go on the other windows?", a: "On a sedan, more than 50% light on the front side windows and more than 35% on the rear sides and back glass. On an SUV, truck, or van, the fronts are the same and everything behind the front doors can be as dark as you like, 20% and 5% included. We meter every window before you leave so it passes inspection." },
  { q: "How long does it take?", a: "Two to four hours for either package. Drop the car off at 4215 Walney Rd in Chantilly, wait or run errands along Route 28, and we call when it is done." },
  { q: "When can I roll the windows down?", a: "Keep them up for three to five days in cold weather, two to three in summer, while the film finishes curing. A little haze or a few small water pockets in the first week are normal and clear on their own." },
  { q: "What does the lifetime warranty cover?", a: "Bubbling, peeling, fading, and turning purple, for as long as you own the car, nationwide. It is a manufacturer warranty registered to your car, not a shop promise." },
];

export default function TintPromo() {
  const canonical = `${BASE_URL}${PATH}`;
  const endDate = endOfMonth();
  const quoteUrl = "#claim";

  // In-page links glide to the form and focus its first field, same as the other promos.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const el = document.getElementById(a.getAttribute("href")!.slice(1));
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => el.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true }), 700);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const PackageCard = ({ p, featured }: { p: TintPackage; featured?: boolean }) => (
    <div className={`relative overflow-hidden border-2 p-6 ${featured ? "border-[#E85D04] bg-[#E85D04]/5" : "border-zinc-700 bg-[#0D0D0D]"}`}>
      <div className="absolute top-0 right-0 bg-[#E85D04] text-black font-display text-xs tracking-widest px-3 py-1.5">{TINT_OFF_TXT} OFF</div>
      <p className="text-[#E85D04] text-xs font-bold tracking-[0.3em] uppercase mb-2">{p.short}</p>
      <div className="flex items-baseline gap-3 mb-1"><span className="font-display text-zinc-500 text-2xl leading-none line-through decoration-[#E85D04] decoration-2">{tintWasTxt(p)}</span><span className="font-display text-[#E85D04] text-5xl leading-none">{tintPriceTxt(p)}</span></div>
      <p className="text-white font-semibold text-base mb-1">{p.name}</p>
      <p className="text-zinc-400 text-sm">{p.note}.</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <SEO
        title={`${TINT_OFF_TXT} Off Ceramic Window Tint in Chantilly, VA | ${tintPriceTxt(REAR)} Rear, ${tintPriceTxt(FULL)} Full Car`}
        description={`Window tint special: ${REAR.short} for ${tintPriceTxt(REAR)} (was ${tintWasTxt(REAR)}) or ${FULL.short.toLowerCase()} for ${tintPriceTxt(FULL)} (was ${tintWasTxt(FULL)}). ${TINT_SPECIAL.film}, Virginia-legal shades, lifetime warranty. Limited slots this month at Skyline Customs, Chantilly, VA.`}
        canonical={canonical}
        ogImage={HERO}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "Ceramic Window Tint Special",
            "description": `${TINT_OFF_TXT} off ${TINT_SPECIAL.film} window tint, two packages, lifetime warranty, installed at Skyline Customs in Chantilly, VA.`,
            "image": [`${BASE_URL}${HERO}`],
            "brand": { "@type": "Brand", "name": "GeoShield" },
            "aggregateRating": { "@type": "AggregateRating", "ratingValue": reviewRating().toFixed(1), "reviewCount": String(reviewTotal()), "bestRating": "5" },
            "offers": TINT_SPECIAL.packages.map((p) => ({ "@type": "Offer", "name": `${p.name}, regular ${tintWasTxt(p)}`, "priceCurrency": "USD", "price": String(p.price), "availability": "https://schema.org/LimitedAvailability", "itemCondition": "https://schema.org/NewCondition", "url": canonical, "seller": { "@type": "AutoBodyShop", "name": "Skyline Customs", "telephone": "+1-703-775-4383", "address": { "@type": "PostalAddress", "streetAddress": "4215 Walney Rd Suite 1A & B", "addressLocality": "Chantilly", "addressRegion": "VA", "postalCode": "20151", "addressCountry": "US" } } })),
          },
          { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": FAQS.map((f) => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })) },
        ]}
      />
      <ExitPrompt promoTitle={TINT_SPECIAL.title} promoTag={TINT_SPECIAL.tag} service="Tints" />
      <Navbar hidePromoStrip />

      {/* ================================================================
          HERO
      ================================================================ */}
      <section className="relative overflow-hidden bg-[#0A0A0A]">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "repeating-linear-gradient(45deg, #E85D04 0, #E85D04 1px, transparent 0, transparent 50%)", backgroundSize: "20px 20px" }} />
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#E85D04]" />
        <div className="container max-w-6xl relative z-10 pt-24 pb-14 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h2 className="font-display text-[#E85D04] text-sm tracking-[0.3em] uppercase mb-3">Window Tint Special &middot; Chantilly, VA &middot; Ends {endDate}</h2>
              <div className="mb-6"><CountdownTimer endDate={endDate} /></div>
              <h1 className="font-display leading-none mb-5">
                <span className="block text-white text-5xl md:text-7xl">{TINT_OFF_TXT} Off Ceramic Tint</span>
                <span className="block text-[#E85D04] text-5xl md:text-7xl">{tintPriceTxt(REAR)} Rear &middot; {tintPriceTxt(FULL)} Full Car</span>
              </h1>
              <p className="text-zinc-300 text-lg leading-relaxed italic mb-7 max-w-lg">{TINT_SPECIAL.film} on every window, metered to Virginia law, with a nationwide lifetime warranty &mdash; {TINT_OFF_TXT} off either package this month.</p>
              <div className="mb-7 max-w-lg">
                <a href={quoteUrl} data-cta="tint-promo-claim" className={`${BTN_PRIMARY} w-full`}>LOCK IN YOUR SLOT <ArrowRight className="w-5 h-5" /></a>
                <p className={`${FINE_PRINT} text-center mt-3`}>{REAR.short} {tintPriceTxt(REAR)}, {FULL.short.toLowerCase()} {tintPriceTxt(FULL)}. Two to four hours in the bay. Pay over time with Klarna, Afterpay, or Affirm.</p>
              </div>
              <div className="flex items-center gap-3 mb-7">
                <div className="flex items-center gap-0.5">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-[#E85D04] text-[#E85D04]" />)}</div>
                <span className="text-zinc-300 text-sm font-semibold">{reviewRating().toFixed(1)}</span>
                <span className="text-zinc-400 text-sm">&middot;</span>
                <span className="text-zinc-400 text-sm">{reviewsPlus()} Google reviews &middot; 700+ five-star reviews across all platforms</span>
              </div>
              <a href="#included" className="flex items-center gap-4 border border-[#E85D04]/50 bg-[#E85D04]/10 text-white px-5 py-4 max-w-lg hover:bg-[#E85D04]/20 transition-colors">
                <Sun className="w-8 h-8 shrink-0 text-[#E85D04]" strokeWidth={1.75} />
                <span>
                  <span className="block font-display text-2xl leading-none tracking-wide">LEGAL SHADE, METERED BEFORE YOU LEAVE</span>
                  <span className="block text-sm text-zinc-300 mt-1">We pick the darkest shade that passes Virginia inspection on each window, and the windshield film stays clear.</span>
                </span>
              </a>
            </div>

            <div className="space-y-4">
              <PackageCard p={REAR} />
              <PackageCard p={FULL} featured />
              <a href={quoteUrl} data-cta="tint-promo-claim" className={`${BTN_PRIMARY} w-full`}>Lock in my slot <ArrowRight className="w-5 h-5" /></a>
              <p className="flex items-center justify-center gap-2 text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-bold text-emerald-400">Limited slots this month</span>
                <span className="text-zinc-400">&middot; Ends {endDate}</span>
              </p>
              <LeadPulse />
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Lock, label: "Price Locked", sub: "No hidden fees" },
                  { icon: Star, label: "5-Star Rated", sub: "700+ reviews, all platforms" },
                  { icon: CheckCircle, label: "Lifetime Warranty", sub: "Nationwide, registered" },
                ].map(({ icon: Icon, label, sub }) => (
                  <div key={label} className="border border-zinc-800 bg-[#0D0D0D] p-4 text-center">
                    <Icon className="w-5 h-5 text-[#E85D04] mx-auto mb-2" />
                    <p className="text-white text-xs font-bold">{label}</p>
                    <p className="text-zinc-400 text-xs">{sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          OFF BAND (right under the hero)
      ================================================================ */}
      <section className="bg-[#E85D04] text-black">
        <div className="container max-w-6xl py-5 md:py-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
          <div className="flex items-center gap-4">
            <Thermometer className="w-10 h-10 shrink-0" strokeWidth={1.75} />
            <div>
              <p className="font-display text-3xl md:text-4xl leading-none tracking-wide">{TINT_OFF_TXT} OFF EITHER PACKAGE. SAME FILM. SAME WARRANTY.</p>
              <p className="text-black/90 text-sm md:text-base mt-1">The {TINT_SPECIAL.film} film we install every week, at {TINT_OFF_TXT} off through {endDate}. Up to 83% heat rejection, 99% UV, no signal interference.</p>
            </div>
          </div>
          <a href="#included" className={`${BTN_ON_ORANGE} md:ml-auto shrink-0`}>See what's included <ArrowRight className="w-5 h-5" /></a>
        </div>
      </section>

      {/* ================================================================
          THE PROBLEM
      ================================================================ */}
      <section className="py-16 md:py-24 bg-[#0D0D0D]">
        <div className="container max-w-6xl">
          <div className="mb-10 md:mb-16">
            <p className="text-[#E85D04] text-sm font-bold tracking-[0.3em] uppercase mb-3">Sound Familiar?</p>
            <h2 className="font-display text-5xl md:text-6xl text-white leading-none">EVERY CAR IN NOVA<br /><span className="text-[#E85D04]">BAKES THE SAME WAY</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-800">
            {[
              { icon: Sun, title: "A Cabin You Can't Touch", body: "Open surface lots in Fair Lakes, Tysons, and the office parks off Route 28 leave the car in full sun all day. The steering wheel burns, the seats cook, and the AC runs flat out for the first ten minutes of every drive." },
              { icon: Eye, title: "Glare Both Ways", body: "The Route 50 and I-66 commute runs east in the morning and west in the evening, straight into the sun. Wet roads at night double it. Ceramic film cuts the glare without the mirror look of cheap metallic tint." },
              { icon: AlertTriangle, title: "Dashboards That Crack", body: "UV fades the dash, dries the leather, and bleaches anything left on the seat. 99% UV rejection on every window is the only thing that stops it." },
              { icon: Clock, title: "Cheap Tint That Turns Purple", body: "Dyed film from a bargain shop fades, bubbles, and goes purple in a couple of summers, and nobody stands behind it. Ceramic film with a lifetime warranty is a one-time job." },
            ].map(({ icon: Icon, title: t, body }) => (
              <div key={t} className="bg-[#0D0D0D] p-6 md:p-10">
                <Icon className="w-8 h-8 text-[#E85D04] mb-4 md:mb-5" />
                <h3 className="font-display text-2xl text-white mb-3">{t}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          THE OFFER
      ================================================================ */}
      <section id="included" className="py-16 md:py-24 bg-[#140C07] border-y border-[#E85D04]/30 scroll-mt-20">
        <div className="container max-w-6xl">
          <div className="mb-10 md:mb-16 text-center">
            <p className="text-[#E85D04] text-sm font-bold tracking-[0.3em] uppercase mb-3">The Offer</p>
            <h2 className="font-display text-5xl md:text-6xl text-white leading-none">TWO PACKAGES.<br /><span className="text-[#E85D04]">{TINT_OFF_TXT} OFF EACH.</span></h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-zinc-300 text-lg leading-relaxed mb-8">Pick the package that fits the car. Both use {TINT_SPECIAL.film}, both are metered to Virginia law on every window before you leave, and both carry the nationwide lifetime warranty. The only difference is the windshield.</p>
              <div className="space-y-4 mb-8">
                <PackageCard p={REAR} />
                <PackageCard p={FULL} featured />
              </div>
              <a href={quoteUrl} data-cta="tint-promo-claim" className={`${BTN_PRIMARY} w-full`}>LOCK IN YOUR SLOT <ArrowRight className="w-5 h-5" /></a>
              <p className={`${FINE_PRINT} text-center mt-3`}>No catch. Legal, cool, and guaranteed for life.</p>
            </div>
            <div className="border-2 border-[#E85D04]/50 bg-[#E85D04]/5 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-[#E85D04] text-black text-xs font-bold tracking-widest px-3 py-1.5">INCLUDED</div>
                <span className="font-mono-brand text-zinc-400 text-sm">With both packages</span>
              </div>
              <div className="space-y-5">
                {[
                  { name: `${TINT_SPECIAL.film} film`, sub: "Up to 83% infrared heat rejection and 99% UV, with no metal in the film, so phone, GPS, and toll tags work as before." },
                  { name: "Virginia-legal shade, metered", sub: "We pick the darkest legal shade for each window on your car and meter every one before it leaves." },
                  { name: "Computer-cut patterns", sub: "Cut to your exact year, make, and model, so there is no blade on the glass and the edges are clean." },
                  { name: "Nationwide lifetime warranty", sub: "Against bubbling, peeling, fading, and purpling, for as long as you own the car." },
                  { name: "Two to four hours", sub: "Wait in the shop or run errands on Route 28; we call when it is ready." },
                ].map(({ name, sub }) => (
                  <div key={name} className="flex items-start justify-between gap-4 pb-5 border-b border-[#E85D04]/20 last:border-0 last:pb-0">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#E85D04]" />
                      <div><p className="text-white font-semibold text-sm">{name}</p><p className="text-zinc-400 text-xs leading-relaxed">{sub}</p></div>
                    </div>
                    <span className="font-mono-brand text-xs shrink-0 text-emerald-400">INCLUDED</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          WHY GEOSHIELD
      ================================================================ */}
      <section className="py-16 md:py-24 bg-[#0A0A0A]">
        <div className="container max-w-6xl">
          <div className="mb-10 md:mb-16">
            <p className="text-[#E85D04] text-sm font-bold tracking-[0.3em] uppercase mb-3">Not all tint is the same</p>
            <h2 className="font-display text-5xl md:text-6xl text-white leading-none">THREE REASONS<br /><span className="text-[#E85D04]">WE ONLY INSTALL GEOSHIELD CERAMIC</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
            {[
              { number: "01", title: "Heat Rejection You Feel", body: "Nano-ceramic particles block infrared heat, the part of sunlight that warms the cabin. A 35% ceramic window stays far cooler than a 20% dyed one, so you get the comfort without going darker than the law allows." },
              { number: "02", title: "No Signal Interference", body: "No metal in the film. Phone, GPS, satellite radio, and E-ZPass work exactly as they did, which is not true of metallic tint." },
              { number: "03", title: "Lifetime, Nationwide", body: "The manufacturer warranty covers bubbling, peeling, fading, and purpling for as long as you own the car, honored by GeoShield dealers anywhere in the country, not just here." },
            ].map(({ number, title: t, body }) => (
              <div key={number} className="border border-zinc-800 bg-[#0D0D0D] p-6 md:p-8 relative overflow-hidden">
                <span className="font-display text-7xl md:text-8xl text-zinc-900 absolute -top-2 -right-2 leading-none select-none">{number}</span>
                <div className="relative z-10">
                  <div className="w-10 h-0.5 bg-[#E85D04] mb-4 md:mb-6" />
                  <h3 className="font-display text-2xl text-white mb-3 md:mb-4">{t}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          4-STEP PROCESS
      ================================================================ */}
      <section className="py-16 md:py-24 bg-[#0D0D0D]">
        <div className="container max-w-6xl">
          <div className="mb-10 md:mb-16 text-center">
            <p className="text-[#E85D04] text-sm font-bold tracking-[0.3em] uppercase mb-3">How It Works</p>
            <h2 className="font-display text-5xl md:text-6xl text-white">THE PROCESS</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-800">
            {[
              { step: "01", icon: Eye, title: "Shade Pick", body: "We show you the legal options for your car on a shade board and pick the darkest that passes on each window." },
              { step: "02", icon: Wrench, title: "Glass Prep", body: "Every window cleaned and decontaminated so the film bonds without dust or bubbles." },
              { step: "03", icon: Layers, title: "Computer-Cut Install", body: "Patterns cut for your exact model, laid wet, squeegeed, and set with heat. No blade touches the glass." },
              { step: "04", icon: Shield, title: "Meter + Walk-Around", body: "Every window metered against Virginia's limits, then you walk the car with us before you pay." },
            ].map(({ step, icon: Icon, title: t, body }) => (
              <div key={step} className="bg-[#0D0D0D] p-4 md:p-8 text-center">
                <div className="font-display text-4xl md:text-5xl text-[#E85D04] mb-3 md:mb-4">{step}</div>
                <div className="w-12 h-12 bg-[#E85D04]/10 border border-[#E85D04]/30 flex items-center justify-center mx-auto mb-3 md:mb-4"><Icon className="w-6 h-6 text-[#E85D04]" /></div>
                <h3 className="font-display text-xl md:text-2xl text-white mb-2 md:mb-3">{t}</h3>
                <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center"><p className="text-zinc-400 text-sm">Total time in the shop: <strong className="text-white">2 to 4 hours</strong> &middot; Windows up for 3 to 5 days after</p></div>
        </div>
      </section>

      {/* ================================================================
          PICK YOUR SHADE (same shades and picker as the tint service page)
      ================================================================ */}
      <section className="py-16 md:py-24 bg-[#0A0A0A] border-t border-zinc-900" id="shades">
        <div className="container max-w-6xl">
          <p className="text-[#E85D04] text-sm font-bold tracking-[0.3em] uppercase mb-3">Pick your shade</p>
          <h2 className="font-display text-5xl md:text-6xl text-white mb-4">THE SHADES WE INSTALL</h2>
          <p className="text-zinc-400 mb-8 max-w-2xl">Every shade is {TINT_SPECIAL.film}. Virginia allows 50% or lighter on the front side windows of every car, 35% or lighter on a sedan&apos;s rear windows, and any darkness behind the front doors of an SUV, truck, or van. We pick the darkest legal shade for each window and meter it before you leave. <Link href="/blog/virginia-window-tint-laws-2026" className="text-[#E85D04] underline underline-offset-2">Full 2026 tint law guide</Link>.</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-12">
            {TINT_SHADES.map((s) => (
              <div key={s.vlt} className="border border-zinc-800 bg-[#0D0D0D] p-4 text-center hover:border-[#E85D04] transition-colors">
                <p className="font-display text-3xl text-white">{s.vlt}</p>
                <p className="text-[#E85D04] text-xs font-bold uppercase tracking-widest">{s.label}</p>
                <p className="text-zinc-400 text-xs mt-1">{s.irr} IRR</p>
                <p className="text-zinc-400 text-xs">{s.note}</p>
              </div>
            ))}
          </div>
          <TintShadeDemo />
        </div>
      </section>

      {/* ================================================================
          FEEL THE DIFFERENCE
      ================================================================ */}
      <section className="py-16 md:py-24 bg-[#0D0D0D] border-t border-zinc-900" id="try-it">
        <div className="container max-w-6xl">
          <p className="text-[#E85D04] text-sm font-bold tracking-[0.3em] uppercase mb-3">See it for yourself</p>
          <h2 className="font-display text-5xl md:text-6xl text-white mb-8">HOW MUCH HEAT CERAMIC FILM STOPS</h2>
          <HeatDemo />
        </div>
      </section>

      {/* ================================================================
          REAL CARS + REVIEWS
      ================================================================ */}
      <section className="py-16 md:py-24 bg-[#0A0A0A]">
        <div className="container max-w-6xl">
          <div className="mb-8">
            <p className="text-[#E85D04] text-sm font-bold tracking-[0.3em] uppercase mb-3">Real customers, real cars</p>
            <h2 className="font-display text-5xl md:text-6xl text-white">TINTED THIS MONTH</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {PHOTOS.map((p, i) => (
              <div key={p.src} className={`aspect-[4/3] overflow-hidden bg-zinc-900 border border-zinc-800 ${i === 0 ? "col-span-2 row-span-2 md:aspect-auto" : ""}`}>
                <img src={p.src} alt={p.alt} loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <Testimonials title="WHAT TINT CUSTOMERS SAY" focus={["tint"]} />
      <ServiceCityLinks service="tint" />

      {/* ================================================================
          CLAIM YOUR SLOT (embedded form; every CTA scrolls here)
      ================================================================ */}
      <section id="claim" className="py-16 md:py-24 bg-[#140C07] border-y border-[#E85D04]/30 scroll-mt-20">
        <div className="container max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-2">
              <p className="text-[#E85D04] text-sm font-bold tracking-[0.3em] uppercase mb-3">Only a limited number of install slots left this month</p>
              <h2 className="font-display text-5xl md:text-6xl text-white leading-none mb-5">SEEN ENOUGH?<br /><span className="text-[#E85D04]">BOOK YOUR SLOT</span></h2>
              <p className="text-zinc-300 leading-relaxed mb-6">Sixty seconds. Tell us the car and which package, and we text back with your confirmation and the open dates, usually within the hour during business hours. Nothing to pay until you approve.</p>
              <ul className="space-y-3 text-sm text-zinc-300">
                {[`${REAR.short} ${tintPriceTxt(REAR)}, regular ${tintWasTxt(REAR)}`, `${FULL.short} ${tintPriceTxt(FULL)}, regular ${tintWasTxt(FULL)}`, `${TINT_SPECIAL.film} with the nationwide lifetime warranty`, "Every window metered to Virginia law before you leave"].map((line) => (
                  <li key={line} className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-[#E85D04] mt-0.5 shrink-0" />{line}</li>
                ))}
              </ul>
              <div className="mt-8 space-y-3">
                <a href={SMS} data-cta="tint-promo-sms" className="flex items-center gap-3 border border-zinc-700 hover:border-[#E85D04] px-5 py-4 transition-colors"><MessageSquare className="w-5 h-5 text-[#E85D04]" /><span><span className="block text-white font-semibold">Text TINT to {PHONE}</span><span className="block text-zinc-400 text-sm">Fastest on a phone</span></span></a>
                <a href={TEL} data-cta="tint-promo-call" className="inline-flex items-center gap-2 text-zinc-300 hover:text-white text-sm"><Phone className="w-4 h-4 text-[#E85D04]" /> Prefer to talk? {PHONE}</a>
              </div>
            </div>
            <div className="lg:col-span-3">
              <PromoQuoteForm promoTitle={TINT_SPECIAL.title} promoSlug={TINT_SPECIAL.slug} dealDescription={TINT_DEAL} service="Tints" buttonLabel="LOCK IN MY SLOT" footnote={`${tintPriceTxt(REAR)} for ${REAR.short}, ${tintPriceTxt(FULL)} for ${FULL.short.toLowerCase()}. Nothing to pay now; you approve the price and date first.`} showDeposit={false} />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          GEOSHIELD CALLOUT
      ================================================================ */}
      <section className="py-14 md:py-16 bg-[#0D0D0D]">
        <div className="container max-w-4xl text-center">
          <p className="text-[#E85D04] text-sm font-bold tracking-[0.3em] uppercase mb-3">The Film</p>
          <h2 className="font-display text-5xl text-white mb-4">GeoShield Pro Nano Ceramic</h2>
          <p className="text-zinc-400 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            A nano-ceramic film with no metal and no dye to fade: up to 83% infrared heat rejection, 99% UV, clear signal for every device in the car, and a <strong className="text-white">nationwide lifetime warranty</strong> against bubbling, peeling, fading, and purpling.
          </p>
          <Link href="/services/window-tinting" className="text-[#E85D04] font-bold tracking-widest uppercase text-sm underline underline-offset-2 decoration-1 hover:decoration-2 inline-flex items-center gap-2">About our window tinting <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </section>

      {/* ================================================================
          FAQ
      ================================================================ */}
      <section className="py-16 md:py-24 bg-[#0A0A0A]">
        <div className="container max-w-3xl">
          <div className="mb-10 text-center">
            <p className="text-[#E85D04] text-sm font-bold tracking-[0.3em] uppercase mb-3">Questions</p>
            <h2 className="font-display text-5xl md:text-6xl text-white">QUICK ANSWERS</h2>
          </div>
          <FaqAccordion items={FAQS} />
          <p className="text-zinc-500 text-sm text-center mt-8">Want the full law, window by window? Read <Link href="/blog/virginia-window-tint-laws-2026" className="text-[#E85D04] underline underline-offset-2">Virginia tint laws for 2026</Link>.</p>
        </div>
      </section>

      {/* ================================================================
          FINAL CTA
      ================================================================ */}
      <section className="py-16 md:py-24 bg-[#E85D04]">
        <div className="container max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 bg-black/20 text-white text-xs font-bold tracking-[0.3em] uppercase px-4 py-2 mb-6"><Clock className="w-3 h-3" /> Limited slots this month</div>
          <h2 className="font-display text-5xl md:text-7xl text-white mb-4 leading-none">DON&apos;T MISS THIS</h2>
          <p className="text-black/90 text-lg mb-4 max-w-xl mx-auto">{TINT_OFF_TXT} off {TINT_SPECIAL.film} tint: {REAR.short} for {tintPriceTxt(REAR)}, {FULL.short.toLowerCase()} for {tintPriceTxt(FULL)}. The offer ends when the last slot is booked or on {endDate}, whichever comes first.</p>
          <p className="text-orange-200/70 text-sm mb-10">Skyline Customs &mdash; Chantilly, VA &middot; {PHONE}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href={quoteUrl} data-cta="tint-promo-claim" className={BTN_ON_ORANGE}>LOCK IN YOUR SLOT <ArrowRight className="w-5 h-5" /></a>
            <a href={TEL} className={BTN_ON_ORANGE_OUTLINE}>CALL {PHONE}</a>
          </div>
          <p className="text-black/60 text-xs mt-6 tracking-wide">No catch. Legal, cool, and guaranteed for life.</p>
        </div>
      </section>

      <Footer />

      {/* ================================================================
          STICKY MOBILE CTA BAR
      ================================================================ */}
      <div data-sticky-bar className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#0A0A0A] border-t border-zinc-800 p-3 flex items-center gap-3 shadow-2xl">
        <div className="flex-1 min-w-0 leading-tight">
          <p className="text-[11px] font-bold"><span className="text-white">{tintPriceTxt(REAR)} rear</span><span className="text-zinc-400"> · </span><span className="text-white">{tintPriceTxt(FULL)} full car</span><span className="text-zinc-400"> · </span><span className="text-[#E85D04]">{TINT_OFF_TXT} off</span></p>
          <p className="text-zinc-400 text-[11px] mt-0.5">Ceramic tint special{timeLeftLabel(endDate) ? ` · ${timeLeftLabel(endDate)}` : ""}</p>
        </div>
        <a href={quoteUrl} data-cta="tint-promo-claim" className="cta shrink-0 bg-[#E85D04] text-black font-display text-sm tracking-widest px-4 py-3 hover:bg-orange-600 transition-colors">LOCK IN SLOT</a>
      </div>
      <div className="h-16 md:hidden" aria-hidden="true" />
    </div>
  );
}
