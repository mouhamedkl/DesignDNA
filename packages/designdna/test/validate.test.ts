import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { contrastRatio, validateDesignDna } from "../src/index.js";

const example = readFileSync(
  fileURLToPath(new URL("../../../examples/bakery.design-dna.md", import.meta.url)),
  "utf8",
);

describe("validateDesignDna", () => {
  it("accepts the bakery example with no warnings", () => {
    const result = validateDesignDna(example);
    expect(result.errors).toEqual([]);
    expect(result.warnings).toEqual([]);
    expect(result.ok).toBe(true);
    expect(result.dna?.product.name).toBe("Crumb & Hearth");
  });

  it("rejects a file without frontmatter", () => {
    const result = validateDesignDna("# Just a heading\n");
    expect(result.ok).toBe(false);
    expect(result.errors[0]?.message).toMatch(/frontmatter/);
  });

  it("reports missing required fields with their path", () => {
    const result = validateDesignDna(example.replace(/^avoid:[\s\S]*?(?=^---)/m, ""));
    expect(result.ok).toBe(false);
    expect(result.errors.map((e) => e.path)).toContain("avoid");
  });

  it("rejects color roles that point to unknown palette entries", () => {
    const result = validateDesignDna(example.replace("accent: ember", "accent: plum"));
    expect(result.ok).toBe(false);
    expect(result.errors).toContainEqual({
      path: "color.roles.accent",
      message: expect.stringMatching(/plum/),
    });
  });

  it("rejects invalid hex colors", () => {
    const result = validateDesignDna(example.replace('"#b4441c"', '"orange"'));
    expect(result.ok).toBe(false);
    expect(result.errors[0]?.path).toBe("color.palette.ember.value");
  });

  it("warns when text contrast is below WCAG AA", () => {
    const result = validateDesignDna(example.replace('"#2b2118"', '"#c9bfae"'));
    expect(result.ok).toBe(true);
    expect(result.warnings.some((w) => w.path === "color.roles.text")).toBe(true);
  });

  it("warns when no alternative directions or rationale are recorded", () => {
    const stripped = example
      .replace(/^ {2}explored:[\s\S]*?(?=^typography:)/m, "")
      .replace("## Rationale", "## Notes");
    const result = validateDesignDna(stripped);
    expect(result.ok).toBe(true);
    const paths = result.warnings.map((w) => w.path);
    expect(paths).toContain("direction.explored");
    expect(paths).toContain("(body)");
  });
});

describe("contrastRatio", () => {
  it("matches known WCAG values", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 5);
    expect(contrastRatio("#fff", "#fff")).toBeCloseTo(1, 5);
  });

  it("checks a reference study when one is recorded", () => {
    const withResearch = example.replace(
      /^typography:/m,
      "research:\n  references:\n    - url: https://one.example\n      takeaway: Shows tomorrow's batch first.\ntypography:",
    );
    const result = validateDesignDna(withResearch);
    expect(result.ok).toBe(true);
    expect(result.warnings.map((w) => w.path)).toEqual(["research.references", "research.conventions"]);
    const bad = validateDesignDna(example.replace(/^typography:/m, "research:\n  references:\n    - url: not a url\n      takeaway: x\ntypography:"));
    expect(bad.errors.map((e) => e.path)).toContain("research.references.0.url");
  });
});
