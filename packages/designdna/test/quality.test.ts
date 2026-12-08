import { readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { describe, expect, it } from "vitest";
import { analyzeLayout, inspectPage, validateDesignDna, viewportHeight, type LayoutSnapshot } from "../src/index.js";

const dna = validateDesignDna(
  readFileSync(fileURLToPath(new URL("../../../examples/bakery.design-dna.md", import.meta.url)), "utf8"),
).dna!;
const fixture = (name: string) => pathToFileURL(fileURLToPath(new URL(`./fixtures/${name}`, import.meta.url))).href;

const empty = (width = 1280, height = 900): LayoutSnapshot => ({
  viewport: { width, height },
  pageHeight: height * 3,
  texts: [],
  media: [],
  controls: [],
  targets: [],
  sections: [],
  clipped: [],
  offscreen: [],
});
const text = (tag: string, y: number, fontSize: number, more: Partial<LayoutSnapshot["texts"][number]> = {}) => ({
  tag,
  y,
  fontSize,
  x: 40,
  w: 600,
  h: fontSize * 1.3,
  selector: tag,
  text: `${tag} text that is long enough to count as running copy`,
  fontWeight: 400,
  ...more,
});

describe("analyzeLayout", () => {
  it("is quiet on a clear page", () => {
    const layout = empty();
    layout.texts = [text("h1", 100, 64), text("p", 200, 18), text("h2", 1000, 36), text("p", 1100, 18)];
    layout.controls = [{ x: 40, y: 300, w: 160, h: 48, selector: "a.btn", text: "Order", filled: true }];
    const { findings, metrics } = analyzeLayout(layout);
    expect(findings).toEqual([]);
    expect(metrics.hierarchy).toMatchObject({ scale: 3.6, primaryAction: "Order", focal: { tag: "h1", fontSize: 64 } });
    expect(metrics.composition.coverage).toBeGreaterThan(0);
  });

  it("does not treat an <em> inside the H1 as a rival", () => {
    const layout = empty();
    layout.texts = [text("h1", 100, 80, { h: 220 }), text("em", 200, 80, { parent: 0 }), text("p", 400, 18)];
    expect(analyzeLayout(layout).findings.filter((f) => f.rule.startsWith("hierarchy") || f.rule.startsWith("composition"))).toEqual([]);
  });

  it("flags a display numeral larger than the H1 and an action below the fold", () => {
    const layout = empty();
    layout.texts = [text("h1", 100, 48), text("span", 300, 120, { selector: "#count", text: "37" }), text("p", 500, 18)];
    layout.controls = [{ x: 40, y: 1400, w: 160, h: 48, selector: "a.btn", text: "Book", filled: true }];
    const rules = analyzeLayout(layout).findings.map((f) => f.rule);
    expect(rules).toContain("hierarchy-focal");
    expect(rules).toContain("hierarchy-action");
  });

  it("applies the WCAG spacing exception to small targets", () => {
    const layout = empty(375, 812);
    layout.targets = [
      { x: 10, y: 10, w: 16, h: 16, selector: "a.lonely", text: "x", filled: false },
      { x: 10, y: 100, w: 16, h: 16, selector: "a.one", text: "1", filled: false },
      { x: 28, y: 100, w: 16, h: 16, selector: "a.two", text: "2", filled: false },
    ];
    const tap = analyzeLayout(layout).findings.find((f) => f.rule === "tap-target");
    expect(tap?.message).toMatch(/^2 tappable/);
  });
});

describe("hierarchy and composition (real browser)", () => {
  it("reports weak hierarchy, overlap, clipping, repeated bands and small targets", async () => {
    const result = await inspectPage({ url: fixture("weak-hierarchy.html"), dna, widths: [375, 1280] });
    const [mobile, desktop] = result.viewports;
    const rules = (v: typeof mobile) => v!.findings.map((f) => f.rule);
    for (const v of [mobile, desktop]) {
      expect(rules(v)).toEqual(
        expect.arrayContaining(["hierarchy-h1", "hierarchy-scale", "hierarchy-action", "composition-overlap", "composition-clipped", "composition-rhythm"]),
      );
    }
    expect(rules(mobile)).toContain("tap-target");
    expect(rules(desktop)).not.toContain("tap-target");
    expect(desktop!.metrics?.composition.repeatedRun).toBe(4);
    expect(desktop!.metrics?.hierarchy.headings.slice(0, 2)).toEqual([22, 30]);
  }, 60_000);

  it("uses device-like first-screen heights", () => {
    expect(viewportHeight(375)).toBe(812);
    expect(viewportHeight(768)).toBe(1024);
    expect(viewportHeight(1500)).toBe(900);
  });
});
