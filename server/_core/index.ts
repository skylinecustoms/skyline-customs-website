import "dotenv/config";
import { startLiveEdits } from "../liveEdits";
import { startGoogleReviewsRefresh } from "../googleReviews";
import { clearSsrCache } from "./vite";
import express from "express";
import compression from "compression";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";
import { buildSitemap } from "./sitemap";
import { buildRssFeed } from "./rss";
import { startIndexingScheduler, lastIndexingSweep } from "../searchIndexing";
import { startIndexStatusScheduler } from "../indexStatus";
import { ensureQualityTags, qualityTagStatus } from "../ghlQuality";
import { startWeeklyReportScheduler } from "../weeklyReport";
import { getGoogleListing } from "../googleReviews";
import { getDb } from "../db";
import { blogPosts, siteSettings } from "../../drizzle/schema";
import { eq } from "drizzle-orm";
import { describeKeyEnv } from "../../scripts/lib/search-ping.mjs";
import { buildVideoSitemap } from "./videoSitemap";
import { GALLERY_IMAGE_REDIRECTS } from "../galleryJobs";
import { handleTelegramWebhook } from "../telegramWebhook";
import { registerDepositRoutes } from "../deposit";
import { registerLeadFeedRoutes } from "../leadFeed";
import { registerPartialAlertRoutes, startPartialAlertScheduler } from "../partialAlerts";

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

