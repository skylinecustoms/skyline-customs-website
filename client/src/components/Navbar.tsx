import { useState, useEffect, useRef } from "react";
import { activeSpecial, upcomingClosure } from "@shared/live";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, ChevronDown, Zap } from "lucide-react";
import { useBooking } from "@/contexts/BookingContext";
import { trpc } from "@/lib/trpc";
import { CERAMIC_OFF_TXT, CERAMIC_PRICE_TXT, CERAMIC_SPECIAL, CERAMIC_WAS_TXT } from "@/lib/ceramicSpecial";
import { TINT_OFF_TXT, TINT_SPECIAL, tintPriceTxt } from "@/lib/tintSpecial";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/videos", label: "Videos" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  // { href: "/pricing", label: "Pricing" }, // temporarily hidden
  { href: "/service-areas", label: "Service Areas" },
  { href: "/contact", label: "Contact" },
];

const serviceLinks: { href: string; label: string; promo?: boolean }[] = [
  { href: "/services/ppf", label: "Full Front PPF" },
  { href: "/full-front-ppf", label: "Full Front PPF Guide" },
  { href: "/services/ceramic-coating", label: "Ceramic Coating" },
  { href: "/ceramic-coating-guide", label: "Ceramic Coating Guide" },
  { href: "/services/window-tinting", label: "Window Tinting" },
  { href: "/ppf-cost", label: "PPF Cost Guide" },
  { href: "/tesla-ppf", label: "Tesla PPF" },
  { href: "/fleet-ppf", label: "Fleet & Dealerships" },
  { href: "/gift-certificates", label: "Gift Certificates" },
  { href: "/financing", label: "Pay Over Time" },
];

