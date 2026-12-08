import { describe, expect, it } from "vitest";
import { computeSeed, typeCatalog } from "../src/index.js";
import { run } from "../src/cli.js";

describe("computeSeed", () => {
  it("matches the worked example in SKILL.md", () => {
    expect(computeSeed("Crux Yard")).toEqual({
      total: 114,
      source: "Motion and machines",
      ground: "Light",
      type: "Rounded, humanist or expressive display face",
      hue: 318,
      fonts: ["Shrikhand", "Quicksand", "Righteous"],
      composition: "Object first",
    });
  });

  it("offers three distinct catalog faces of the seeded category", () => {
    for (const name of ["Tidewell", "Bin Day", "Tally", "Maison Ferrand", "Loop Club"]) {
      const seed = computeSeed(name);
      expect(new Set(seed.fonts).size).toBe(3);
      expect(typeCatalog[seed.type]).toEqual(expect.arrayContaining(seed.fonts));
    }
  });

  it("ignores case, spaces, digits and accents", () => {
    expect(computeSeed("café 24").total).toBe(computeSeed("CAFE").total);
  });

  it("prints the seed from the CLI", async () => {
    let text = "";
    const out = { write: (s: string) => (text += s) };
    expect(await run(["seed", "Crux", "Yard"], out, out)).toBe(0);
    expect(text).toContain("total:  114");
    expect(text).toContain("hue:    318 (magenta)");
    expect(text).toContain("fonts:  Shrikhand, Quicksand, Righteous");
    expect(text).toContain("layout: Object first");
  });
});

describe("layout reference", () => {
  it("lists the compositions the CLI uses, in order", async () => {
    const { readFileSync } = await import("node:fs");
    const md = readFileSync(new URL("../../../skills/design-dna/references/layout.md", import.meta.url), "utf8");
    const { compositions } = await import("../src/index.js");
    const names = [...md.matchAll(/^(\d)\. \*\*(.+?)\.\*\*/gm)].map((m) => m[2]);
    expect(names.map((n) => n!.toLowerCase())).toEqual(compositions.map((c) => c.toLowerCase()));
  });
});

describe("type catalog reference", () => {
  it("matches the catalog the CLI uses", async () => {
    const { readFileSync } = await import("node:fs");
    const md = readFileSync(new URL("../../../skills/design-dna/references/type-catalog.md", import.meta.url), "utf8");
    const { typeCatalog: catalog, typeCategories } = await import("../src/index.js");
    typeCategories.forEach((category, i) => {
      const section = md.split(`## ${i}. ${category}\n`)[1]!.split("\n## ")[0]!;
      const faces = [...section.matchAll(/^\d+\. (.+)$/gm)].map((m) => m[1]);
      expect(faces).toEqual(catalog[category]);
    });
  });
});
