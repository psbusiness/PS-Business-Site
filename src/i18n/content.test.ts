import { describe, expect, it } from "vitest";
import { companies } from "@/data/companies";
import { dicts, homePath, langFromPath } from "@/i18n";

describe("translations", () => {
  const keys = Object.keys(dicts.pt).sort();

  it.each(["es", "en"] as const)("%s has exactly the same keys as pt", (lang) => {
    expect(Object.keys(dicts[lang]).sort()).toEqual(keys);
  });

  it.each(["pt", "es", "en"] as const)("%s has no empty text", (lang) => {
    expect(Object.entries(dicts[lang]).filter(([, v]) => !v.trim())).toEqual([]);
  });

  it.each(["pt", "es", "en"] as const)("%s description fits in a Google result", (lang) => {
    expect(dicts[lang]["meta.description"].length).toBeLessThanOrEqual(160);
  });

  it("maps each language to its home page and back", () => {
    for (const lang of ["es", "en"] as const) expect(langFromPath(homePath(lang))).toBe(lang);
  });
});

describe("companies", () => {
  it("lists 10 companies with https links and text in the three languages", () => {
    expect(companies).toHaveLength(10);
    for (const c of companies) {
      if (c.url) expect(c.url, c.name).toMatch(/^https:\/\//);
      for (const text of [c.description, c.descriptionEs, c.descriptionEn, c.logo])
        expect(text, c.name).toBeTruthy();
    }
  });
});
