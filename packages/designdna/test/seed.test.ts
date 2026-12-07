import { describe, expect, it } from "vitest";
import { computeSeed } from "../src/index.js";
import { run } from "../src/cli.js";

describe("computeSeed", () => {
  it("matches the worked example in SKILL.md", () => {
    expect(computeSeed("Crux Yard")).toEqual({
      total: 114,
      source: "Motion and machines",
      ground: "Light",
      type: "Rounded, humanist or expressive display face",
    });
  });

  it("ignores case, spaces, digits and accents", () => {
    expect(computeSeed("café 24").total).toBe(computeSeed("CAFE").total);
  });

  it("prints the seed from the CLI", async () => {
    let text = "";
    const out = { write: (s: string) => (text += s) };
    expect(await run(["seed", "Crux", "Yard"], out, out)).toBe(0);
    expect(text).toContain("total:  114");
  });
});
