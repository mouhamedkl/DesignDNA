import { copyFileSync, existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { describe, expect, it } from "vitest";
import { compareFiles, inspectPage, validateDesignDna } from "../src/index.js";

const dna = validateDesignDna(
  readFileSync(fileURLToPath(new URL("../../../examples/bakery.design-dna.md", import.meta.url)), "utf8"),
).dna!;
const fixture = fileURLToPath(new URL("./fixtures/on-dna.html", import.meta.url));

describe("visual regression (real browser)", () => {
  it("creates a baseline, finds no change on a rerun, then finds and locates a change", async () => {
    const dir = mkdtempSync(join(tmpdir(), "dna-regress-"));
    const page = join(dir, "page.html");
    copyFileSync(fixture, page);
    const run = () =>
      inspectPage({ url: pathToFileURL(page).href, dna, widths: [375], outDir: join(dir, "report"), baseline: join(dir, "baseline") });

    const first = await run();
    expect(first.viewports[0]!.regression?.status).toBe("created");
    expect(existsSync(join(dir, "baseline", "screenshot-375.png"))).toBe(true);

    const second = await run();
    expect(second.viewports[0]!.regression).toMatchObject({ status: "unchanged", ratio: 0 });

    writeFileSync(page, readFileSync(page, "utf8").replace("Order for tomorrow", "Order now for tomorrow morning"));
    const third = await run();
    const v = third.viewports[0]!;
    expect(v.regression?.status).toBe("changed");
    expect(v.findings.map((f) => f.rule)).toContain("visual-change");
    expect(existsSync(join(dir, "report", "diff-375.png"))).toBe(true);
    // The change is the call-to-action line, below the heading and the slip.
    const region = v.regression!.regions![0]!;
    expect(region.y).toBeGreaterThan(100);
    expect(region.y).toBeLessThan(260);
    expect(readFileSync(join(dir, "report", "report.md"), "utf8")).toContain("Baseline: **changed**");
    expect(readFileSync(join(dir, "report", "summary.md"), "utf8")).toContain("Visual changes against the baseline");
  }, 60_000);

  it("reports a size change between two screenshots", async () => {
    const dir = mkdtempSync(join(tmpdir(), "dna-compare-"));
    const a = await inspectPage({ url: pathToFileURL(fixture).href, dna, widths: [375], outDir: join(dir, "a") });
    const b = await inspectPage({ url: pathToFileURL(fixture).href, dna, widths: [400], outDir: join(dir, "b") });
    expect(a.viewports[0]!.screenshot).toBe("screenshot-375.png");
    expect(b.viewports[0]!.screenshot).toBe("screenshot-400.png");
    const diff = await compareFiles(join(dir, "a", "screenshot-375.png"), join(dir, "b", "screenshot-400.png"), join(dir, "d.png"));
    expect(diff.before.width).toBe(375);
    expect(diff.after.width).toBe(400);
    expect(diff.changedPixels).toBeGreaterThan(0);
    expect(existsSync(join(dir, "d.png"))).toBe(true);
  }, 60_000);
});
