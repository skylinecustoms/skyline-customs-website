/**
 * "Text me the legal tint chart": a phone number in, the Virginia tint-by-window
 * chart out by text (trpc.contact.textTintChart sends it through GHL, creates
 * the contact tagged website-tint-chart + tint lead, and alerts the owners).
 * Sits in the tint law article, which gets more search traffic than any other
 * page, and on the tint service page.
 */
import { useState } from "react";
import { ArrowRight, CheckCircle, MessageSquare } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { track, trackLead } from "@/lib/analytics";
import { isValidPhone } from "@/lib/partialLead";
import SmsConsent from "@/components/SmsConsent";

export default function TintChartMagnet({ compact = false }: { compact?: boolean }) {
  const [phone, setPhone] = useState("");
  const [firstName, setFirstName] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const send = trpc.contact.textTintChart.useMutation({
    onSuccess: () => { setDone(true); trackLead("contact_form", "tint-chart"); },
    onError: () => setError("That did not go through. Text TINT to (703) 775-4383 and we will send it by hand."),
  });

  if (done) {
    return (
      <div className="my-8 border border-emerald-800 bg-emerald-900/20 p-6 text-center">
        <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
        <p className="text-white font-semibold">Sent. Check your messages.</p>
        <p className="text-zinc-400 text-sm mt-1">Reply to that text with your year, make, and model and we will send the darkest legal shade for each window and the price.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setError("");
        if (!isValidPhone(phone)) { setError("Enter a mobile number so we can text you the chart."); return; }
        track("tint_chart_request", { page: window.location.pathname });
        send.mutate({ phone: phone.trim(), firstName: firstName.trim() || undefined, page: window.location.pathname });
      }}
      data-form="tint-chart"
      className={`my-8 border-2 border-[#E85D04]/60 bg-gradient-to-br from-[#1a0f05] to-[#161616] ${compact ? "p-5" : "p-6 md:p-8"}`}
    >
      <div className="flex items-start gap-4">
        <MessageSquare className="w-8 h-8 text-[#E85D04] shrink-0 mt-1" strokeWidth={1.75} />
        <div className="min-w-0 flex-1">
          <p className="text-[#E85D04] text-xs font-bold tracking-[0.3em] uppercase mb-1">Free</p>
          <p className="text-white text-xl font-semibold leading-snug">Text me the Virginia legal tint chart</p>
          <p className="text-zinc-400 text-sm mt-1 mb-4">The darkest legal shade for every window, as one picture on your phone. Show it to any tint shop or inspection station.</p>
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_1.2fr_auto] gap-3">
            <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} autoComplete="given-name" placeholder="First name (optional)" className="w-full bg-[#111] border border-zinc-700 text-zinc-100 px-4 py-3 text-sm focus:outline-none focus:border-[#E85D04] placeholder:text-zinc-500" />
            <input type="tel" inputMode="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder="Mobile number" className="w-full bg-[#111] border border-zinc-700 text-zinc-100 px-4 py-3 text-sm focus:outline-none focus:border-[#E85D04] placeholder:text-zinc-500" />
            <button type="submit" disabled={send.isPending} data-cta="tint-chart-send" className="cta inline-flex items-center justify-center gap-2 bg-[#E85D04] text-black font-display text-lg tracking-widest uppercase px-6 py-3 hover:bg-orange-600 transition-colors disabled:opacity-60">
              {send.isPending ? "Sending" : "Text it to me"} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          {error && <p className="text-red-400 text-sm mt-3" role="alert">{error}</p>}
          <SmsConsent className="mt-3" />
        </div>
      </div>
    </form>
  );
}
