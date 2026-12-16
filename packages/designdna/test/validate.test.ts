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

describe("product intelligence", () => {
  const ev = readFileSync(fileURLToPath(new URL("../../../examples/ev-charging.design-dna.md", import.meta.url)), "utf8");

  it("accepts journeys and pages", () => {
    const result = validateDesignDna(ev);
    expect(result.errors).toEqual([]);
    expect(result.warnings).toEqual([]);
    expect(result.dna?.pages?.[0]?.journeys).toEqual(["find-a-free-plug"]);
  });

  it("rejects a page that names an unknown journey", () => {
    const result = validateDesignDna(ev.replace("journeys: [plan-a-route]", "journeys: [plan-a-trip]"));
    expect(result.errors.map((e) => e.path)).toEqual(["pages.1.journeys.0"]);
  });

  it("warns when density goes against frequency and expertise", () => {
    const heavy = validateDesignDna(ev.replace("frequency: weekly", "frequency: all-day").replace("expertise: mixed", "expertise: expert").replace(/density: compact\n    journeys: \[find/, "density: airy\n    journeys: [find"));
    expect(heavy.warnings.map((w) => w.path)).toContain("pages.0.density");
    const light = validateDesignDna(ev.replace("frequency: weekly", "frequency: once").replace("expertise: mixed", "expertise: newcomer"));
    expect(light.warnings.map((w) => w.path)).toEqual(expect.arrayContaining(["pages.0.density", "pages.1.density"]));
  });

  it("checks that a style blends vocabularies instead of naming a preset", () => {
    expect(validateDesignDna(ev).dna?.direction.style?.blend).toHaveLength(2);
    const preset = validateDesignDna(
      ev
        .replace("name: Grid-at-night instrumentation", "name: Technical drawing")
        .replace(/      - vocabulary: Op art\n.*\n/, "")
        .replace("    rules: [Only live data may glow; anything static stays dim]\n", ""),
    );
    expect(preset.warnings.map((w) => w.path)).toEqual([
      "direction.style.name",
      "direction.style.blend",
      "direction.style.rules",
    ]);
    const heavy = validateDesignDna(ev.replace("takes: [Line density", "takes: [a, b, c, d, Line density"));
    expect(heavy.warnings.map((w) => w.path)).toEqual(["direction.style.blend.1.takes"]);
  });

  it("warns about a journey no page serves", () => {
    const result = validateDesignDna(ev.replace("journeys: [plan-a-route]", "journeys: [find-a-free-plug]"));
    expect(result.warnings.map((w) => w.message)).toContain('Journey "plan-a-route" passes through none of the pages');
  });
});
