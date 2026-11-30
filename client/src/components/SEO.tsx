import { useEffect } from "react";
import { trackPageView } from "@/lib/analytics";
import { SEO_DESCRIPTIONS, SEO_TITLES, fitDescription as fitDesc, fitTitle } from "@shared/seoFit";
import { withLiveReviews } from "@shared/live";

/*
 * SKYLINE CUSTOMS — SEO Component
 * Injects page-specific meta tags, Open Graph, Twitter Card, and canonical URL
 * into the document <head> on mount/update.
 */

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  jsonLd?: object | object[];
  /** hreflang pairs, e.g. [{ lang: "en", href: "/services/ppf" }, { lang: "es", href: "/es/ppf" }]. */
  alternates?: { lang: string; href: string }[];
  /** Page language for <html lang>; defaults to "en". */
  lang?: string;
  /** Open Graph type: "article" for blog posts, "website" otherwise. */
  ogType?: "website" | "article";
}

const SITE_NAME = "Skyline Customs";
const BASE_URL = "https://www.skylinecustomshop.com";
const DEFAULT_OG_IMAGE = `${BASE_URL}/images/og-full-front-ppf.jpg`;

// Social/JSON-LD images must be absolute URLs; accept site-relative paths too.
export const absoluteUrl = (u: string) => (u.startsWith("http") ? u : `${BASE_URL}${u.startsWith("/") ? "" : "/"}${u}`);

export default function SEO({ title, description: rawDescription, canonical, ogImage, jsonLd, alternates, lang = "en", ogType = "website" }: SEOProps) {
  // Google shows about 60 characters of a title. Add the brand only when it fits;
  // long titles stand on their own (Google appends the site name in results anyway).
  const canonicalUrl = canonical
    ? canonical.startsWith("http")
      ? canonical
      : `${BASE_URL}${canonical}`
    : BASE_URL;
  const seoTitle = SEO_TITLES[canonicalUrl.replace(BASE_URL, "")] ?? title;
  const fullTitle = withLiveReviews(fitTitle(seoTitle.includes("Skyline") || seoTitle.length > 47 ? seoTitle : `${seoTitle} | ${SITE_NAME}`));
  const description = withLiveReviews(fitDesc(SEO_DESCRIPTIONS[canonicalUrl.replace(BASE_URL, "")] ?? rawDescription));
  const imageUrl = ogImage ? absoluteUrl(ogImage) : DEFAULT_OG_IMAGE;

  useEffect(() => {
    // Title
    document.title = fullTitle;
    document.documentElement.lang = lang;
    // hreflang links (replaced wholesale on each page)
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    for (const a of alternates ?? []) {
      const el = document.createElement("link");
      el.rel = "alternate"; el.hreflang = a.lang; el.href = absoluteUrl(a.href);
      document.head.appendChild(el);
    }

    // Helper to set or create a meta tag
    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr.split("=")[0], attr.split("=")[1]?.replace(/"/g, "") ?? "");
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    };

    // Standard meta
    setMeta('meta[name="description"]', 'name="description"', description);
    setMeta('meta[name="robots"]', 'name="robots"', "index, follow");

    // Open Graph
    setMeta('meta[property="og:title"]', 'property="og:title"', fullTitle);
    setMeta('meta[property="og:description"]', 'property="og:description"', description);
    setMeta('meta[property="og:url"]', 'property="og:url"', canonicalUrl);
    setMeta('meta[property="og:image"]', 'property="og:image"', imageUrl);
    setMeta('meta[property="og:type"]', 'property="og:type"', ogType);
    setMeta('meta[property="og:site_name"]', 'property="og:site_name"', SITE_NAME);

    // Twitter Card
    setMeta('meta[name="twitter:card"]', 'name="twitter:card"', "summary_large_image");
    setMeta('meta[name="twitter:title"]', 'name="twitter:title"', fullTitle);
    setMeta('meta[name="twitter:description"]', 'name="twitter:description"', description);
    setMeta('meta[name="twitter:image"]', 'name="twitter:image"', imageUrl);

    // Canonical
    let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", canonicalUrl);

    // GA4 page_view (deduped per URL inside trackPageView).
    trackPageView(fullTitle);
  }, [fullTitle, description, canonicalUrl, imageUrl, ogType]);

  // JSON-LD is rendered inline so it is present in the server-rendered HTML that
  // crawlers fetch (Google reads structured data anywhere in the document).
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          data-seo-jsonld={String(i)}
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}
