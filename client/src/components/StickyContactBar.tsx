/**
 * Call · Text · Quote bar pinned to the bottom of the screen, for the pages
 * that have no special of their own to pin there (the tint service page,
 * the PPF service page when no special is running, every blog post).
 *
 * Six in ten visitors are on a phone and only a handful ever reach a phone
 * number on a long page, so the three ways to reach the shop stay one tap
 * away. The bar slides out of the way while the page's own primary button
 * is on screen (pass its element id), and the floating "Text us" button
 * hides while this bar is visible because the bar already has a Text button.
 */
import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, MessageSquare, Phone } from "lucide-react";

const PHONE_TEL = "tel:+17037754383";
const PHONE_TXT = "(703) 775-4383";

const SMS_BODY: Record<string, string> = {
  ppf: "Hi Skyline Customs, I'd like a quote for full front PPF. My car is a ",
  ceramic: "Hi Skyline Customs, I'd like a quote for a ceramic coating. My car is a ",
  tint: "Hi Skyline Customs, I'd like a quote for window tint. My car is a ",
  "": "Hi Skyline Customs, I'd like a quote. My car is a ",
};

interface Props {
  /** Where the Quote button goes: an in-page "#get-quote" or a route. */
  quoteHref: string;
  quoteLabel?: string;
  /** Picks the prefilled text message. */
  service?: "ppf" | "ceramic" | "tint" | "";
  /** One line above the buttons on phones; two on desktop. */
  title: string;
  note?: string;
  /** Element id of the page's own primary button; the bar hides while it is in view. */
  hideWhenVisibleId?: string;
  /** Analytics suffix, e.g. "tint" -> data-cta="tint-sticky-quote". */
  cta: string;
}

export default function StickyContactBar({ quoteHref, quoteLabel = "GET A QUOTE", service = "", title, note, hideWhenVisibleId, cta }: Props) {
  const [heroVisible, setHeroVisible] = useState(Boolean(hideWhenVisibleId));
  useEffect(() => {
    if (!hideWhenVisibleId) return;
    const el = document.getElementById(hideWhenVisibleId);
    if (!el || typeof IntersectionObserver === "undefined") { setHeroVisible(false); return; }
    const io = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [hideWhenVisibleId]);

  const hidden = heroVisible;
  const quoteClass = "cta shrink-0 inline-flex items-center gap-1.5 bg-[#E85D04] text-black font-['Bebas_Neue',sans-serif] text-base md:text-xl tracking-widest px-4 md:px-7 py-3 hover:bg-orange-600 transition-colors whitespace-nowrap";
  const quote = quoteHref.startsWith("#")
    ? <a href={quoteHref} data-cta={`${cta}-sticky-quote`} tabIndex={hidden ? -1 : 0} className={quoteClass}>{quoteLabel} <ArrowRight className="w-4 h-4" /></a>
    : <Link href={quoteHref} data-cta={`${cta}-sticky-quote`} tabIndex={hidden ? -1 : 0} className={quoteClass}>{quoteLabel} <ArrowRight className="w-4 h-4" /></Link>;
  return (
    <>
      <div
        data-sticky-bar
        data-sticky-contact
        className={`fixed bottom-0 left-0 right-0 z-50 bg-[#0A0A0A] border-t border-zinc-800 shadow-2xl transition-transform duration-300 ${hidden ? "translate-y-full" : "translate-y-0"}`}
        aria-hidden={hidden}
      >
        <div className="container max-w-6xl px-3 py-2.5 md:py-3 flex items-center gap-2 md:gap-5">
          <div className="hidden sm:block flex-1 min-w-0 leading-tight">
            <p className="text-white text-sm font-bold truncate">{title}</p>
            {note && <p className="text-zinc-400 text-xs mt-0.5 truncate">{note}</p>}
          </div>
          <a href={PHONE_TEL} data-cta={`${cta}-sticky-call`} tabIndex={hidden ? -1 : 0} className="inline-flex items-center gap-2 border border-zinc-700 hover:border-[#E85D04] text-white text-sm font-semibold px-3 md:px-4 py-3 whitespace-nowrap transition-colors">
            <Phone className="w-4 h-4 text-[#E85D04]" /> <span className="sm:hidden">Call</span><span className="hidden sm:inline">{PHONE_TXT}</span>
          </a>
          <a href={`sms:+17037754383?&body=${encodeURIComponent(SMS_BODY[service] ?? SMS_BODY[""])}`} data-cta={`${cta}-sticky-text`} tabIndex={hidden ? -1 : 0} className="inline-flex items-center gap-2 border border-zinc-700 hover:border-[#E85D04] text-white text-sm font-semibold px-3 md:px-4 py-3 whitespace-nowrap transition-colors">
            <MessageSquare className="w-4 h-4 text-[#E85D04]" /> Text
          </a>
          <div className="flex-1 sm:hidden" />
          {quote}
        </div>
      </div>
      <div className="h-16" aria-hidden="true" />
    </>
  );
}
