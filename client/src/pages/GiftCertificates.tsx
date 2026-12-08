/**
 * /gift-certificates: a gift certificate for full front PPF, a ceramic coating,
 * or window tint, requested through the shared lead endpoint (formId "gift").
 * No prices on the page: the buyer names the service or an amount and the shop
 * confirms by text. Built for the December gift searches; useful year round.
 */
import { Link } from "wouter";
import { ArrowRight, CheckCircle, Gift, MessageSquare, Phone, Shield, Sparkles, Sun } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import GiftForm from "@/components/GiftForm";
import Testimonials from "@/components/Testimonials";
import { FaqAccordion } from "@/pages/JuneSpecial";
import { reviewsPlus } from "@shared/live";

const BASE_URL = "https://www.skylinecustomshop.com";

const FAQS = [
  { q: "How does a gift certificate work?", a: "Tell us who it is for and what you want to give, a full service or a dollar amount. We text you to confirm the amount and take payment by card, Zelle, or in person, then send the certificate by email, straight to them on a date you pick, or as a printed certificate you collect in Chantilly. They book whenever they are ready and the certificate comes off their total." },
  { q: "Do I need to know their car?", a: "No. A certificate for a service or an amount works on any car. If you do know the year, make, and model we can quote the exact service so the certificate covers all of it, with nothing left for them to pay." },
  { q: "How long is it good for?", a: "Twelve months from the date we issue it, and we will honor it after that if they just missed the window. It never has to be used all at once: anything left over stays on file." },
  { q: "Can they put it toward something else?", a: "Yes. A certificate for a tint package can go toward a coating or film instead. It is a credit with the shop, not a specific job." },
  { q: "Can I add to it, or combine it with this month's special?", a: "Both. A certificate can be any amount, and it applies on top of whatever special is running when they book." },
  { q: "How fast can I get it?", a: "Email certificates go out the same business day once payment clears, usually within the hour. Printed certificates are ready for pickup the next business day at 4215 Walney Rd." },
];

