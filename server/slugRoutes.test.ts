/**
 * Every generated page (city × service, model, body type, audience, comparison,
 * past special) must resolve from its URL slug, and a city page must receive its
 * CITIES key: the DC entry is keyed "Washington DC" but named "Washington", and
 * passing the name once blanked the three DC pages.
 */
import { describe, expect, it } from "vitest";
import { resolveSlug } from "../client/src/components/SlugRouter";
import { CITIES, cityPath, cityServices } from "../client/src/lib/localSeo";
import { MODEL_PAGES } from "../client/src/lib/modelPages";
import { BODY_TYPE_PAGES } from "../client/src/lib/bodyTypePages";
import { AUDIENCE_PAGES } from "../client/src/lib/audiencePages";
import { COMPARISON_PAGES } from "../client/src/lib/comparisons";

const slugOf = (path: string) => path.replace(/^\//, "");

describe("generated routes resolve from their slug", () => {
  it("maps every city × service page to its CITIES key", () => {
    for (const [key, city] of Object.entries(CITIES)) {
      if (city.isHome) continue;
      for (const service of cityServices(city)) {
        const target = resolveSlug(slugOf(cityPath(service, key)));
        expect(target, `${cityPath(service, key)}`).toEqual({ kind: "city", city: key, service });
        expect(CITIES[(target as { city: string }).city]).toBeDefined();
      }
    }
  });

  it("maps model, body-type, audience and comparison pages", () => {
    for (const m of MODEL_PAGES) expect(resolveSlug(`${m.slug}-ppf`)).toEqual({ kind: "model", slug: m.slug });
    for (const b of BODY_TYPE_PAGES) expect(resolveSlug(`${b.slug}-ppf`)).toEqual({ kind: "body", slug: b.slug });
    for (const a of AUDIENCE_PAGES) expect(resolveSlug(slugOf(a.path))).toEqual({ kind: "audience", path: a.path });
    for (const c of COMPARISON_PAGES) expect(resolveSlug(slugOf(c.path))).toEqual({ kind: "comparison", path: c.path });
  });

  it("recognises past specials and rejects unknown slugs", () => {
    expect(resolveSlug("june-special")).toEqual({ kind: "archived", slug: "june-special" });
    expect(resolveSlug("july-2026")).toEqual({ kind: "archived", slug: "july-2026" });
    expect(resolveSlug("ppf-nowhere-va")).toBeNull();
    expect(resolveSlug("this-page-does-not-exist")).toBeNull();
    // The home city has no city pages of its own; its service URLs are the service pages.
    expect(resolveSlug("ppf-chantilly-va")).toBeNull();
  });
});
