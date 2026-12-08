/**
 * /financing: how paying over time works at Skyline Customs. Every promo
 * mentions Klarna, Afterpay, and Affirm; this is the page that explains it
 * before someone commits, and the page for "ppf financing" and "pay monthly"
 * searches. No prices: the plans split whatever the quote is.
 */
import { Link } from "wouter";
import { ArrowRight, CheckCircle, CreditCard, Phone, Shield, Wallet } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuoteSection from "@/components/QuoteSection";
import { FaqAccordion } from "@/pages/JuneSpecial";

const BASE_URL = "https://www.skylinecustomshop.com";

const PROVIDERS = [
  { name: "Klarna", how: "Pay in 4 interest-free payments every two weeks, or longer monthly plans on bigger totals. Decision in seconds in the Klarna app at checkout." },
  { name: "Afterpay", how: "Four interest-free payments, the first at pickup and the rest every two weeks. No interest when you pay on time." },
  { name: "Affirm", how: "Monthly plans from 3 to 12 months. Affirm shows you the exact monthly amount and any interest up front, before you agree to anything." },
];

const FAQS = [
  { q: "Which services can I pay over time?", a: "All of them: full front PPF, ceramic coating, window tint, and the monthly specials. The plan splits whatever your quote comes to." },
  { q: "When do I pay?", a: "Nothing is due when you request a quote. Once you approve the price and the date, a fully refundable 20% deposit holds your slot and comes off the total. The balance is due at pickup, after you walk the car with us under the lights, and that is the amount you can split with Klarna, Afterpay, or Affirm." },
  { q: "Does it affect my credit?", a: "Applying with any of the three is a soft check that does not affect your score. Each provider makes its own decision in about a minute; we never see your details." },
  { q: "Is there interest?", a: "Pay-in-4 plans with Klarna and Afterpay are interest-free when you pay on time. Affirm's longer monthly plans may carry interest, and Affirm shows the rate and the total before you accept, with no hidden fees and no penalties for paying early." },
  { q: "Can I use it with this month's special?", a: "Yes. The special sets the price; the plan splits it. Most people on the PPF special pay the deposit by card and split the balance at pickup." },
  { q: "How do I actually do it at the shop?", a: "At pickup, tell us which provider you want. You scan a code or open the app, get the decision on your phone, and the balance is paid. It takes about two minutes." },
];

