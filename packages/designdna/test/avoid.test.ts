import { describe, expect, it } from "vitest";
import { avoidCheckFor, checkAvoidList, mergeAvoidChecks, purpleBlueGradients, type StyleFingerprint } from "../src/index.js";
import type { DesignDna } from "../src/schema.js";

const fp = (gradients: StyleFingerprint["gradients"], cardRow = false): StyleFingerprint => ({
  fonts: [],
  colors: [],
  patterns: { centeredHero: false, gradientBackground: (gradients ?? []).some((g) => g.share >= 0.1), cardRow },
  gradients,
});

describe("avoid list checks", () => {
  it("matches avoid items to the checks a browser can run", () => {
    expect(avoidCheckFor("Purple-to-blue gradients.")).toBe("purple-blue-gradient");
    expect(avoidCheckFor("Violet and blue gradient hero")).toBe("purple-blue-gradient");
    expect(avoidCheckFor("Gradient buttons")).toBe("gradient");
    expect(avoidCheckFor("Orange-to-pink gradients")).toBeUndefined();
    expect(avoidCheckFor("Three-column feature card grid.")).toBe("card-row");
    expect(avoidCheckFor("Full-bleed stock photo hero with centered headline.")).toBeUndefined();
    expect(avoidCheckFor("Leaf or eco-green clichés.")).toBeUndefined();
  });

  it("finds gradients that run between a purple and a blue stop only", () => {
    const purpleBlue = { selector: "section.hero", stops: [[124, 58, 237], [37, 99, 235]] as Array<[number, number, number]>, share: 0.2 };
    const indigoViolet = { selector: "h1", stops: [[99, 102, 241], [168, 85, 247]] as Array<[number, number, number]>, share: 0.02 };
    const warm = { selector: "div.sun", stops: [[249, 115, 22], [236, 72, 153]] as Array<[number, number, number]>, share: 0.5 };
    const purpleOnly = { selector: "div.p", stops: [[124, 58, 237], [91, 33, 182]] as Array<[number, number, number]>, share: 0.5 };
    expect(purpleBlueGradients(fp([purpleBlue, warm, indigoViolet, purpleOnly]))).toEqual([
      "`section.hero` (20% of the first screen)",
      "`h1` (2% of the first screen)",
    ]);
    expect(purpleBlueGradients(fp([warm, purpleOnly]))).toEqual([]);
    expect(purpleBlueGradients(fp(undefined))).toEqual([]);
  });

  it("turns a banned pattern into an error and keeps the other items for review", () => {
    const dna = { avoid: ["Purple-to-blue gradients.", "Three-column feature card grid.", "Stock photos."] } as DesignDna;
    const hero = { selector: "section.hero", stops: [[124, 58, 237], [37, 99, 235]] as Array<[number, number, number]>, share: 0.2 };
    const { checks, findings } = checkAvoidList(dna, fp([hero], true));
    expect(findings.map((f) => [f.rule, f.severity])).toEqual([
      ["avoid-purple-blue-gradient", "error"],
      ["avoid-card-row", "warning"],
    ]);
    expect(checks.map((c) => [c.check, c.found])).toEqual([
      ["purple-blue-gradient", true],
      ["card-row", true],
      [undefined, false],
    ]);
    const clean = checkAvoidList(dna, fp([]));
    expect(clean.findings).toEqual([]);
    expect(mergeAvoidChecks([clean.checks, checks]).map((c) => c.found)).toEqual([true, true, false]);
  });
});
