import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { describe, expect, it } from "vitest";
import { inspectPage, validateDesignDna } from "../src/index.js";

const dna = validateDesignDna(
  readFileSync(fileURLToPath(new URL("../../../examples/bakery.design-dna.md", import.meta.url)), "utf8"),
).dna!;
const fixture = (name: string) => pathToFileURL(fileURLToPath(new URL(`./fixtures/${name}`, import.meta.url))).href;

describe("inspectPage (real browser)", () => {
  it("reports off-DNA problems on a generic page and writes screenshots", async () => {
    const outDir = mkdtempSync(join(tmpdir(), "dna-inspect-"));
    const result = await inspectPage({ url: fixture("off-dna.html"), dna, widths: [375], outDir });
    const rules = result.viewports[0]!.findings.map((f) => f.rule);
    expect(rules).toEqual(
      expect.arrayContaining(["overflow", "contrast", "off-dna-font", "off-palette", "tiny-text", "avoid-purple-blue-gradient"]),
    );
    const gradient = result.viewports[0]!.findings.find((f) => f.rule === "avoid-purple-blue-gradient")!;
    expect(gradient.severity).toBe("error");
    expect(gradient.examples[0]).toContain("section.hero");
    expect(result.avoid?.find((a) => a.item === "Purple-to-blue gradients.")).toMatchObject({
      check: "purple-blue-gradient",
      found: true,
    });
    expect(result.errors).toBeGreaterThan(0);
    expect(existsSync(join(outDir, "screenshot-375.png"))).toBe(true);
    const report = readFileSync(join(outDir, "report.md"), "utf8");
    expect(report).toContain("## 375px");
    expect(report).toContain("**Found automatically:** Purple-to-blue gradients.");
    expect(report).not.toContain("[ ] Not present: Purple-to-blue gradients.");
    // Items no browser check covers stay in the manual list.
    expect(report).toContain("[ ] Not present: Full-bleed stock photo hero with centered headline.");
    const summary = readFileSync(join(outDir, "summary.md"), "utf8");
    expect(summary).toContain("### ❌ Design DNA check: Crumb & Hearth");
    expect(summary).toContain("| off-dna.html | 375px |");
    expect(summary).toContain("`contrast` (off-dna.html, 375px)");
    expect(summary).toContain("`avoid-purple-blue-gradient` (off-dna.html, 375px)");
    expect(summary).not.toContain("![");
  }, 60_000);

  it("finds no layout, contrast or palette issues on a page that follows the DNA", async () => {
    const result = await inspectPage({ url: fixture("on-dna.html"), dna, widths: [375, 1280] });
    for (const v of result.viewports) {
      // Fraunces is not installed on test machines, so only missing-font may appear.
      expect(v.findings.filter((f) => f.rule !== "missing-font")).toEqual([]);
    }
    expect(result.avoid?.filter((a) => a.check).every((a) => !a.found)).toBe(true);
  }, 60_000);
});
