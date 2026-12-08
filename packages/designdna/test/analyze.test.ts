import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { analyzeSnapshot, firstFamily, parseCssColor, validateDesignDna } from "../src/index.js";
import type { PageSnapshot, TextSample } from "../src/collect.js";

const dna = validateDesignDna(
  readFileSync(fileURLToPath(new URL("../../../examples/bakery.design-dna.md", import.meta.url)), "utf8"),
).dna!;

const sample = (over: Partial<TextSample> = {}): TextSample => ({
  selector: "p",
  tag: "p",
  text: "Hello",
  fontFamily: '"Atkinson Hyperlegible", system-ui',
  fontSize: 17,
  fontWeight: 400,
  color: "rgb(43, 33, 24)",
  background: "rgb(246, 240, 228)",
  ...over,
});
const snap = (samples: TextSample[], over: Partial<PageSnapshot> = {}): PageSnapshot => ({
  url: "x",
  width: 375,
  scrollWidth: 375,
  pageBackground: "rgb(246, 240, 228)",
  samples,
  controls: [],
  fontsAvailable: { Fraunces: true, "Atkinson Hyperlegible": true },
  ...over,
});
const rules = (s: PageSnapshot) => analyzeSnapshot(dna, s).map((f) => f.rule);

describe("analyzeSnapshot", () => {
  it("finds nothing on a page that follows the DNA", () => {
    expect(analyzeSnapshot(dna, snap([sample()]))).toEqual([]);
  });

  it("flags low contrast, with a lower bar for large text", () => {
    const light = { color: "rgb(201, 191, 174)" };
    expect(rules(snap([sample(light)]))).toContain("contrast");
    const mid = { color: "rgb(150, 120, 90)" }; // about 3.4:1 on flour
    expect(rules(snap([sample(mid)]))).toContain("contrast");
    expect(rules(snap([sample({ ...mid, fontSize: 28 })]))).not.toContain("contrast");
  });

  it("flags fonts and colors outside the DNA, grouped", () => {
    const findings = analyzeSnapshot(
      dna,
      snap([
        sample({ fontFamily: "Inter, sans-serif" }),
        sample({ fontFamily: "Inter, sans-serif" }),
        sample({ background: "rgb(109, 40, 217)", color: "rgb(255, 255, 255)" }),
      ]),
    );
    const font = findings.find((f) => f.rule === "off-dna-font");
    expect(font?.message).toMatch(/2 element\(s\) use "Inter"/);
    const colors = findings.filter((f) => f.rule === "off-palette").map((f) => f.message);
    expect(colors.some((m) => m.includes("#6d28d9 (background)"))).toBe(true);
    expect(colors.some((m) => m.includes("#ffffff (text)"))).toBe(true);
  });

  it("tolerates colors very close to the palette", () => {
    expect(rules(snap([sample({ color: "rgb(45, 34, 25)" })]))).not.toContain("off-palette");
  });

  it("flags missing fonts, sideways scrolling and tiny text", () => {
    const r = rules(
      snap([sample({ fontSize: 10 })], { scrollWidth: 900, fontsAvailable: { Fraunces: false } }),
    );
    expect(r).toEqual(expect.arrayContaining(["missing-font", "overflow", "tiny-text"]));
  });
});

describe("helpers", () => {
  it("parses computed colors", () => {
    expect(parseCssColor("rgb(1, 2, 3)")).toEqual([1, 2, 3]);
    expect(parseCssColor("rgba(0, 0, 0, 0)")).toBeUndefined();
    expect(parseCssColor("rgb(10 20 30 / 50%)")).toEqual([10, 20, 30]);
  });

  it("reads the first font family", () => {
    expect(firstFamily('"Atkinson Hyperlegible", system-ui')).toBe("Atkinson Hyperlegible");
  });
});