/** `hidePromoStrip`: pages that render the full promo block under the nav pass this so the deal is not shown twice. A manual announcement still shows. */
export default function Navbar({ hidePromoStrip = false }: { hidePromoStrip?: boolean } = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [location] = useLocation();
  const { openBooking } = useBooking();
  const servicesRef = useRef<HTMLDivElement>(null);
  const { data: activePromo } = trpc.promo.getActive.useQuery(undefined, {
    staleTime: 60_000,
  });

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
  }, [location]);

  // While the mobile menu is open the page behind it doesn't scroll; the menu does.
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [isOpen]);

  // Derive a short promo label from the title (first word, e.g. "June" from "June Special")
  const promoLabel = activePromo?.title
    ? activePromo.title.split(" ").slice(0, 2).join(" ")
    : "Promo";

  // Strip under the nav row: a manual announcement wins; otherwise the active special (not on the promo page itself).
  const { data: settings } = trpc.site.settings.useQuery();
  // The shop's own words from the portal (Update your site) come first: a closure this week, then the special.
  const closure = upcomingClosure(), special = activeSpecial();
  const day = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const closureText = closure ? `${closure.note || "Closed"}: ${day(closure.from)}${closure.to !== closure.from ? `–${day(closure.to)}` : ""}` : "";
  const manual = closureText || special?.text || (settings?.announcementActive === "1" && settings.announcement ? settings.announcement : null);
  const stripTagline = (activePromo?.tagline ?? "Full Front PPF + Free Ceramic Coating").replace(/\s*[—-]\s*Spots Are Limited\.?$/i, "");
  const showPromoStrip = !manual && !hidePromoStrip && !!activePromo?.title && location !== "/promo";
  // Phone layout: two short lines built from the tagline ("Full Front PPF + a Free Ceramic Coating on Your Whole Car").
  const condense = (part: string) =>
    part.replace(/^a\s+/i, "").replace(/\s+on your whole car$/i, "").replace(/^shot at free\s+/i, "Win ").replace(/free ceramic coating/i, "Free Ceramic").trim();
  const stripParts = stripTagline.split(/\s+\+\s+/).map(condense);
  const stripPrice = activePromo?.price ? `$${Number(activePromo.price).toLocaleString("en-US")}` : "";
  const promoSpotsLeft = (activePromo?.totalSlots ?? 0) - (activePromo?.slots?.length ?? 0);
  // The two specials at the top of the Services menu, the same cards the quote form opens with.
  const menuSpecials = [
    ...(activePromo?.title && stripPrice && promoSpotsLeft > 0 ? [{ href: "/promo", cta: "nav-special-ppf", title: activePromo.title, line: `${stripPrice}: ${stripTagline}`, badge: "Limited slots" }] : []),
    { href: "/promo-ceramic", cta: "nav-special-ceramic", title: CERAMIC_SPECIAL.title, line: `${CERAMIC_PRICE_TXT} ${CERAMIC_SPECIAL.brand} ceramic coating, was ${CERAMIC_WAS_TXT}`, badge: `${CERAMIC_OFF_TXT} off` },
    { href: "/promo-tint", cta: "nav-special-tint", title: TINT_SPECIAL.title, line: `Ceramic tint: ${TINT_SPECIAL.packages[0].short} ${tintPriceTxt(TINT_SPECIAL.packages[0])}, ${TINT_SPECIAL.packages[1].short.toLowerCase()} ${tintPriceTxt(TINT_SPECIAL.packages[1])}`, badge: `${TINT_OFF_TXT} off` },
  ];
  const phoneLine1 = [activePromo?.title, stripPrice, stripParts[2]].filter(Boolean).join(" · ");
  const phoneLine2 = `${stripParts.slice(0, 2).join(" + ")} · Claim my spot →`;

  return (
    <>
    <nav
      aria-label="Main navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isOpen ? "flex flex-col max-h-[100dvh]" : ""} ${
        scrolled
          ? "bg-[oklch(0.10_0.005_285)]/95 backdrop-blur-sm shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <img
              src="/images/skyline-logo.webp"
              alt="Skyline Customs: full front PPF, ceramic coating, and window tint in Chantilly, VA"
              width={108}
              height={120}
              className="h-10 w-auto object-contain"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl text-[oklch(0.96_0.008_85)] tracking-wider">
                SKYLINE
              </span>
              <span className="font-mono-brand text-[10px] text-brand-orange tracking-[0.2em] uppercase">
                Customs
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-4 2xl:gap-7">
            {navLinks.map((link) =>
              link.label === "Services" ? (
                <div key={link.href} className="relative" ref={servicesRef}>
                  <button
                    onClick={() => setServicesOpen(!servicesOpen)}
                    className={`nav-link relative font-display text-sm 2xl:text-base tracking-wider group flex items-center gap-1 ${
                      location.startsWith("/services")
                        ? "text-brand-orange"
                        : "text-[oklch(0.75_0.008_85)]"
                    }`}
                  >
                    Services
                    <ChevronDown size={14} className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} />
                    <span className={`absolute -bottom-1 left-0 h-[2px] bg-brand-orange transition-all duration-300 ${location.startsWith("/services") ? "w-full" : "w-0 group-hover:w-full"}`} />
                  </button>
                  {servicesOpen && (
                    <div className="squircle overflow-hidden absolute top-full left-0 mt-2 w-80 bg-[#111] border border-zinc-800 shadow-2xl z-50">
                      <p className="px-4 pt-3 pb-1 text-[10px] font-bold tracking-[0.3em] uppercase text-[#E85D04]">This month&apos;s specials</p>
                      {menuSpecials.map((sp) => (
                        <Link
                          key={sp.href}
                          href={sp.href}
                          data-cta={sp.cta}
                          onClick={() => setServicesOpen(false)}
                          className="group/sp flex items-start justify-between gap-3 mx-3 mb-2 px-3 py-2.5 border border-[#E85D04]/60 bg-[#1a0a00] hover:bg-[#E85D04] transition-colors"
                        >
                          <span className="min-w-0">
                            <span className="flex items-center gap-1.5 text-xs font-display tracking-widest uppercase text-[#E85D04] group-hover/sp:text-black"><Zap size={12} className="fill-current" /> {sp.title}</span>
                            <span className="block text-sm text-white group-hover/sp:text-black leading-snug mt-0.5">{sp.line}</span>
                          </span>
                          <span className="shrink-0 text-[10px] font-bold tracking-widest uppercase text-black bg-[#E85D04] group-hover/sp:bg-black group-hover/sp:text-[#E85D04] px-1.5 py-0.5 rounded-sm whitespace-nowrap">{sp.badge}</span>
                        </Link>
                      ))}
                      <div className="border-b border-zinc-800" />
                      <Link
                        href="/services"
                        onClick={() => setServicesOpen(false)}
                        className="block px-4 py-3 text-xs font-bold tracking-widest uppercase text-zinc-400 hover:text-[#E85D04] border-b border-zinc-800 transition-colors"
                      >
                        All Services
                      </Link>
                      {serviceLinks.map((sl) => (
                        <Link
                          key={sl.href}
                          href={sl.href}
                          onClick={() => setServicesOpen(false)}
                          className={`flex items-center justify-between gap-3 px-4 py-3 text-sm font-display tracking-wide transition-colors hover:bg-[#1a0a00] hover:text-[#E85D04] ${
                            location === sl.href ? "text-[#E85D04] bg-[#1a0a00]" : "text-zinc-300"
                          }`}
                        >
                          {sl.label}
                          {sl.promo && <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-widest uppercase text-black bg-[#E85D04] px-1.5 py-0.5 rounded-sm"><Zap size={10} className="fill-current" /> Special</span>}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link relative font-display text-sm 2xl:text-base tracking-wider group ${
                    location === link.href
                      ? "text-brand-orange"
                      : "text-[oklch(0.75_0.008_85)]"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] bg-brand-orange transition-all duration-300 ${
                      location === link.href ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              )
            )}

            {/* Active promo link — only shown when a promo is live */}
            {activePromo && (
              <Link
                href="/promo"
                className={`nav-link relative font-display text-sm 2xl:text-base tracking-wider group flex items-center gap-1.5 whitespace-nowrap ${
                  location === "/promo"
                    ? "text-brand-orange"
                    : "text-brand-orange/80 hover:text-brand-orange"
                }`}
              >
                <Zap size={13} className="fill-brand-orange text-brand-orange" />
                <span className="2xl:hidden">Special</span>
                <span className="hidden 2xl:inline">{promoLabel}</span>
                <span className={`absolute -bottom-1 left-0 h-[2px] bg-brand-orange transition-all duration-300 ${
                  location === "/promo" ? "w-full" : "w-0 group-hover:w-full"
                }`} />
              </Link>
            )}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            {/* Phone (click to call) */}
            <div className="hidden lg:flex items-center">
              <div className="flex flex-col items-end leading-none gap-0.5">
                <span className="block font-mono-brand text-[10px] text-[oklch(0.66_0.008_285)] uppercase tracking-widest">
                  Call Us
                </span>
                <a
                  href="tel:+17037754383"
                  className="flex items-center gap-1.5 text-[oklch(0.90_0.008_85)] font-mono-brand text-sm hover:text-brand-orange transition-colors whitespace-nowrap"
                >
                  <Phone size={13} className="text-brand-orange" />
                  (703) 775-4383
                </a>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-[oklch(0.96_0.008_85)] p-1"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Announcement / this month's special: part of the fixed header so it sits under the nav on every page */}
      {(manual || showPromoStrip) && (
        <div className="bg-brand-orange text-black">
          <div className="container">
            {manual ? (
              <p className="h-7 flex items-center justify-center text-center text-xs font-semibold truncate">{manual}</p>
            ) : (
              <Link href="/promo" data-cta="header-promo" className="flex items-center justify-center gap-2 h-10 sm:h-7 text-[11px] sm:text-xs font-semibold hover:underline underline-offset-2">
                <Zap size={12} className="shrink-0 fill-current" />
                {/* Phones: two fixed short lines (40px strip). Larger screens: one line (28px strip). */}
                <span className="sm:hidden text-center leading-[14px] min-w-0">
                  <span className="block truncate"><span className="font-bold uppercase">{phoneLine1}</span></span>
                  <span className="block truncate">{phoneLine2}</span>
                </span>
                <span className="hidden sm:inline truncate">
                  <span className="font-bold tracking-wide uppercase">{activePromo!.title}:</span> {stripTagline}
                  {activePromo!.endDate && <span> · Ends {activePromo!.endDate}</span>}
                </span>
                <span className="hidden sm:inline shrink-0 font-bold whitespace-nowrap">Claim my spot &rarr;</span>
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isOpen && (
        // Taller than a short phone with the promo strip on top: the panel scrolls inside the screen instead of
        // running off the bottom (Service Areas, Contact and the phone number were out of reach on 667px phones).
        <div className="lg:hidden min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[oklch(0.12_0.005_285)] border-t border-[oklch(0.25_0.006_285)]">
          <div className="container py-6 flex flex-col gap-4">
            {navLinks.map((link) =>
              link.label === "Services" ? (
                <div key={link.href}>
                  <Link
                    href="/services"
                    className={`font-display text-2xl tracking-wider block mb-2 ${
                      location === "/services" ? "text-brand-orange" : "text-[oklch(0.75_0.008_85)]"
                    }`}
                  >
                    Services
                  </Link>
                  <div className="pl-4 flex flex-col gap-2 border-l border-zinc-800">
                    {menuSpecials.map((sp) => (
                      <Link key={sp.href} href={sp.href} data-cta={sp.cta} onClick={() => setIsOpen(false)} className="block border border-[#E85D04]/60 bg-[#1a0a00] px-3 py-2.5 mb-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-1.5 font-display text-sm tracking-widest uppercase text-[#E85D04]"><Zap size={12} className="fill-current" /> {sp.title}</span>
                          <span className="text-[10px] font-bold tracking-widest uppercase text-black bg-[#E85D04] px-1.5 py-0.5 rounded-sm whitespace-nowrap">{sp.badge}</span>
                        </span>
                        <span className="block text-sm text-zinc-200 leading-snug mt-1">{sp.line}</span>
                      </Link>
                    ))}
                    {serviceLinks.map((sl) => (
                      <Link
                        key={sl.href}
                        href={sl.href}
                        className={`font-display text-base tracking-wide flex items-center gap-2 ${
                          location === sl.href ? "text-[#E85D04]" : "text-zinc-400 hover:text-zinc-300"
                        }`}
                      >
                        {sl.label}
                        {sl.promo && <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-widest uppercase text-black bg-[#E85D04] px-1.5 py-0.5 rounded-sm"><Zap size={10} className="fill-current" /> Special</span>}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
              <Link
                key={link.href}
                href={link.href}
                className={`font-display text-2xl tracking-wider ${
                  location === link.href
                    ? "text-brand-orange"
                    : "text-[oklch(0.75_0.008_85)]"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Active promo link — mobile */}
            {activePromo && (
              <Link
                href="/promo"
                onClick={() => setIsOpen(false)}
                className={`font-display text-2xl tracking-wider flex items-center gap-2 ${
                  location === "/promo" ? "text-brand-orange" : "text-brand-orange/80"
                }`}
              >
                <Zap size={20} className="fill-brand-orange text-brand-orange" />
                {promoLabel}
              </Link>
            )}

            <div className="pt-4 border-t border-[oklch(0.25_0.006_285)] flex flex-col gap-3">
              <a
                href="tel:+17037754383"
                className="flex items-center gap-2 text-brand-orange font-mono-brand text-sm"
              >
                <Phone size={14} />
                (703) 775-4383
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
    {/* The nav is fixed, so the strip under it would sit on top of the page. This spacer, the strip's height,
        moves every page's content down by the same amount whenever the strip shows. */}
    {(manual || showPromoStrip) && <div aria-hidden="true" className={manual ? "h-7" : "h-10 sm:h-7"} />}
    </>
  );
}
