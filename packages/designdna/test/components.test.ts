import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { defaultComponents, renderComponentGuide, validateDesignDna } from "../src/index.js";
import { run } from "../src/cli.js";

const path = (name: string) => fileURLToPath(new URL(`../../../examples/${name}`, import.meta.url));
const bakery = readFileSync(path("bakery.design-dna.md"), "utf8");
const withComponents = (yaml: string) => bakery.replace(/components:\n[\s\S]*?\nsignatures:/, `${yaml}\nsignatures:`);

describe("components in design-dna.md", () => {
  it("accepts the example components", () => {
    const result = validateDesignDna(bakery);
    expect(result.errors).toEqual([]);
    expect(Object.keys(result.dna!.components!)).toEqual(["order-button", "batch-counter", "order-slip"]);
  });

  it("rejects colors that are not in the palette", () => {
    const result = validateDesignDna(withComponents("components:\n  chip:\n    look: Small.\n    fill: blue"));
    expect(result.ok).toBe(false);
    expect(result.errors[0]!.path).toBe("components.chip.fill");
  });

  it("warns about low contrast and missing focus states", () => {
    const result = validateDesignDna(
      withComponents("components:\n  ghost-button:\n    look: Quiet.\n    fill: flour\n    text: crust"),
    );
    expect(result.ok).toBe(true);
    const paths = result.warnings.map((w) => w.path);
    expect(paths).toContain("components.ghost-button.text");
    expect(paths).toContain("components.ghost-button.states");
  });
});

describe("renderComponentGuide", () => {
  const dna = validateDesignDna(bakery).dna!;

  it("lists each component with colors, contrast and states", () => {
    const md = renderComponentGuide(dna);
    expect(md).toContain("## order-button (button)");
    expect(md).toContain("| fill | ember `#b4441c` | `var(--color-ember)` |");
    expect(md).toMatch(/Text contrast: \d+\.\d\d:1\./);
    expect(md).toContain("- **focus**: 2px char outline");
    expect(md).not.toContain("starting points");
  });

  it("falls back to role-based components when the DNA has none", () => {
    const { components: _, ...bare } = dna;
    const md = renderComponentGuide(bare);
    expect(md).toContain("starting points derived from the");
    expect(md).toContain("## primary-button (button)");
    expect(defaultComponents(bare)["primary-button"]!.text).toBe("crust");
  });

  it("writes the guide from the CLI", async () => {
    let text = "";
    const out = { write: (s: string) => (text += s) };
    expect(await run(["components", path("ev-charging.design-dna.md")], out, out)).toBe(0);
    expect(text).toContain("# Voltline component guidelines");
  });
});