async function startServer() {
  const app = express();
  const server = createServer(app);
  app.disable("x-powered-by");
  // gzip/brotli responses (the client bundle is ~1.8 MB raw, ~300 KB compressed)
  app.use(compression());
  // Configure body parser with larger size limit for file uploads
  // Keep the raw body so the Stripe webhook can verify its signature.
  app.use(express.json({ limit: "50mb", verify: (req, _res, buf) => { (req as express.Request & { rawBody?: Buffer }).rawBody = buf; } }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  // Server-side 301 redirects for legacy/dead URLs — registered FIRST so they fire on ALL hosts
  // (before the canonical redirect, so /home on non-www also gets a clean 301 to https://www.../)
  const legacyRedirects: Record<string, string> = {
    // The shop is in Chantilly: its city pages competed with the service pages for the same searches.
    "/ppf-chantilly-va": "/services/ppf",
    "/ceramic-coating-chantilly-va": "/services/ceramic-coating",
    "/window-tinting-chantilly-va": "/services/window-tinting",
    // Giveaway rules link that went out on social media (the giveaway has ended).
    "/october-rules": "/promo",
    // The STEK vs XPEL comparison was retired when the shop moved to PURE PPF Crystal Series.
    "/stek-vs-xpel-ppf": "/services/ppf",
    // Partial vs full front is a section of the full front guide; one hub page for "full front ppf".
    "/partial-front-vs-full-front-ppf": "/full-front-ppf#partial-vs-full-vs-extended",
    "/disconnected": "/",
    "/booking-page": "/get-a-quote",
    "/home": "/",
    "/contact-us": "/contact",
    "/thank-you": "/",
    "/_preview": "/",
    "/_preview/": "/",
    "/privacy-policy-112467": "/privacy-policy",
    // Retired pages: server-side 301s so Google consolidates them instead of seeing a 200 that navigates away
    "/pricing": "/get-a-quote",
    "/configure": "/get-a-quote",
    "/price-sheet": "/get-a-quote",
    "/index.html": "/",
    // Old service URLs still in Google's index (reported as soft 404s)
    "/services/ceramic": "/services/ceramic-coating",
    "/services/tint": "/services/window-tinting",
    "/services/window-tint": "/services/window-tinting",
    "/services/paint-protection-film": "/services/ppf",
    "/services/wrap": "/services",
    "/services/wraps": "/services",
    // Routes of the previous (Next.js) site and common hand-typed URLs
    "/ceramic-coating": "/services/ceramic-coating",
    "/quote": "/get-a-quote",
    "/quotes": "/get-a-quote",
    "/estimate": "/get-a-quote",
    "/book": "/get-a-quote",
    "/booking": "/get-a-quote",
    "/schedule": "/get-a-quote",
    "/appointment": "/get-a-quote",
    "/ppf": "/services/ppf",
    "/paint-protection-film": "/services/ppf",
    "/clear-bra": "/services/ppf",
    "/window-tinting": "/services/window-tinting",
    "/window-tint": "/services/window-tinting",
    "/tint": "/services/window-tinting",
    "/tinting": "/services/window-tinting",
    "/about-us": "/about",
    "/faqs": "/faq",
    "/testimonials": "/reviews",
    "/portfolio": "/gallery",
    "/our-work": "/gallery",
    "/photos": "/gallery",
    "/blog/full-front-vs-full-body-ppf-what-to-cover": "/blog/full-front-vs-full-body-ppf-why-full-front-wins",
    "/blogs": "/blog",
    "/news": "/blog",
    "/articles": "/blog",
  };
  // Gallery photos were renamed to descriptive file names; keep the old upload URLs working.
  for (const [from, to] of Object.entries(GALLERY_IMAGE_REDIRECTS)) app.get(from, (_req, res) => res.redirect(301, to));
  // Vinyl wraps are no longer offered: send old wrap URLs to the closest live page.
  app.get("/services/vinyl-wraps", (_req, res) => res.redirect(301, "/services"));
  app.get("/es", (_req, res) => res.redirect(301, "/es/ppf"));
  app.get(/^\/vinyl-wraps-([a-z-]+-va)$/, (req, res) => res.redirect(301, `/ppf-${req.params[0]}`));
  Object.entries(legacyRedirects).forEach(([from, to]) => {
    // Always redirect to the canonical www+https destination regardless of incoming host
    app.get(from, (req, _res, next) => {
      const rawHost = (req.headers.host || "").toLowerCase().split(":")[0];
      const isSkyline = rawHost.includes("skylinecustomshop.com");
      if (isSkyline && process.env.NODE_ENV !== "development") {
        return _res.redirect(301, `https://www.skylinecustomshop.com${to}`);
      }
      return _res.redirect(301, to);
    });
  });

  // Block /tmp/* and /_preview/* paths — return 404 immediately so Googlebot stops crawling them
  app.use(["/tmp", "/_preview"], (_req, res) => {
    res.status(404).send("Not found");
  });

  // Build assets of the old Next.js site (/_next/static/...) are gone for good:
  // 410 tells Google to drop them from the index faster than a 404 would.
  app.use("/_next", (_req, res) => {
    res.status(410).type("text/plain").send("Gone");
  });

  // In production: enforce canonical https://www.skylinecustomshop.com for all 4 URL variants
  // Handles: http://www., http://non-www., https://non-www., and mixed cases
  // Runs AFTER legacy redirects so those paths get a single clean hop to the canonical destination
  if (process.env.NODE_ENV !== "development") {
    app.use((req, res, next) => {
      const rawHost = (req.headers.host || "").toLowerCase();
      const host = rawHost.split(":")[0]; // strip port if present
      // x-forwarded-proto may be a comma-separated list from some proxies
      const forwardedProto = req.headers["x-forwarded-proto"];
      const proto = (Array.isArray(forwardedProto)
        ? forwardedProto[0]
        : typeof forwardedProto === "string"
          ? forwardedProto.split(",")[0].trim()
          : req.protocol);
      const isHttps = proto === "https";
      const isWww = host.startsWith("www.");
      const isSkyline = host.includes("skylinecustomshop.com");
      // Redirect any non-canonical form to https://www.skylinecustomshop.com
      if (isSkyline && (!isHttps || !isWww)) {
        const canonicalHost = isWww ? host : `www.${host}`;
        // Also drop a trailing slash here so a non-canonical URL needs one hop, not two.
        const [p, q] = req.url.split("?");
        const path = p.length > 1 ? p.replace(/\/+$/, "") : p;
        return res.redirect(301, `https://${canonicalHost}${path}${q ? `?${q}` : ""}`);
      }
      next();
    });
  }

  // OAuth callback under /api/oauth/callback
  registerOAuthRoutes(app);
  // Telegram bot webhook — receives slot updates from @skyline_minato_bot
  app.post("/api/telegram/webhook", handleTelegramWebhook);
  // Online deposits (Stripe Checkout + webhook)
  registerDepositRoutes(app);
  // Skyline's recent leads (no names) for its dashboard in the Run On Systems client portal (server/leadFeed.ts)
  registerLeadFeedRoutes(app);
  registerPartialAlertRoutes(app);
  // Health: which optional integrations this deployment has credentials for (booleans only, never values).
  const startedAt = new Date().toISOString();
  // ?refresh=1 forces new Google calls (URL Inspection has a 2,000/day quota): at most once every 10 minutes per report,
  // so nobody can burn the quota by hammering it. Everything else is served from the cache.
  const lastRefresh = new Map<string, number>();
  const mayRefresh = (name: string, q: unknown) => {
    if (q !== "1" || Date.now() - (lastRefresh.get(name) ?? 0) < 600_000) return false;
    lastRefresh.set(name, Date.now()); return true;
  };
  // Blog topic candidates from Search Console for the weekly writing routine (robots.txt disallows /api).
  app.get("/api/seo/topics", async (req, res) => {
    const { getSeoTopics } = await import("../seoTopics");
    res.setHeader("Cache-Control", "no-store");
    res.json(await getSeoTopics(mayRefresh("topics", req.query.refresh)));
  });

  // Google index status of every sitemap URL (URL Inspection API, cached 12 h; ?refresh=1 re-inspects).
  app.get("/api/seo/index-status", async (req, res) => {
    const { getIndexStatus } = await import("../indexStatus");
    res.setHeader("Cache-Control", "no-store");
    try { res.json(await getIndexStatus(mayRefresh("index", req.query.refresh))); }
    catch (err) { res.status(502).json({ error: (err as Error).message }); }
  });

  // Push the not-indexed pages to Google now (same sweep the scheduler runs each day; at most once per 10 minutes).
  app.get("/api/seo/index-push", async (req, res) => {
    const { runIndexingSweep, lastIndexingSweep } = await import("../searchIndexing");
    res.setHeader("Cache-Control", "no-store");
    if (!mayRefresh("push", req.query.run)) return res.json({ ran: false, last: lastIndexingSweep() });
    const lines: string[] = [];
    try { res.json({ ran: true, summary: await runIndexingSweep({ max: Math.min(200, Number(req.query.max) || 60), log: (m) => lines.push(m) }), log: lines.slice(-40) }); }
    catch (err) { res.status(502).json({ error: (err as Error).message, log: lines.slice(-40) }); }
  });

  // Search Console performance: pages, queries, local pairs, low-CTR pages, striking-distance queries.
  app.get("/api/seo/search", async (req, res) => {
    const { getSearchReport } = await import("../seoSearch");
    res.setHeader("Cache-Control", "no-store");
    const days = Math.min(90, Math.max(7, Number(req.query.days) || 28));
    try { res.json(await getSearchReport(mayRefresh("search", req.query.refresh), days)); }
    catch (err) { res.status(502).json({ error: (err as Error).message }); }
  });

  // GA4 behavior: landing pages, devices, where leads happen, form funnel, hours, cities.
  app.get("/api/seo/behavior", async (req, res) => {
    const { getBehavior } = await import("../seoBehavior");
    res.setHeader("Cache-Control", "no-store");
    const days = Math.min(90, Math.max(7, Number(req.query.days) || 28));
    try { res.json(await getBehavior(mayRefresh("behavior", req.query.refresh), days)); }
    catch (err) { res.status(502).json({ error: (err as Error).message }); }
  });

  app.get("/api/health", async (req, res) => {
    const has = (k: string) => Boolean((process.env[k] ?? "").trim());
    const listing = req.query.listing ? await getGoogleListing() : undefined;
    let seed: unknown = undefined, blog: unknown = undefined, weeklyReportSentAt: string | null | undefined = undefined;
    try {
      const db = await getDb();
      if (db) {
        const row = await db.select({ value: siteSettings.value }).from(siteSettings).where(eq(siteSettings.key, "seed:last-run")).limit(1);
        seed = row[0] ? JSON.parse(row[0].value) : null;
        const sent = await db.select({ value: siteSettings.value }).from(siteSettings).where(eq(siteSettings.key, "report:weekly-last-sent")).limit(1);
        weeklyReportSentAt = sent[0]?.value ?? null;
        if (typeof req.query.blog === "string") {
          const rows = await db.select({ id: blogPosts.id, slug: blogPosts.slug, status: blogPosts.status, updatedAt: blogPosts.updatedAt }).from(blogPosts).where(eq(blogPosts.slug, req.query.blog)).limit(1);
          blog = rows[0] ?? null;
        }
      }
    } catch (err) { seed = { error: (err as Error).message }; }
    res.json({
      ...(listing !== undefined ? { googleListing: listing } : {}),
      seed,
      weeklyReportSentAt,
      ...(blog !== undefined ? { blog } : {}),
      ok: true,
      startedAt,
      uptimeSec: Math.round(process.uptime()),
      integrations: {
        database: has("DATABASE_URL"),
        ghl: has("GHL_API_KEY") && has("GHL_LOCATION_ID"),
        telegramBot: has("TELEGRAM_BOT_TOKEN"),
        telegramOwner: has("TELEGRAM_OWNER_ID"),
        googlePlaces: has("GOOGLE_PLACES_API_KEY"),
        instagram: has("INSTAGRAM_ACCESS_TOKEN"),
        stripe: has("STRIPE_SECRET_KEY"),
        stripeWebhook: has("STRIPE_WEBHOOK_SECRET"),
        googleIndexing: has("GOOGLE_INDEXING_SA_JSON"),
        ghlQualityTags: qualityTagStatus(),
      },
      searchIndexing: lastIndexingSweep(),
      googleIndexingKey: has("GOOGLE_INDEXING_SA_JSON") ? describeKeyEnv() : null,
    });
  });
  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );
  // Video sitemap for the embedded YouTube Shorts
  app.get("/video-sitemap.xml", (_req, res) => {
    res.set({ "Content-Type": "application/xml", "Cache-Control": "public, max-age=86400" }).send(buildVideoSitemap());
  });
  // RSS feed of blog posts (also at /feed and /feed.xml for readers that guess)
  app.get(["/rss.xml", "/feed", "/feed.xml", "/blog/rss.xml"], async (_req, res) => {
    try {
      const xml = await buildRssFeed();
      res.set({ "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=900" }).send(xml);
    } catch (err) {
      console.error("[rss] failed to build:", err);
      res.status(500).send("feed unavailable");
    }
  });
  // Sitemap generated from routes + database (registered before static files so it wins)
  app.get("/sitemap.xml", async (_req, res) => {
    try {
      const xml = await buildSitemap();
      res.set({ "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" }).send(xml);
    } catch (err) {
      console.error("[sitemap] failed to build:", err);
      res.status(500).send("sitemap unavailable");
    }
  });

  // development mode uses Vite, production mode uses static files
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);

  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
    startIndexingScheduler();
    startIndexStatusScheduler();
    startWeeklyReportScheduler();
    startPartialAlertScheduler();
    startLiveEdits(clearSsrCache);
    startGoogleReviewsRefresh(clearSsrCache);
    void ensureQualityTags();
  });
}

startServer().catch(console.error);
