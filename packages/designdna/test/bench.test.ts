import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  colorSetDistance,
  detectPatterns,
  fontDistance,
  runBench,
  scoreCondition,
  thumbnailDistance,
  type PageResult,
  type StyleFingerprint,
} from "../src/index.js";

const fp = (over: Partial<StyleFingerprint> = {}): StyleFingerprint => ({
  fonts: [{ family: "Fraunces", weight: 1 }],
  colors: [{ rgb: [246, 240, 228], weight: 1 }],
  patterns: { centeredHero: false, gradientBackground: false, cardRow: false },
  ...over,
});

describe("bench metrics", () => {
  it("detects generic patterns", () => {
    expect(detectPatterns(fp())).toEqual([]);
    const generic = fp({
      fonts: [{ family: "Inter", weight: 1 }],
      colors: [{ rgb: [124, 58, 237], weight: 0.4 }],
      patterns: { centeredHero: true, gradientBackground: true, cardRow: true },
    });
    expect(detectPatterns(generic).sort()).toEqual(
      ["card-row", "centered-hero", "default-font", "gradient-background", "purple-blue"].sort(),
    );
  });

  it("detects layout defaults", () => {
    const layout = (composition: "split" | "poster", uniformSections = false) =>
      fp({ layout: { composition, sections: 5, uniformSections } });
    expect(detectPatterns(layout("poster"))).toEqual([]);
    expect(detectPatterns(layout("split", true))).toEqual(["split-hero", "uniform-sections"]);
  });

  it("scores composition diversity as the share of page pairs with different compositions", () => {
    const page = (brief: string, composition: "split" | "poster" | "rail"): PageResult => ({
      condition: "x",
      brief,
      file: brief,
      fingerprint: fp({ layout: { composition, sections: 3, uniformSections: false } }),
      thumbnail: [10, 20, 30],
      patterns: [],
    });
    const same = scoreCondition("x", [page("a", "split"), page("b", "split"), page("c", "split")]);
    const mixed = scoreCondition("x", [page("a", "split"), page("b", "poster"), page("c", "rail")]);
    expect(same.compositionDiversity).toBe(0);
    expect(same.compositions).toEqual({ split: 3 });
    expect(mixed.compositionDiversity).toBe(1);
  });

  it("measures font, color and thumbnail distance", () => {
    expect(fontDistance(fp(), fp())).toBe(0);
    expect(fontDistance(fp(), fp({ fonts: [{ family: "Inter", weight: 1 }] }))).toBe(1);
    expect(colorSetDistance(fp(), fp())).toBe(0);
    expect(colorSetDistance(fp(), fp({ colors: [{ rgb: [0, 0, 0], weight: 1 }] }))).toBeGreaterThan(0.8);
    expect(thumbnailDistance([0, 0], [255, 255])).toBe(1);
  });

  it("scores identical pages as zero diversity", () => {
    const page = (brief: string): PageResult => ({
      condition: "x",
      brief,
      file: brief,
      fingerprint: fp(),
      thumbnail: [10, 20, 30],
      patterns: [],
    });
    const score = scoreCondition("x", [page("a"), page("b"), page("c")]);
    expect(score.diversity).toBe(0);
    expect(score.pages).toBe(3);
  });
});

describe("runBench (real browser)", () => {
  it("rates distinct pages as more diverse and less generic than template pages", async () => {
    const runsDir = fileURLToPath(new URL("./fixtures/bench", import.meta.url));
    const outDir = mkdtempSync(join(tmpdir(), "dna-bench-"));
    const result = await runBench({ runsDir, outDir });
    const by = Object.fromEntries(result.scores.map((s) => [s.condition, s]));
    const generic = by.generic!;
    const distinct = by.distinct!;

    expect(generic.pages).toBe(3);
    expect(distinct.pages).toBe(3);
    expect(distinct.diversity).toBeGreaterThan(generic.diversity + 0.2);
    expect(generic.genericPerPage).toBeGreaterThanOrEqual(4);
    expect(distinct.genericPerPage).toBeLessThanOrEqual(1);
    for (const p of ["centered-hero", "gradient-background", "card-row", "default-font", "purple-blue"] as const) {
      expect(generic.patternRates[p]).toBe(1);
    }

    expect(existsSync(join(outDir, "generic--a.png"))).toBe(true);
    expect(readFileSync(join(outDir, "report.md"), "utf8")).toContain("| distinct | 3 |");
  }, 90_000);
});