export default function Financing() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <SEO
        title="Pay Over Time for PPF, Ceramic Coating & Tint | Klarna, Afterpay, Affirm"
        description="Split your paint protection film, ceramic coating, or window tint into payments with Klarna, Afterpay, or Affirm at Skyline Customs in Chantilly, VA. Refundable 20% deposit, balance at pickup, soft credit check."
        canonical={`${BASE_URL}/financing`}
        jsonLd={[
          { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": FAQS.map((f) => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })) },
        ]}
      />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-14 bg-[#0A0A0A]">
          <div className="container max-w-5xl">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Pay Over Time" }]} className="mb-6" />
            <p className="text-[#E85D04] text-xs font-bold tracking-[0.3em] uppercase mb-3">Financing · Chantilly, VA</p>
            <h1 className="font-['Bebas_Neue',sans-serif] text-5xl md:text-7xl lg:text-8xl text-white leading-none mb-6">PROTECT THE CAR NOW.<br /><span className="text-[#E85D04]">PAY OVER TIME.</span></h1>
            <p className="text-zinc-300 text-lg leading-relaxed max-w-3xl mb-4">Rock chips do not wait for payday. Every service at Skyline Customs, full front PPF, ceramic coating, and window tint, can be split into payments with Klarna, Afterpay, or Affirm at pickup, with a decision on your phone in about a minute.</p>
            <p className="text-zinc-300 text-lg leading-relaxed max-w-3xl">Nothing is due to get a quote. A refundable 20% deposit holds your date once you approve the price, and the balance is what you split.</p>
            <div className="flex flex-wrap gap-3 mt-8">
              <a href="#get-quote" className="cta bg-[#E85D04] hover:bg-[#d14e00] text-black font-bold tracking-widest uppercase px-8 py-4 transition-colors inline-flex items-center gap-2">Get my exact price <ArrowRight className="w-4 h-4" /></a>
              <a href="tel:+17037754383" className="cta cta-alt border border-zinc-700 hover:border-[#E85D04] text-white font-bold tracking-widest uppercase px-8 py-4 inline-flex items-center gap-2"><Phone className="w-4 h-4 text-[#E85D04]" /> (703) 775-4383</a>
            </div>
          </div>
        </section>

        {/* Providers */}
        <section className="py-16 bg-[#0D0D0D] border-t border-zinc-800">
          <div className="container max-w-5xl">
            <p className="text-[#E85D04] text-xs font-bold tracking-[0.3em] uppercase mb-3">Three ways to split it</p>
            <h2 className="font-['Bebas_Neue',sans-serif] text-4xl md:text-5xl text-white mb-8">PICK THE PLAN AT PICKUP</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {PROVIDERS.map((p) => (
                <div key={p.name} className="border border-zinc-800 bg-[#0A0A0A] p-6">
                  <CreditCard className="w-8 h-8 text-[#E85D04] mb-4" />
                  <h3 className="font-['Bebas_Neue',sans-serif] text-3xl text-white mb-3">{p.name}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{p.how}</p>
                </div>
              ))}
            </div>
            <p className="text-zinc-500 text-xs mt-6 leading-relaxed">Approval, terms, and any interest are set by the provider you choose, not by Skyline Customs. Each shows its terms before you accept.</p>
          </div>
        </section>

        {/* How it works */}
        <section className="py-16 bg-[#0A0A0A] border-t border-zinc-800">
          <div className="container max-w-5xl">
            <p className="text-[#E85D04] text-xs font-bold tracking-[0.3em] uppercase mb-3">How it works</p>
            <h2 className="font-['Bebas_Neue',sans-serif] text-4xl md:text-5xl text-white mb-8">FROM QUOTE TO PICKUP</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-zinc-800">
              {[
                { n: "01", t: "Get your exact price", b: "Year, make, and model in, exact price out, usually within the hour. Nothing to pay." },
                { n: "02", t: "Approve and hold your date", b: "A fully refundable 20% deposit locks the slot and comes off the total." },
                { n: "03", t: "We do the work", b: "One day for full front PPF or tint, two with a coating. You walk every panel before paying." },
                { n: "04", t: "Split the balance", b: "Klarna, Afterpay, or Affirm on your phone at pickup. About two minutes." },
              ].map(({ n, t, b }) => (
                <div key={n} className="bg-[#0D0D0D] p-6 md:p-8">
                  <p className="font-['Bebas_Neue',sans-serif] text-5xl text-[#E85D04] mb-3">{n}</p>
                  <h3 className="font-['Bebas_Neue',sans-serif] text-2xl text-white mb-2">{t}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{b}</p>
                </div>
              ))}
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8 text-sm text-zinc-300">
              {["Soft credit check only", "Works on every service and every special", "Deposit fully refundable at any time", "Pay early with no penalty"].map((t) => (
                <li key={t} className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-[#E85D04] mt-0.5 shrink-0" />{t}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Why now */}
        <section className="py-16 bg-[#0D0D0D] border-t border-zinc-800">
          <div className="container max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <Wallet className="w-10 h-10 text-[#E85D04] mb-4" strokeWidth={1.75} />
              <h2 className="font-['Bebas_Neue',sans-serif] text-4xl md:text-5xl text-white mb-4">WHY NOT WAIT UNTIL SPRING?</h2>
              <p className="text-zinc-400 leading-relaxed mb-4">Because the chips that collect over a Northern Virginia winter cannot be hidden by film later, and a repaint of a hood and bumper costs more than the film that would have stopped it. Splitting the payment means the car is protected before the first brined drive, not after.</p>
              <p className="text-zinc-400 leading-relaxed">See <Link href="/promo" className="text-[#E85D04] underline underline-offset-2">this month's special</Link> for the best price on full front film, and <Link href="/ppf-cost" className="text-[#E85D04] underline underline-offset-2">what sets a PPF quote</Link> if you want to understand the number first.</p>
            </div>
            <div className="border border-zinc-800 bg-[#0A0A0A] p-8">
              <Shield className="w-8 h-8 text-[#E85D04] mb-4" />
              <p className="text-white font-semibold mb-2">Same warranty, same work</p>
              <p className="text-zinc-400 text-sm leading-relaxed">Paying over time changes nothing about the job: the PURE PPF 12-year film warranty, the System X 10-year coating warranty, and the lifetime tint warranty all register to your car the same way.</p>
            </div>
          </div>
        </section>

        <QuoteSection heading="GET YOUR EXACT PRICE" text="Send the year, make, and model. We reply with the exact price for your car, usually within the hour, and you decide how to pay at pickup." dataForm="quote-service" eyebrow="Free quote" />

        {/* FAQ */}
        <section className="py-16 bg-[#0A0A0A] border-t border-zinc-800">
          <div className="container max-w-3xl">
            <p className="text-[#E85D04] text-xs font-bold tracking-[0.3em] uppercase mb-3">Questions</p>
            <h2 className="font-['Bebas_Neue',sans-serif] text-4xl md:text-5xl text-white mb-8">PAYING OVER TIME, ANSWERED</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
