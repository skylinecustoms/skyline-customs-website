import { describe, expect, it } from "vitest";
import { getsGhlFirstTexts } from "./routers";

describe("website confirmation text vs GHL first texts", () => {
  it("skips the website text for PPF leads from the quote, contact and promo forms", () => {
    expect(getsGhlFirstTexts("quote", "PPF")).toBe(true);
    expect(getsGhlFirstTexts("contact", "PPF")).toBe(true);
    expect(getsGhlFirstTexts("promo", " PPF ")).toBe(true);
  });
  it("keeps the website text for fleet and gift, and for every other service", () => {
    expect(getsGhlFirstTexts("fleet", "PPF")).toBe(false);
    expect(getsGhlFirstTexts("gift", "PPF")).toBe(false);
    expect(getsGhlFirstTexts("quote", "Tints")).toBe(false);
    expect(getsGhlFirstTexts("quote", "Ceramic Coating")).toBe(false);
    expect(getsGhlFirstTexts("quote", "Not Sure Yet")).toBe(false);
    expect(getsGhlFirstTexts("quote", undefined)).toBe(false);
    expect(getsGhlFirstTexts("quote", "ppf")).toBe(false);
  });
});
