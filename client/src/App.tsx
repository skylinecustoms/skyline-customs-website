import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Link, Route, Switch, Redirect, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { BookingProvider, useBooking } from "./contexts/BookingContext";
import { lazy, Suspense, useEffect, useState } from "react";
import { trpc } from "@/lib/trpc";
import { X } from "lucide-react";
import { installEngagementTracking, pageViewSent, trackPageView } from "@/lib/analytics";
import { installAliveButtons } from "@/lib/aliveButtons";
import TextUsButton from "@/components/TextUsButton";
import { ES_PAGES } from "@/lib/es";

// ─── Announcement Banner (controlled via Telegram bot /announce command) ─────
function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location]);
  return null;
}

/**
 * GA4 page_view for client-side navigation. Each page's <SEO> reports the view
 * as soon as it mounts with the right title; this is the fallback for pages
 * without one (404, lazy chunks that fail), sent after the route has settled.
 */
function PageViewTracker() {
  const [location] = useLocation();
  useEffect(() => {
    const t = setTimeout(() => { if (!pageViewSent()) trackPageView(); }, 1500);
    return () => clearTimeout(t);
  }, [location]);
  return null;
}
import Home from "./pages/Home";
const Toaster = lazy(() => import("@/components/ui/sonner").then((m) => ({ default: m.Toaster })));
const BookingModal = lazy(() => import("./components/BookingModal"));
const Services = lazy(() => import("./pages/Services"));
const Gallery = lazy(() => import("./pages/Gallery"));
const GalleryJob = lazy(() => import("./pages/GalleryJob"));
const Videos = lazy(() => import("./pages/Videos"));
const Faq = lazy(() => import("./pages/Faq"));
const Reviews = lazy(() => import("./pages/Reviews"));
const TeslaPPF = lazy(() => import("./pages/TeslaPPF"));
const BmwPPF = lazy(() => import("./pages/BmwPPF"));
const PorschePPF = lazy(() => import("./pages/PorschePPF"));
const CorvettePPF = lazy(() => import("./pages/CorvettePPF"));
const RivianPPF = lazy(() => import("./pages/RivianPPF"));
const BroncoPPF = lazy(() => import("./pages/BroncoPPF"));
const PpfVsCeramic = lazy(() => import("./pages/PpfVsCeramic"));
const PpfCost = lazy(() => import("./pages/PpfCost"));
const TintComparison = lazy(() => import("./pages/TintComparison"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const ServicePPF = lazy(() => import("./pages/ServicePPF"));
const ServiceCeramic = lazy(() => import("./pages/ServiceCeramic"));
const ServiceTint = lazy(() => import("./pages/ServiceTint"));
const GetAQuote = lazy(() => import("./pages/GetAQuote"));
const ThankYou = lazy(() => import("./pages/ThankYou"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const SmsTerms = lazy(() => import("./pages/SmsTerms"));
const DriversReport = lazy(() => import("./pages/DriversReport"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const BlogIndex = lazy(() => import("./pages/BlogIndex"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const ServiceAreas = lazy(() => import("./pages/ServiceAreas"));
const JuneSpecial = lazy(() => import("./pages/JuneSpecial"));
const SpanishServicePage = lazy(() => import("./components/SpanishServicePage"));
// Model, body-type, audience, comparison, city × service and past-special pages resolve from the slug
// inside this lazy chunk, so their copy-heavy data modules stay out of the main bundle.
const SlugRouter = lazy(() => import("./components/SlugRouter"));
const EsPromo = lazy(() => import("./pages/EsPromo"));
const FleetPPF = lazy(() => import("./pages/FleetPPF"));
const FullFrontPPF = lazy(() => import("./pages/FullFrontPPF"));
const CeramicGuide = lazy(() => import("./pages/CeramicGuide"));
const ExoticCeramic = lazy(() => import("./pages/ExoticCeramic"));
const CeramicPromo = lazy(() => import("./pages/CeramicPromo"));
const TintPromo = lazy(() => import("./pages/TintPromo"));
const GiftCertificates = lazy(() => import("./pages/GiftCertificates"));
const Financing = lazy(() => import("./pages/Financing"));

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      {/* Current pages */}
      <Route path={"/"} component={Home} />
      <Route path={"/services"} component={Services} />
      <Route path={"/gallery"} component={Gallery} />
      <Route path={"/gallery/:slug"} component={GalleryJob} />
      <Route path={"/videos"} component={Videos} />
      <Route path={"/faq"} component={Faq} />
      <Route path={"/reviews"} component={Reviews} />
      <Route path={"/tesla-ppf"} component={TeslaPPF} />
      {/* Spanish pages */}
      {ES_PAGES.map((p) => (
        <Route key={p.path} path={p.path}>{() => <SpanishServicePage data={p} />}</Route>
      ))}
      <Route path={"/es/promo"} component={EsPromo} />
      <Route path={"/fleet-ppf"} component={FleetPPF} />
      <Route path={"/full-front-ppf"} component={FullFrontPPF} />
      <Route path={"/ceramic-coating-guide"} component={CeramicGuide} />
      <Route path={"/exotic-car-ceramic-coating"} component={ExoticCeramic} />
      <Route path={"/promo-ceramic"} component={CeramicPromo} />
      <Route path={"/promo-tint"} component={TintPromo} />
      <Route path={"/gift-certificates"} component={GiftCertificates} />
      <Route path={"/financing"} component={Financing} />
      <Route path={"/es"}><Redirect to="/es/ppf" /></Route>
      <Route path={"/bmw-ppf"} component={BmwPPF} />
      <Route path={"/porsche-ppf"} component={PorschePPF} />
      <Route path={"/corvette-ppf"} component={CorvettePPF} />
      <Route path={"/rivian-ppf"} component={RivianPPF} />
      <Route path={"/bronco-ppf"} component={BroncoPPF} />
      <Route path={"/ppf-cost"} component={PpfCost} />
      <Route path={"/ppf-vs-ceramic-coating"} component={PpfVsCeramic} />
      <Route path={"/ceramic-vs-carbon-vs-dyed-tint"} component={TintComparison} />
      <Route path={"/about"} component={About} />
      <Route path={"/contact"} component={Contact} />

      {/* Individual service pages */}
      <Route path={"/services/ppf"} component={ServicePPF} />
      <Route path={"/services/ceramic-coating"} component={ServiceCeramic} />
      <Route path={"/services/window-tinting"} component={ServiceTint} />
       <Route path={"/get-a-quote"} component={GetAQuote} />
      <Route path={"/thank-you"} component={ThankYou} />
      <Route path={"/404"} component={NotFound} />
      {/* 301 Redirects — preserving Google-indexed URLs from old site */}
      <Route path="/contact-us">
        <Redirect to="/contact" />
      </Route>

      <Route path="/booking-page">
        <Redirect to="/" />
      </Route>

      <Route path="/home">
        <Redirect to="/" />
      </Route>


      {/* Service Areas hub */}
      <Route path={'/service-areas'} component={ServiceAreas} />

      {/* Monthly promo -- single permanent URL, always shows the active promo */}
      <Route path={'/promo'} component={JuneSpecial} />

      {/* Pricing page - temporarily hidden from nav/sitemap; redirects public /pricing to quote form */}
      <Route path="/pricing">
        <Redirect to="/get-a-quote" />
      </Route>

      {/* /configure redirects to quote form */}
      <Route path="/configure">
        <Redirect to="/get-a-quote" />
      </Route>

      {/* Blog */}
      <Route path={'/blog'} component={BlogIndex} />
      <Route path={'/blog/:slug'} component={BlogPost} />

      {/* Legal pages -- MUST stay above /:archivedSlug catch-all */}
      <Route path={'/privacy-policy'} component={PrivacyPolicy} />
      <Route path={'/sms-terms'} component={SmsTerms} />
      <Route path={'/northern-virginia-car-protection-report'} component={DriversReport} />
      <Route path={'/privacy-policy-112467'} component={PrivacyPolicy} />
      <Route path={'/terms-of-service'} component={TermsOfService} />

      {/* Generated pages by slug: model and body-type PPF pages, audience pages, comparison guides,
          city × service pages, past specials (/june-special, /july-2026). MUST stay BELOW every
          static named route so it does not swallow them. */}
      <Route path={'/:slug'}>
        {(params) => <SlugRouter slug={params.slug ?? ''} />}
      </Route>

      {/* Final fallback */}
      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  const { isOpen, service, closeBooking } = useBooking();
  useEffect(() => installEngagementTracking(), []);
  useEffect(() => installAliveButtons(), []);
  return (
    <>
      <ScrollToTop />
      <PageViewTracker />
      <Suspense fallback={null}><Toaster /></Suspense>
      <Suspense fallback={<div className="min-h-screen bg-[#0A0A0A]" />}>
        <Router />
      </Suspense>
      <TextUsButton />
      {isOpen && <Suspense fallback={null}><BookingModal isOpen={isOpen} service={service} onClose={closeBooking} /></Suspense>}
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <BookingProvider>
          <TooltipProvider>
            <AppContent />
          </TooltipProvider>
        </BookingProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
