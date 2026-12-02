/**
 * Gift certificate request (/gift-certificates). Same backend as the other
 * forms (trpc.contact.submit, formId "gift"): the buyer lands in GoHighLevel
 * tagged website-contact + website-gift + gift-lead, with who the gift is for,
 * what it covers and how to deliver it in the note, so the shop can send the
 * certificate and the recipient books when they are ready.
 */
import { useState } from "react";
import { ArrowRight, CheckCircle, Phone } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { leadJourney, track, trackLead } from "@/lib/analytics";
import { usePartialLead } from "@/lib/partialLead";
import SmsConsent from "@/components/SmsConsent";

const GIFTS = [
  { value: "PPF", label: "Full front PPF (hood, bumper, fenders, mirrors, headlights)" },
  { value: "Ceramic Coating", label: "Ceramic coating (System X Max G+, 10-year warranty)" },
  { value: "Tints", label: "Ceramic window tint (lifetime warranty)" },
  { value: "Not Sure Yet", label: "A dollar amount they can put toward anything" },
];
const DELIVERY = [
  { value: "email", label: "Email it to me (same business day)" },
  { value: "recipient", label: "Email it straight to them on a date I pick" },
  { value: "pickup", label: "Printed certificate, I pick it up in Chantilly" },
];

export default function GiftForm() {
  const [form, setForm] = useState({ firstName: "", lastName: "", phone: "", email: "", recipient: "", vehicle: "", service: "PPF", amount: "", delivery: "email", sendOn: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  usePartialLead("contact", { firstName: form.firstName, lastName: form.lastName, phone: form.phone, email: form.email, service: form.service }, submitted);

  const submit = trpc.contact.submit.useMutation({
    onSuccess: () => { setSubmitted(true); setErrorMsg(""); trackLead("contact_form", "gift"); },
    onError: (err) => { setErrorMsg("Something went wrong. Call (703) 775-4383, or try again."); track("form_error", { form_id: "gift", error_message: String(err?.message ?? err).slice(0, 100) }); },
  });

  const set = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm((p) => ({ ...p, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    const journey = await leadJourney();
    const gift = GIFTS.find((g) => g.value === form.service)?.label ?? form.service;
    const delivery = DELIVERY.find((d) => d.value === form.delivery)?.label ?? form.delivery;
    const message = [
      `GIFT CERTIFICATE REQUEST`,
      `For: ${form.recipient.trim() || "(not given)"}${form.vehicle.trim() ? ` — drives a ${form.vehicle.trim()}` : ""}`,
      `Gift: ${gift}${form.amount.trim() ? ` — ${form.amount.trim()}` : ""}`,
      `Delivery: ${delivery}${form.sendOn ? ` on ${form.sendOn}` : ""}`,
      form.message.trim() ? `Message on the certificate: "${form.message.trim()}"` : "",
    ].filter(Boolean).join("\n");
    submit.mutate({
      firstName: form.firstName, lastName: form.lastName, email: form.email, phone: form.phone || undefined,
      service: form.service, message, formId: "gift", journey,
    });
  };

  const input = "w-full bg-[#111] border border-zinc-700 text-zinc-100 px-4 py-3 text-sm focus:outline-none focus:border-[#E85D04] transition-colors placeholder:text-zinc-500";
  const label = "block text-xs font-bold tracking-[0.2em] uppercase text-[#E85D04] mb-2";

  if (submitted) {
    return (
      <div className="border border-emerald-800 bg-emerald-900/20 p-8 text-center">
        <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
        <h3 className="font-display text-3xl text-white tracking-wide mb-2">GOT IT</h3>
        <p className="text-zinc-300 text-sm leading-relaxed max-w-md mx-auto">We will text you within the hour during business hours to confirm the amount and how you want to pay, then send the certificate the way you chose. Nothing is charged until you confirm.</p>
        <a href="tel:+17037754383" className="inline-flex items-center gap-2 mt-6 text-[#E85D04] font-bold tracking-widest uppercase text-sm underline underline-offset-2 decoration-1 hover:decoration-2"><Phone className="w-4 h-4" /> In a hurry? (703) 775-4383</a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} data-form="gift" className="border border-zinc-800 bg-[#0D0D0D] p-6 md:p-8 space-y-5">
      <div>
        <p className="text-white font-semibold text-sm tracking-widest uppercase mb-3">Who is it for?</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div><label className={label} htmlFor="gift-recipient">Their name *</label><input id="gift-recipient" type="text" required value={form.recipient} onChange={set("recipient")} className={input} placeholder="Sam" /></div>
          <div><label className={label} htmlFor="gift-vehicle">Their car (optional)</label><input id="gift-vehicle" type="text" value={form.vehicle} onChange={set("vehicle")} className={input} placeholder="2025 Tesla Model Y" /></div>
        </div>
      </div>
      <div>
        <label className={label} htmlFor="gift-service">What are you giving? *</label>
        <select id="gift-service" value={form.service} onChange={set("service")} className={input}>
          {GIFTS.map((g) => <option key={g.value} value={g.value}>{g.label}</option>)}
        </select>
      </div>
      <div><label className={label} htmlFor="gift-amount">Amount (optional)</label><input id="gift-amount" type="text" inputMode="numeric" value={form.amount} onChange={set("amount")} className={input} placeholder="Leave blank for the full service and we will confirm the price with you" /></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={label} htmlFor="gift-delivery">How should we deliver it? *</label>
          <select id="gift-delivery" value={form.delivery} onChange={set("delivery")} className={input}>
            {DELIVERY.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
          </select>
        </div>
        {form.delivery === "recipient" && (
          <div><label className={label} htmlFor="gift-sendon">Send it on</label><input id="gift-sendon" type="date" value={form.sendOn} onChange={set("sendOn")} className={input} /></div>
        )}
      </div>
      <div><label className={label} htmlFor="gift-message">Message on the certificate (optional)</label><textarea id="gift-message" value={form.message} onChange={set("message")} rows={2} className={`${input} resize-none`} placeholder="Merry Christmas, Sam. Protect the new car. Love, Dad" /></div>
      <div className="border-t border-zinc-800 pt-5">
        <p className="text-white font-semibold text-sm tracking-widest uppercase mb-3">Your details</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div><label className={label} htmlFor="gift-first">First name *</label><input id="gift-first" type="text" required autoComplete="given-name" value={form.firstName} onChange={set("firstName")} className={input} placeholder="Dana" /></div>
          <div><label className={label} htmlFor="gift-last">Last name *</label><input id="gift-last" type="text" required autoComplete="family-name" value={form.lastName} onChange={set("lastName")} className={input} placeholder="Lee" /></div>
          <div><label className={label} htmlFor="gift-phone">Mobile *</label><input id="gift-phone" type="tel" required autoComplete="tel" value={form.phone} onChange={set("phone")} className={input} placeholder="(703) 000-0000" /></div>
          <div><label className={label} htmlFor="gift-email">Email *</label><input id="gift-email" type="email" required autoComplete="email" value={form.email} onChange={set("email")} className={input} placeholder="dana@example.com" /></div>
        </div>
      </div>
      {errorMsg && <p className="text-red-400 text-sm" role="alert">{errorMsg}</p>}
      <button type="submit" disabled={submit.isPending} data-cta="gift-submit" className="cta w-full inline-flex items-center justify-center gap-2 bg-[#E85D04] text-black font-display text-xl tracking-[0.1em] uppercase px-6 py-4 hover:bg-orange-600 transition-colors disabled:opacity-60">
        {submit.isPending ? "SENDING..." : "REQUEST MY GIFT CERTIFICATE"} <ArrowRight className="w-5 h-5" />
      </button>
      <p className="text-zinc-400 text-xs text-center leading-relaxed">Nothing is charged online. We confirm the amount by text, you pay by card, Zelle, or in person, and the certificate goes out the same business day.</p>
      <SmsConsent />
    </form>
  );
}
