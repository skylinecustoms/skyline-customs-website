/**
 * Google shows about 60-65 characters of a title and about 155-160 of a description,
 * then cuts the rest mid-word. These trim at natural breaks instead, so the part
 * people see ends cleanly. Used by the server (ssrMeta) and the browser (SEO.tsx),
 * so the title Google reads before and after JavaScript runs is the same.
 */
export const TITLE_MAX = 65;
export const DESCRIPTION_MAX = 160;

/** Drops trailing " | " / " · " parts, then a trailing " in Chantilly, VA", until the title fits. */
export function fitTitle(title: string): string {
  let t = title.trim();
  while (t.length > TITLE_MAX) {
    const cut = Math.max(t.lastIndexOf(" | "), t.lastIndexOf(" · "));
    if (cut <= 0) break;
    t = t.slice(0, cut);
  }
  if (t.length > TITLE_MAX && / in Chantilly, VA$/.test(t)) t = t.replace(/ in Chantilly, VA$/, "");
  return t;
}

// Filler that can go first when a description runs long; the specific part stays.
const FILLER = [/,? and what each package covers/, / Free quotes?\.$/, / Free quotes? in Chantilly, VA\.$/];

/**
 * Removes filler, then whole trailing sentences, until the description fits. Never cuts
 * mid-sentence, and never shortens below 120 characters: a long specific description
 * beats a short generic one.
 */
export function fitDescription(description: string): string {
  let d = description.replace(/\s+/g, " ").trim();
  for (const f of FILLER) if (d.length > DESCRIPTION_MAX) d = d.replace(f, "");
  while (d.length > DESCRIPTION_MAX) {
    // Last sentence end that is followed by another sentence.
    let cut: number | undefined;
    const re = /(?<!\b(?:vs|St|Mt|Dr|No))[.!?](?= [A-Z0-9$])/g;
    for (let m = re.exec(d); m; m = re.exec(d)) cut = m.index;
    if (cut === undefined || cut < 120) break;
    d = d.slice(0, cut + 1);
  }
  return d;
}

/**
 * Search descriptions for pages whose excerpt runs past 160 characters as a single
 * sentence, so fitDescription cannot shorten it. The page's own excerpt stays as it is.
 */
export const SEO_DESCRIPTIONS: Record<string, string> = {
  "/get-a-quote": "Free full front PPF, ceramic coating, or window tint quote from Skyline Customs in Chantilly, VA. Send the year, make, and model; most quotes are answered within the hour.",
  "/contact": "Skyline Customs, 4215 Walney Rd Suite 1A & B, Chantilly, VA 20151, one turn off Route 28. Call or text (703) 775-4383 for a free PPF, ceramic, or tint quote.",
  "/about": "Skyline Customs is a PURE PPF-accredited full front PPF, ceramic coating, and window tint shop in Chantilly, VA with 160+ five-star Google reviews. Meet the team.",
  "/blog/how-long-does-ppf-last-northern-virginia": "How long PPF lasts in Northern Virginia, what shortens its life, when to replace it, and how Skyline Customs in Chantilly makes it last longer.",
  "/blog/ppf-vs-ceramic-coating-chantilly-va": "PPF or ceramic coating: which protects a car better in Northern Virginia? Skyline Customs in Chantilly, VA explains the difference so you choose right.",
  "/blog/self-healing-ppf-northern-virginia": "How self-healing paint protection film erases light scratches on its own, and why Northern Virginia drivers choose it at Skyline Customs in Chantilly.",
  "/blog/best-window-tint-virginia-summer": "Why ceramic window tint beats a Northern Virginia summer, how dyed and carbon film compare, which windows matter most, and what Virginia law allows.",
  "/blog/how-to-wash-and-care-for-ppf": "How to care for PPF: the cure period, the right wash method, what never to do, and how self-healing works, from the installers at Skyline Customs.",
};

/**
 * Shorter search titles for pages whose headline is too long for Google (about 65 characters).
 * The page's own headline stays as it is.
 */
export const SEO_TITLES: Record<string, string> = {
  "/get-a-quote": "Get a Free PPF, Ceramic Coating or Tint Quote | Skyline Customs",
  "/about": "About Skyline Customs | PURE PPF-Accredited PPF Shop in Chantilly, VA",
  "/blog/best-window-tint-virginia-summer": "Best Window Tint for Virginia Summer Heat, Window by Window",
  "/blog/how-to-wash-and-care-for-ppf": "How to Wash and Care for PPF: The First 7 Days and After",
  "/blog/ppf-vs-ceramic-coating-chantilly-va": "PPF vs. Ceramic Coating: Which Is Right for Your Car?",
  "/blog/spring-ceramic-coating-northern-virginia": "Why Ceramic Coating Before Spring in Northern Virginia",
  "/blog/window-tinting-near-me-chantilly-va": "Window Tinting Near Me in Chantilly, VA | Skyline Customs",
};
