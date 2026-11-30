/**
 * Search Console performance report, read at /api/seo/search.
 *
 * What Google shows the site for and how often it gets the click: totals for
 * the window, every page merged by path (clicks, impressions, CTR, position),
 * the top queries, the query-to-page pairs for the local and "near me"
 * searches, and two worked lists for the optimization reviews: pages that
 * rank on page one but rarely get clicked (a title or description problem),
 * and queries sitting just below the top results (a content problem).
 * Search Console data lags about two days. Recomputed at most every 6 hours;
 * cached in siteSettings.
 */
import { eq } from "drizzle-orm";
import { getDb } from "./db";
import { siteSettings } from "../drizzle/schema";
import { googleToken } from "../scripts/lib/search-ping.mjs";
import { gsc, type GscRow } from "./weeklyReport";

const KEY = "seo:search";
const TTL_MS = 6 * 60 * 60 * 1000;
const SCOPES = ["https://www.googleapis.com/auth/webmasters.readonly"];
const LOCAL = /near me|chantilly|fairfax|ashburn|reston|herndon|centreville|sterling|manassas|tysons|vienna|arlington|alexandria|loudoun|leesburg|mclean|springfield|woodbridge|stafford|virginia|nova|dmv|maryland|bethesda|rockville/i;

export interface SearchPage { path: string; clicks: number; impressions: number; ctr: number; position: number }
export interface SearchQuery { query: string; clicks: number; impressions: number; ctr: number; position: number }
export interface SearchReport {
  generatedAt: string;
  window: { start: string; end: string; days: number };
  totals: { clicks: number; impressions: number; ctr: number; position: number };
  pages: SearchPage[];
  queries: SearchQuery[];
  /** Query to page pairs for local and "near me" searches, most impressions first. */
  localPairs: { query: string; path: string; clicks: number; impressions: number; position: number }[];
  /** Page-one pages with real impressions and under 2% CTR: rewrite the title or description. */
  lowCtr: SearchPage[];
  /** Queries at positions 5 to 20 with real impressions: a stronger page or section would move them. */
  strikingDistance: SearchQuery[];
  note?: string;
}

const day = (offset: number) => new Date(Date.now() - offset * 864e5).toISOString().slice(0, 10);
const pathOf = (url: string) => url.replace(/^https?:\/\/(www\.)?skylinecustomshop\.com/, "").split("?")[0].replace(/\/$/, "") || "/";
const r3 = (v: number) => Math.round(v * 1000) / 1000;
const r1 = (v: number) => Math.round(v * 10) / 10;

async function readCache(): Promise<SearchReport | null> {
  const db = await getDb();
  if (!db) return null;
  const rows = await db.select().from(siteSettings).where(eq(siteSettings.key, KEY)).limit(1);
  try { return rows[0]?.value ? (JSON.parse(rows[0].value) as SearchReport) : null; } catch { return null; }
}

async function writeCache(v: SearchReport) {
  const db = await getDb();
  if (!db) return;
  const value = JSON.stringify(v);
  const existing = await db.select({ id: siteSettings.id }).from(siteSettings).where(eq(siteSettings.key, KEY)).limit(1);
  if (existing.length) await db.update(siteSettings).set({ value }).where(eq(siteSettings.key, KEY));
  else await db.insert(siteSettings).values({ key: KEY, value });
}

/** Rows merged by path so www, non-www and tagged URLs count as one page; position weighted by impressions. */
function mergePages(rows: GscRow[]): SearchPage[] {
  const m = new Map<string, SearchPage & { posWeight: number }>();
  for (const r of rows) {
    const path = pathOf(r.keys![0]);
    const cur = m.get(path) ?? { path, clicks: 0, impressions: 0, ctr: 0, position: 0, posWeight: 0 };
    cur.clicks += r.clicks; cur.impressions += r.impressions; cur.posWeight += r.position * r.impressions;
    m.set(path, cur);
  }
  return Array.from(m.values())
    .map(({ posWeight, ...p }) => ({ ...p, ctr: p.impressions ? r3(p.clicks / p.impressions) : 0, position: p.impressions ? r1(posWeight / p.impressions) : 0 }))
    .sort((a, b) => b.impressions - a.impressions);
}

export async function getSearchReport(force = false, days = 28): Promise<SearchReport> {
  const cached = force ? null : await readCache();
  if (cached && Date.now() - Date.parse(cached.generatedAt) < TTL_MS && cached.window.days === days) return cached;

  const window = { start: day(days + 2), end: day(2), days };
  const empty: SearchReport = { generatedAt: new Date().toISOString(), window, totals: { clicks: 0, impressions: 0, ctr: 0, position: 0 }, pages: [], queries: [], localPairs: [], lowCtr: [], strikingDistance: [] };
  const token = await googleToken(SCOPES);
  if (!token) return { ...empty, note: "Google key not configured (GOOGLE_INDEXING_SA_JSON)." };

  const range = { startDate: window.start, endDate: window.end };
  const [tot, pageRows, queryRows, pairRows] = await Promise.all([
    gsc(token, { ...range, rowLimit: 1 }),
    gsc(token, { ...range, dimensions: ["page"], rowLimit: 1000 }),
    gsc(token, { ...range, dimensions: ["query"], rowLimit: 1000 }),
    gsc(token, { ...range, dimensions: ["query", "page"], rowLimit: 2000 }),
  ]);

  const pages = mergePages(pageRows);
  const queries: SearchQuery[] = queryRows.map((r) => ({ query: r.keys![0], clicks: r.clicks, impressions: r.impressions, ctr: r3(r.ctr), position: r1(r.position) })).sort((a, b) => b.impressions - a.impressions);
  const localPairs = pairRows
    .filter((r) => LOCAL.test(r.keys![0]))
    .map((r) => ({ query: r.keys![0], path: pathOf(r.keys![1]), clicks: r.clicks, impressions: r.impressions, position: r1(r.position) }))
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 150);
  const report: SearchReport = {
    generatedAt: new Date().toISOString(),
    window,
    totals: { clicks: tot[0]?.clicks ?? 0, impressions: tot[0]?.impressions ?? 0, ctr: r3(tot[0]?.ctr ?? 0), position: r1(tot[0]?.position ?? 0) },
    pages,
    queries: queries.slice(0, 300),
    localPairs,
    lowCtr: pages.filter((p) => p.impressions >= 100 && p.position <= 10 && p.ctr < 0.02),
    strikingDistance: queries.filter((q) => q.position >= 5 && q.position <= 20 && q.impressions >= 30).slice(0, 80),
  };
  await writeCache(report).catch((e) => console.warn("[seo] search cache write failed:", (e as Error).message));
  return report;
}
