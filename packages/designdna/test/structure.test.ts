import { readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { describe, expect, it } from "vitest";
import { analyzeStructure, classifyNav, inspectPage, validateDesignDna, type DesignDna } from "../src/index.js";
import type { LayoutSnapshot } from "../src/layout.js";

const read = (name: string) => readFileSync(fileURLToPath(new URL(`../../../examples/${name}`, import.meta.url)), "utf8");
const bakery = read("bakery.design-dna.md");
const ev = read("ev-charging.design-dna.md");
const paths = (source: string) => validateDesignDna(source).warnings.map((w) => w.path);

describe("layout spec checks (validate)", () => {
  it("accepts a structured grid, spacing, navigation and page sections", () => {
    const dna = validateDesignDna(ev).dna!;
    expect(dna.layout.grid).toMatchObject({ columns: 12, gutter: 16, mobile: { columns: 4 } });
    expect(dna.layout.navigation?.mobile).toBe("bottom-tabs");
    expect(dna.pages?.[0]?.sections?.map((s) => s.width)).toEqual(["full", "narrow"]);
  });

  it("still accepts a free-text grid, with a warning", () => {
    const result = validateDesignDna(bakery.replace(/  grid:\n(    .*\n)+/, "  grid: One narrow column.\n"));
    expect(result.ok).toBe(true);
    expect(result.warnings.map((w) => w.path)).toEqual(["layout.grid"]);
  });

  it("warns about a grid and spacing that do not agree", () => {
    expect(paths(ev.replace("gutter: 16", "gutter: 18"))).toEqual(["layout.grid.gutter"]);
    expect(paths(ev.replace("scale: [4, 8, 12, 16, 24, 40, 64]", "scale: [4, 8, 13, 12, 16, 24, 40, 64]"))).toEqual([
      "layout.spacing.scale",
      "layout.spacing.scale",
    ]);
    expect(paths(ev.replace("section: [24, 64]", "section: [64]"))).toEqual(["layout.spacing.section", "pages.0.sections.1.space"]);
    expect(paths(ev.replace("section: [24, 64]", "section: [30, 64]"))).toEqual(["layout.spacing.section", "pages.0.sections.1.space"]);
    expect(paths(ev.replace("    mobile: { columns: 4, gutter: 12, margin: 12 }\n", ""))).toEqual(["layout.grid.mobile"]);
  });

  it("checks the navigation against phones and the number of items", () => {
    expect(paths(ev.replace("    mobile: bottom-tabs\n", ""))).toEqual(["layout.navigation.mobile"]);
    expect(paths(ev.replace("items: [Map, Route planner, Saved]", "items: [a, b, c, d, e, f]"))).toEqual(["layout.navigation.items"]);
    expect(paths(ev.replace(/  navigation:\n(    .*\n)+/, ""))).toEqual(["layout.navigation"]);
    expect(paths(ev.replace("pattern: icon-rail", "pattern: hamburger"))).toEqual([]);
    expect(validateDesignDna(ev.replace("pattern: icon-rail", "pattern: hamburger")).errors[0]?.path).toBe("layout.navigation.pattern");
  });

  it("asks sections to vary in density and width", () => {
    const flat = ev.replace("{ name: Best charger panel, density: balanced, width: narrow, space: 24 }", "{ name: Best charger panel, density: compact, width: full }");
    expect(paths(flat)).toEqual(["pages.0.sections.1"]);
  });
});

describe("classifyNav", () => {
  const vp = { width: 375, height: 812 };
  it("tells the patterns apart", () => {
    expect(classifyNav([{ x: 0, y: 750, w: 375, h: 62, links: 4, fixed: true, toggle: false }], vp).kind).toBe("bottom-tabs");
    expect(classifyNav([{ x: 0, y: 0, w: 72, h: 900, links: 5, fixed: true, toggle: false }], { width: 1280, height: 800 }).kind).toBe("icon-rail");
    expect(classifyNav([{ x: 0, y: 0, w: 260, h: 900, links: 9, fixed: false, toggle: false }], { width: 1280, height: 800 }).kind).toBe("sidebar");
    expect(classifyNav([{ x: 0, y: 0, w: 375, h: 56, links: 1, fixed: true, toggle: true }], vp)).toEqual({ kind: "menu", links: 1, sticky: true });
    expect(classifyNav([{ x: 0, y: 0, w: 1280, h: 64, links: 6, fixed: false, toggle: false }], { width: 1280, height: 800 }).kind).toBe("top-bar");
    expect(classifyNav([], vp).kind).toBe("none");
  });
});

describe("analyzeStructure", () => {
  const dna = validateDesignDna(bakery).dna! as DesignDna;
  const snapshot = (over: Partial<LayoutSnapshot>): LayoutSnapshot => ({
    viewport: { width: 375, height: 812 },
    pageHeight: 812,
    texts: [],
    media: [],
    controls: [],
    targets: [],
    sections: [],
    clipped: [],
    offscreen: [],
    ...over,
  });
  const text = (x: number, w: number) => ({ x, y: 100, w, h: 20, tag: "p", selector: "main > p", text: "x", fontSize: 17, fontWeight: 400 });

  it("passes a page that follows the grid and scale", () => {
    const layout = snapshot({
      texts: [text(20, 335), text(20, 335)],
      spacings: Array(12).fill(20),
      navs: [{ x: 0, y: 0, w: 375, h: 56, links: 0, fixed: false, toggle: true }],
    });
    expect(analyzeStructure(dna, layout)).toEqual([]);
  });

  it("reports text in the margin, off-scale spacing and the wrong navigation", () => {
    const layout = snapshot({
      texts: [text(0, 375), text(4, 360), text(20, 335)],
      spacings: [...Array(8).fill(15), ...Array(4).fill(20)],
      navs: [{ x: 0, y: 750, w: 375, h: 62, links: 3, fixed: true, toggle: false }],
    });
    const findings = analyzeStructure(dna, layout);
    expect(findings.map((f) => f.rule)).toEqual(["structure-navigation", "structure-margin", "structure-spacing"]);
    expect(findings[0]!.message).toContain("is menu, but the page shows a bottom-tabs");
    expect(findings[2]!.examples).toEqual(["15px used 8 time(s)"]);
  });
});

describe("structure checks (real browser)", () => {
  it("finds bottom tabs and an off-scale page", async () => {
    const url = pathToFileURL(fileURLToPath(new URL("./fixtures/off-structure.html", import.meta.url))).href;
    const result = await inspectPage({ url, dna: validateDesignDna(bakery).dna!, widths: [375] });
    const rules = result.viewports[0]!.findings.filter((f) => f.rule.startsWith("structure-"));
    expect(rules.map((f) => f.rule).sort()).toEqual(["structure-margin", "structure-navigation", "structure-spacing"]);
    expect(rules.find((f) => f.rule === "structure-navigation")!.message).toContain("bottom-tabs");
  }, 60_000);
});

describe("layout reference", () => {
  it("lists the navigation patterns the schema accepts, in order", async () => {
    const { navPatterns } = await import("../src/index.js");
    const md = readFileSync(fileURLToPath(new URL("../../../skills/design-dna/references/layout.md", import.meta.url)), "utf8");
    const section = md.split("## 4. Navigation")[1]!.split("\n## ")[0]!;
    expect([...section.matchAll(/^- \*\*([a-z-]+)\*\*:/gm)].map((m) => m[1])).toEqual([...navPatterns]);
  });
});
