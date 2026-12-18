/**
 * Resolves the generated single-segment routes (model pages, body types,
 * audience pages, comparison guides, city × service pages, past specials)
 * from the URL slug. It is loaded lazily so the copy-heavy data modules behind
 * those pages stay out of the main bundle; the explicit routes in App.tsx are
 * matched first, so this only sees paths none of them claimed.
 */
import { lazy } from "react";
import NotFound from "@/pages/NotFound";
import { MODEL_PAGES } from "@/lib/modelPages";
import { BODY_TYPE_PAGES } from "@/lib/bodyTypePages";
import { AUDIENCE_PAGES } from "@/lib/audiencePages";
import { COMPARISON_PAGES } from "@/lib/comparisons";
import { CITIES, SERVICES, cityServices, type ServiceKey } from "@/lib/localSeo";

const ModelPPF = lazy(() => import("@/pages/ModelPPF"));
const VehiclePPFPage = lazy(() => import("@/components/VehiclePPFPage"));
const AudiencePage = lazy(() => import("@/components/AudiencePage"));
const ComparisonPage = lazy(() => import("@/components/ComparisonPage"));
const LocalServicePage = lazy(() => import("@/components/LocalServicePage"));
const PromoArchive = lazy(() => import("@/pages/PromoArchive"));

/** /{prefix}-{city-slug} -> the city page, when that city has that service. */
function cityRoute(slug: string): { city: string; service: ServiceKey } | null {
  for (const key of Object.keys(SERVICES) as ServiceKey[]) {
    const prefix = `${SERVICES[key].slugPrefix}-`;
    if (!slug.startsWith(prefix)) continue;
    const citySlug = slug.slice(prefix.length);
    // LocalServicePage takes the CITIES key, which is not always the display name ("Washington DC" vs "Washington").
    const entry = Object.entries(CITIES).find(([, c]) => c.slug === citySlug && !c.isHome);
    if (entry && cityServices(entry[1]).includes(key)) return { city: entry[0], service: key };
  }
  return null;
}

export default function SlugRouter({ slug }: { slug: string }) {
  const path = `/${slug}`;
  if (slug.endsWith("-ppf")) {
    const base = slug.slice(0, -4);
    if (MODEL_PAGES.some((m) => m.slug === base)) return <ModelPPF slug={base} />;
    const body = BODY_TYPE_PAGES.find((b) => b.slug === base);
    if (body) return <VehiclePPFPage brand={body} />;
  }
  const audience = AUDIENCE_PAGES.find((a) => a.path === path);
  if (audience) return <AudiencePage data={audience} />;
  const comparison = COMPARISON_PAGES.find((c) => c.path === path);
  if (comparison) return <ComparisonPage data={comparison} />;
  const city = cityRoute(slug);
  if (city) return <LocalServicePage city={city.city} service={city.service} />;
  // Past specials: /june-special, /july-2026 ...
  if (/^[a-z]+-special$/.test(slug) || /^[a-z]+-\d{4}$/.test(slug)) return <PromoArchive archivedSlug={slug} />;
  return <NotFound />;
}
