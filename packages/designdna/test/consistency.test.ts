import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { describe, expect, it } from "vitest";
import { compareSnapshots, inspectSite, validateDesignDna, type PageSnapshot, type TextSample } from "../src/index.js";
import { run } from "../src/cli.js";

const text = (over: Partial<TextSample>): TextSample => ({
  selector: "x",
  tag: "p",
  text: "Hello",
  fontFamily: "Fraunces, serif",
  fontSize: 17,
  fontWeight: 400,
  color: "rgb(43, 33, 24)",
  background: "rgb(246, 240, 228)",
  ...over,
});
const page = (h1Size: number, radius = "4px", bg = "rgb(246, 240, 228)"): PageSnapshot => ({
  url: "x",
  width: 1280,
  scrollWidth: 1280,
  pageBackground: bg,
  samples: [text({ tag: "h1", fontSize: h1Size, fontWeight: 700 }), text({}), text({})],
  controls: [{ text: "Go", background: "rgb(180, 68, 28)", color: "rgb(255, 250, 241)", borderRadius: radius, fontFamily: "Fraunces" }],
  fontsAvailable: {},
});

describe("compareSnapshots", () => {
  it("finds nothing when pages share their styles", () => {
    expect(compareSnapshots([{ name: "/", snapshot: page(40) }, { name: "/a", snapshot: page(40) }])).toEqual([]);
  });

  it("needs at least two pages", () => {
    expect(compareSnapshots([{ name: "/", snapshot: page(40) }])).toEqual([]);
  });

  it("reports headings, buttons and backgrounds that drift", () => {
    const findings = compareSnapshots([
      { name: "/", snapshot: page(40) },
      { name: "/hours", snapshot: page(40) },
      { name: "/about", snapshot: page(56, "999px", "rgb(255, 255, 255)") },
    ]);
    expect(findings.map((f) => f.rule)).toEqual(["consistency-h1", "consistency-background", "consistency-button"]);
    expect(findings[0]!.examples).toEqual(["Fraunces 40px/700: /, /hours", "Fraunces 56px/700: /about"]);
    expect(findings[1]!.examples[1]).toBe("#ffffff: /about");
  });

  it("flags too many corner radii", () => {
    const findings = compareSnapshots(["0px", "4px", "8px", "999px"].map((r, i) => ({ name: `/${i}`, snapshot: page(40, r) })));
    expect(findings.map((f) => f.rule)).toContain("consistency-radius");
  });
});

describe("inspectSite (real browser)", () => {
  const dna = validateDesignDna(
    readFileSync(fileURLToPath(new URL("../../../examples/bakery.design-dna.md", import.meta.url)), "utf8"),
  ).dna!;
  const url = (name: string) => pathToFileURL(fileURLToPath(new URL(`./fixtures/site/${name}`, import.meta.url))).href;

  it("compares pages and writes a site report", async () => {
    const outDir = mkdtempSync(join(tmpdir(), "dna-site-"));
    const result = await inspectSite({ urls: [url("home.html"), url("hours.html"), url("about.html")], dna, widths: [1280], outDir });
    expect(result.pages).toHaveLength(3);
    const rules = result.consistency[0]!.findings.map((f) => f.rule);
    expect(rules).toEqual(expect.arrayContaining(["consistency-h1", "consistency-background", "consistency-button"]));
    const report = readFileSync(join(outDir, "report.md"), "utf8");
    expect(report).toContain("## Consistency across pages");
    expect(report).toContain("[about.html](page-3/report.md)");
    expect(readFileSync(join(outDir, "page-1", "report.md"), "utf8")).toContain("## 1280px");
    expect(readFileSync(join(outDir, "report.json"), "utf8")).not.toContain('"snapshot"');
    const summary = readFileSync(join(outDir, "summary.md"), "utf8");
    expect(summary).toContain("3 page(s)");
    expect(summary).toContain("<summary>Consistency across pages</summary>");
  }, 60_000);

  it("runs from the CLI with several URLs", async () => {
    const outDir = mkdtempSync(join(tmpdir(), "dna-site-cli-"));
    const dnaFile = fileURLToPath(new URL("../../../examples/bakery.design-dna.md", import.meta.url));
    let output = "";
    const out = { write: (s: string) => (output += s) };
    await run(["inspect", url("home.html"), url("hours.html"), "--dna", dnaFile, "--width", "1280", "--out", outDir], out, out);
    expect(output).toContain("consistency 1280px");
    expect(output).toContain("consistent");
  }, 60_000);
});
