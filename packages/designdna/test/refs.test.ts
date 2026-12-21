import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  compareDnaWithReference,
  dnaTraits,
  findConventions,
  groundTone,
  launchBrowser,
  profileReferences,
  referenceNames,
  validateDesignDna,
  type ReferenceProfile,
} from "../src/index.js";
import type { Browserish } from "../src/inspect.js";

const dna = validateDesignDna(
  readFileSync(fileURLToPath(new URL("../../../examples/bakery.design-dna.md", import.meta.url)), "utf8"),
).dna!;

const saas = (name: string, accent: string) =>
  `data:text/html,${encodeURIComponent(`<!doctype html><html><head><title>${name}</title><style>
body{margin:0;font:16px/1.5 Helvetica,Arial,sans-serif;background:#fff;color:#111}
header{display:flex;gap:24px;padding:20px 40px;position:sticky;top:0;background:#fff}
.hero{text-align:center;padding:120px 0}
h1{font-size:56px;margin:0}
.btn{display:inline-block;padding:12px 24px;background:${accent};color:#fff;border-radius:8px;margin:8px}
.cards{display:flex;gap:24px;padding:40px}
.card{width:300px;height:200px;border:1px solid #ddd;border-radius:8px}
</style></head><body>
<header><a href="#">${name}</a><a href="#">Product</a><a href="#">Pricing</a><a href="#">Docs</a><a href="#">Login</a></header>
<section class="hero"><h1>The platform for modern teams</h1><p>Ship faster with ${name}.</p><a class="btn" href="#">Start free</a><a class="btn" href="#">Book a demo</a></section>
<section class="cards"><div class="card">One</div><div class="card">Two</div><div class="card">Three</div></section>
</body></html>`)}`;

const odd = `data:text/html,${encodeURIComponent(`<!doctype html><html><head><title>Odd</title><style>
body{margin:0;font:18px Georgia,serif;background:#1d1a14;color:#f2e8d0}
h1{font:700 200px/0.9 Georgia,serif;margin:40px}
</style></head><body><h1>Odd one</h1><p style="margin:40px;max-width:40ch">${"Words. ".repeat(60)}</p></body></html>`)}`;

describe("reference names", () => {
  it("adds the path, then the title, only when references share a domain", () => {
    const p = (url: string, title = "") => ({ url, measures: title ? ({ title } as ReferenceProfile["measures"]) : undefined });
    const names = referenceNames([
      p("http://localhost:4000/home.html"),
      p("http://localhost:4000/about.html"),
      p("http://localhost:4000/"),
      p("https://www.example.com/pricing"),
      p("https://shop.test/a?x=1", "Shop A"),
      p("https://shop.test/a?x=1#top", "Shop B"),
    ]);
    expect([...names.values()]).toEqual([
      "localhost/home.html",
      "localhost/about.html",
      "localhost/",
      "example.com",
      'shop.test/a?x=1 "Shop A"',
      'shop.test/a?x=1 "Shop B"',
    ]);
  });
});

describe("reference traits", () => {
  it("names grounds by lightness and tint", () => {
    expect(groundTone([255, 255, 255])).toBe("light neutral");
    expect(groundTone([12, 12, 14])).toBe("dark neutral");
    expect(groundTone([230, 80, 20])).toMatch(/^color field/);
    expect(groundTone([246, 238, 220])).toMatch(/^light (orange|yellow)/);
  });

  it("finds traits shared by most references", () => {
    const p = (url: string, traits: string[]): ReferenceProfile => ({ url, traits, screenshots: [] });
    const conventions = findConventions([p("a", ["x", "y"]), p("b", ["x", "z"]), p("c", ["x", "y"]), p("d", ["w"])]);
    expect(conventions.map((c) => c.trait)).toEqual(["x"]);
    expect(conventions[0]!.count).toBe(3);
    expect(findConventions([p("a", ["x", "y"]), p("b", ["x", "y"]), p("c", ["x"])]).map((c) => c.trait)).toEqual(["x", "y"]);
    expect(findConventions([p("a", ["x"])])).toEqual([]);
  });

  it("describes a Design DNA in the same vocabulary", () => {
    const t = dnaTraits(dna);
    expect(t.some((x) => x.startsWith("ground: light"))).toBe(true);
    expect(t).toContain("display type: serif");
  });

  it("flags a DNA that shares face, colors and composition with one reference", () => {
    const bg = dna.color.palette[dna.color.roles.background!]!.value;
    const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
    const copy: ReferenceProfile = {
      url: "https://copy.example",
      traits: [],
      screenshots: [],
      measures: {
        title: "",
        display: { family: dna.typography.display.family, generic: "serif" },
        body: { family: dna.typography.body.family, generic: "sans" },
        uppercaseShare: 0,
        ground: hex(bg),
        nav: { kind: "none", links: 0, sticky: false },
        hero: { actions: 1, media: 0, words: 20 },
        screens: 3,
        imagery: 0,
      },
    };
    const match = compareDnaWithReference(dna, copy);
    expect(match.tooClose).toBe(true);
    expect(match.shared.length).toBeGreaterThanOrEqual(3);
  });
});

describe("profileReferences (real browser)", () => {
  let browser: Browserish;
  beforeAll(async () => {
    browser = await launchBrowser();
  }, 30_000);
  afterAll(async () => {
    await browser?.close();
  });

  it("measures pages, finds conventions and writes a report", async () => {
    const outDir = mkdtempSync(join(tmpdir(), "dna-refs-"));
    const result = await profileReferences({
      urls: [saas("Acme", "#2563eb"), saas("Globex", "#1d4ed8"), saas("Initech", "#3b82f6"), odd],
      outDir,
      browser,
      dna,
    });
    expect(result.profiles.every((p) => !p.error)).toBe(true);
    const acme = result.profiles[0]!.measures!;
    expect(acme.nav.kind).toBe("top bar");
    expect(acme.nav.sticky).toBe(true);
    expect(acme.hero.actions).toBe(2);
    expect(acme.radius).toBe(8);
    expect(result.profiles[3]!.measures!.display?.generic).toBe("serif");
    const traits = result.conventions.map((c) => c.trait);
    expect(traits).toContain("ground: light neutral");
    expect(traits).toContain("composition: centered hero");
    expect(traits).toContain("row of equal cards");
    expect(traits.some((t) => t.startsWith("accent: "))).toBe(true);
    expect(result.dna?.matches).toHaveLength(4);
    const report = readFileSync(result.report!, "utf8");
    expect(report).toContain("## Conventions of the category");
    expect(report).toContain("## Your Design DNA against the references");
    // Four inline pages: told apart by their titles, not all called "inline page".
    expect(report).toContain('inline page "Acme"');
    expect(report).toContain('inline page "Odd"');
    expect(result.profiles[0]!.screenshots).toEqual(["ref-1-1280.png", "ref-1-375.png"]);
  }, 60_000);
});
