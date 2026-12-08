import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { detectProject, renderDetection, toShadcn, validateDesignDna } from "../src/index.js";
import { run } from "../src/cli.js";

const fixture = fileURLToPath(new URL("./fixtures/shadcn-app", import.meta.url));

describe("detectProject", () => {
  it("finds the stack, component libraries, fonts and colors", async () => {
    const d = await detectProject(fixture);
    expect(d.frameworks).toEqual(["Next.js", "React"]);
    expect(d.styling).toContain("Tailwind CSS v4 (CSS config)");
    expect(d.styling).not.toContain("Tailwind CSS");
    expect(d.componentLibraries).toEqual(expect.arrayContaining(["shadcn/ui", "Radix UI primitives"]));
    expect(d.componentLibraries).not.toContain("Ant Design"); // node_modules is skipped
    expect(d.iconLibraries).toEqual(["Lucide"]);
    expect(d.fonts.map((f) => f.family)).toEqual(expect.arrayContaining(["Geist", "Geist Mono", "Inter", "Space Grotesk"]));
    expect(d.namedColors).toContainEqual(expect.objectContaining({ name: "--background", value: "#ffffff" }));
    expect(d.namedColors.find((c) => c.name === "--primary")?.value).toMatch(/^oklch/);
    expect(d.frequentColors[0]).toEqual({ value: "#18181b", count: 2 });
    expect(d.darkMode).toBe(true);
  });

  it("renders Markdown and suggests the shadcn token format", async () => {
    const md = renderDetection(await detectProject(fixture));
    expect(md).toContain("**Component libraries:** shadcn/ui");
    expect(md).toContain("--format shadcn");
  });

  it("prints JSON from the CLI", async () => {
    let text = "";
    const out = { write: (s: string) => (text += s) };
    expect(await run(["detect", fixture, "--json"], out, out)).toBe(0);
    expect(JSON.parse(text).frameworks).toContain("Next.js");
  });
});

describe("toShadcn", () => {
  const dna = validateDesignDna(
    readFileSync(fileURLToPath(new URL("../../../examples/ev-charging.design-dna.md", import.meta.url)), "utf8"),
  ).dna!;

  it("maps DNA roles onto shadcn variables", () => {
    const css = toShadcn(dna);
    expect(css).toContain("--background: #0b0f14;");
    expect(css).toContain("--primary: #3dff8f;");
    expect(css).toContain("--primary-foreground: #0b0f14;"); // dark text on the bright green
    expect(css).toContain("--muted-foreground: #8494a7;");
    expect(css).toContain("--radius: 6px;");
    expect(css).toMatch(/--border: #[0-9a-f]{6};/);
    expect(css).toContain('--font-sans: "IBM Plex Sans"');
  });
});