export default function GiftCertificates() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <SEO
        title="Gift Certificates for PPF, Ceramic Coating & Window Tint | Skyline Customs"
        description="Give full front paint protection film, a ceramic coating, or window tint from Skyline Customs in Chantilly, VA. Any service or amount, emailed the same day, good for 12 months. Request one online."
        canonical={`${BASE_URL}/gift-certificates`}
        jsonLd={[
          { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": FAQS.map((f) => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })) },
        ]}
      />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-14 bg-[#0A0A0A]">
          <div className="container max-w-5xl">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Gift Certificates" }]} className="mb-6" />
            <p className="text-[#E85D04] text-xs font-bold tracking-[0.3em] uppercase mb-3">Gift certificates · Chantilly, VA</p>
            <h1 className="font-['Bebas_Neue',sans-serif] text-5xl md:text-7xl lg:text-8xl text-white leading-none mb-6">GIVE THE GIFT<br /><span className="text-[#E85D04]">OF PROTECTION</span></h1>
            <p className="text-zinc-300 text-lg leading-relaxed max-w-3xl mb-4">A new car, a first car, or the car they have babied for years: paint protection film, a ceramic coating, or ceramic window tint is the gift that is still working next winter. Pick a service or an amount, and we handle the rest.</p>
            <p className="text-zinc-300 text-lg leading-relaxed max-w-3xl">Certificates are emailed the same business day, good for twelve months, and usable on any car and any service. {reviewsPlus()} five-star Google reviews say the work holds up.</p>
            <div className="flex flex-wrap gap-3 mt-8">
              <a href="#gift-form" className="cta bg-[#E85D04] hover:bg-[#d14e00] text-black font-bold tracking-widest uppercase px-8 py-4 transition-colors inline-flex items-center gap-2">Request a gift certificate <ArrowRight className="w-4 h-4" /></a>
              <a href="sms:+17037754383?&body=Hi%20Skyline%20Customs%2C%20I%27d%20like%20a%20gift%20certificate%20for%20" className="cta cta-alt border border-zinc-700 hover:border-[#E85D04] text-white font-bold tracking-widest uppercase px-8 py-4 inline-flex items-center gap-2"><MessageSquare className="w-4 h-4 text-[#E85D04]" /> Text us instead</a>
            </div>
          </div>
        </section>

        {/* What to give */}
        <section className="py-16 bg-[#0D0D0D] border-t border-zinc-800">
          <div className="container max-w-5xl">
            <p className="text-[#E85D04] text-xs font-bold tracking-[0.3em] uppercase mb-3">What to give</p>
            <h2 className="font-['Bebas_Neue',sans-serif] text-4xl md:text-5xl text-white mb-8">THREE GIFTS THAT OUTLAST THE HOLIDAYS</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { icon: Shield, title: "Full Front PPF", sub: "For the new car", body: "Hood, bumper, fenders, mirrors, and headlights in self-healing PURE PPF Crystal Series with a 12-year warranty. The one gift that stops rock chips. Best given before the first salted drive.", href: "/services/ppf" },
                { icon: Sparkles, title: "Ceramic Coating", sub: "For the one who hates washing", body: "System X Max G+ on every painted panel, 10-year registered warranty. Brine, bugs, and road film rinse off at a touchless wash and the gloss stays.", href: "/services/ceramic-coating" },
                { icon: Sun, title: "Ceramic Window Tint", sub: "For the commuter", body: "GeoShield ceramic film, metered to Virginia law, lifetime warranty. Cooler cabin, less glare on I-66 at sunset, no faded dashboard.", href: "/services/window-tinting" },
              ].map(({ icon: Icon, title, sub, body, href }) => (
                <div key={title} className="border border-zinc-800 bg-[#0A0A0A] p-6">
                  <Icon className="w-8 h-8 text-[#E85D04] mb-4" />
                  <p className="text-[#E85D04] text-xs font-bold tracking-widest uppercase">{sub}</p>
                  <h3 className="font-['Bebas_Neue',sans-serif] text-3xl text-white mt-1 mb-3">{title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-4">{body}</p>
                  <Link href={href} className="text-[#E85D04] text-sm font-bold tracking-widest uppercase underline underline-offset-2 decoration-1 hover:decoration-2">About this service</Link>
                </div>
              ))}
            </div>
            <p className="text-zinc-400 text-sm mt-6">Not sure which? Give an amount. It works on any service, and we help them pick when they book.</p>
          </div>
        </section>

        {/* How it works */}
        <section className="py-16 bg-[#0A0A0A] border-t border-zinc-800">
          <div className="container max-w-5xl">
            <p className="text-[#E85D04] text-xs font-bold tracking-[0.3em] uppercase mb-3">How it works</p>
            <h2 className="font-['Bebas_Neue',sans-serif] text-4xl md:text-5xl text-white mb-8">THREE STEPS, SAME DAY</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-800">
              {[
                { n: "01", t: "Tell us who and what", b: "Their name, the gift (a service or an amount), and how you want it delivered. Sixty seconds on the form below." },
                { n: "02", t: "We confirm by text", b: "We text you the amount and take payment by card, Zelle, or in person. Nothing is charged until you say yes." },
                { n: "03", t: "They book when ready", b: "The certificate goes out by email, to them on your date, or printed for pickup. They call or book online and it comes off the total." },
              ].map(({ n, t, b }) => (
                <div key={n} className="bg-[#0D0D0D] p-8">
                  <p className="font-['Bebas_Neue',sans-serif] text-5xl text-[#E85D04] mb-3">{n}</p>
                  <h3 className="font-['Bebas_Neue',sans-serif] text-2xl text-white mb-2">{t}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{b}</p>
                </div>
              ))}
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8 text-sm text-zinc-300">
              {["Good for 12 months, on any car", "Any amount, or a whole service", "Usable on top of this month's special", "Emailed the same business day"].map((t) => (
                <li key={t} className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-[#E85D04] mt-0.5 shrink-0" />{t}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Form */}
        <section id="gift-form" className="py-16 md:py-24 bg-[#140C07] border-y border-[#E85D04]/30 scroll-mt-20">
          <div className="container max-w-5xl">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-2">
                <Gift className="w-10 h-10 text-[#E85D04] mb-4" strokeWidth={1.75} />
                <h2 className="font-['Bebas_Neue',sans-serif] text-4xl md:text-5xl text-white leading-none mb-4">REQUEST A<br /><span className="text-[#E85D04]">GIFT CERTIFICATE</span></h2>
                <p className="text-zinc-300 leading-relaxed mb-6">Fill this in and we text you within the hour during business hours to confirm. Prefer to talk? Call <a href="tel:+17037754383" className="text-[#E85D04] underline underline-offset-2">(703) 775-4383</a>.</p>
                <p className="text-zinc-400 text-sm leading-relaxed">Skyline Customs, 4215 Walney Rd Suite 1A &amp; B, Chantilly, VA 20151. Monday to Friday, 9 AM to 6 PM.</p>
              </div>
              <div className="lg:col-span-3"><GiftForm /></div>
            </div>
          </div>
        </section>

        <Testimonials title="WHAT THEY'LL BE GETTING" />

        {/* FAQ */}
        <section className="py-16 bg-[#0A0A0A] border-t border-zinc-800">
          <div className="container max-w-3xl">
            <p className="text-[#E85D04] text-xs font-bold tracking-[0.3em] uppercase mb-3">Questions</p>
            <h2 className="font-['Bebas_Neue',sans-serif] text-4xl md:text-5xl text-white mb-8">GIFT CERTIFICATE FAQ</h2>
            <FaqAccordion items={FAQS} />
            <p className="text-zinc-400 text-sm mt-8 flex items-center gap-2"><Phone className="w-4 h-4 text-[#E85D04]" /> Questions before you buy? <a href="tel:+17037754383" className="text-[#E85D04] underline underline-offset-2">(703) 775-4383</a></p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
