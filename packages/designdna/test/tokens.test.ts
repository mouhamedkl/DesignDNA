import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { buildTokens, toCss, toJson, toTailwind, validateDesignDna } from "../src/index.js";
import { run } from "../src/cli.js";

const examplePath = fileURLToPath(new URL("../../../examples/bakery.design-dna.md", import.meta.url));
const dna = validateDesignDna(readFileSync(examplePath, "utf8")).dna!;
const sink = () => {
  let text = "";
  return { write: (s: string) => (text += s), text: () => text };
};

describe("buildTokens", () => {
  const tokens = buildTokens(dna);

  it("builds a modular type scale from base and ratio", () => {
    const text = Object.fromEntries(tokens.text);
    expect(text.base).toBe("1.0625rem"); // 17px
    expect(text.lg).toBe(`${Math.round((17 * 1.333) / 16 * 10000) / 10000}rem`);
    expect(text.xs).toBe(`${Math.round((17 / 1.333 ** 2) / 16 * 10000) / 10000}rem`);
  });

  it("quotes multi-word font families and keeps fallbacks", () => {
    expect(Object.fromEntries(tokens.fonts).body).toBe('"Atkinson Hyperlegible", system-ui, sans-serif');
    expect(Object.fromEntries(tokens.fonts).display).toBe("Fraunces, Georgia, serif");
  });

  it("converts the spacing scale to rem", () => {
    expect(tokens.spacingBase).toBe("0.25rem");
    expect(tokens.spacing[0]).toEqual(["1", "0.25rem"]);
    expect(tokens.spacing.at(-1)).toEqual(["7", "5.25rem"]);
  });
});

describe("formats", () => {
  it("css: palette, roles as references, fonts, radius and motion", () => {
    const css = toCss(dna);
    expect(css).toContain(":root {");
    expect(css).toContain("--color-ember: #b4441c;");
    expect(css).toContain("--color-accent: var(--color-ember);");
    expect(css).toContain("--space-3: 0.75rem;");
    expect(css).toContain("--radius-base: 2px;");
    expect(css).toContain("--duration-base: 400ms;");
  });

  it("tailwind: @theme with resolved role colors and spacing namespace", () => {
    const tw = toTailwind(dna);
    expect(tw).toContain("@theme {");
    expect(tw).toContain("--color-accent: #b4441c;");
    expect(tw).not.toContain("var(");
    expect(tw).toContain("--spacing-3: 0.75rem;");
  });

  it("json: DTCG tokens with role aliases", () => {
    const json = JSON.parse(toJson(dna));
    expect(json.color.ember).toEqual({ $type: "color", $value: "#b4441c" });
    expect(json.color.accent.$value).toBe("{color.ember}");
    expect(json.font.body.$type).toBe("fontFamily");
    expect(json.duration.base.$value).toBe("400ms");
  });
});

describe("designdna tokens", () => {
  it("prints css to stdout by default", async () => {
    const out = sink();
    expect(await run(["tokens", examplePath], out, out)).toBe(0);
    expect(out.text()).toContain(":root {");
  });

  it("writes a file with --out", async () => {
    const file = join(mkdtempSync(join(tmpdir(), "dna-tokens-")), "theme.css");
    const out = sink();
    expect(await run(["tokens", examplePath, "--format", "tailwind", "-o", file], out, out)).toBe(0);
    expect(readFileSync(file, "utf8")).toContain("@theme {");
  });

  it("rejects unknown formats and invalid files", async () => {
    const out = sink();
    expect(await run(["tokens", examplePath, "--format", "scss"], out, out)).toBe(1);
    expect(await run(["tokens", "missing.md"], out, out)).toBe(1);
  });
});
