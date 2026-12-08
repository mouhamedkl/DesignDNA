import { readdir, stat, mkdir, writeFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { fingerprintInPage, thumbnailInPage, type StyleFingerprint } from "./fingerprint.js";
import { colorDistance } from "./color.js";
import { launchBrowser } from "./inspect.js";

export const DEFAULT_FONTS = new Set([
  "inter", "roboto", "arial", "helvetica", "helvetica neue", "system-ui", "-apple-system",
  "blinkmacsystemfont", "segoe ui", "ui-sans-serif", "sans-serif", "open sans",
]);

export type PatternName =
  | "centered-hero"
  | "gradient-background"
  | "card-row"
  | "default-font"
  | "purple-blue"
  | "split-hero"
  | "uniform-sections";
export const patternNames: PatternName[] = [
  "centered-hero", "gradient-background", "card-row", "default-font", "purple-blue", "split-hero", "uniform-sections",
];

export interface PageResult {
  condition: string;
  brief: string;
  file: string;
  fingerprint: StyleFingerprint;
  thumbnail: number[];
  patterns: PatternName[];
  screenshot?: string;
}

export interface ConditionScore {
  condition: string;
  pages: number;
  diversity: number;
  fontDiversity: number;
  colorDiversity: number;
  layoutDiversity: number;
  /** Share of page pairs whose first screens use a different composition (0 to 1). */
  compositionDiversity: number;
  /** Count of pages per detected composition. */
  compositions: Record<string, number>;
  genericPerPage: number;
  patternRates: Record<PatternName, number>;
}

function hue([r, g, b]: [number, number, number]): { h: number; s: number; l: number } {
  const [rr, gg, bb] = [r / 255, g / 255, b / 255];
  const max = Math.max(rr, gg, bb);
  const min = Math.min(rr, gg, bb);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return { h: 0, s: 0, l };
  const s = d / (1 - Math.abs(2 * l - 1));
  let h = max === rr ? ((gg - bb) / d) % 6 : max === gg ? (bb - rr) / d + 2 : (rr - gg) / d + 4;
  h *= 60;
  return { h: h < 0 ? h + 360 : h, s, l };
}

export function detectPatterns(fp: StyleFingerprint): PatternName[] {
  const out: PatternName[] = [];
  if (fp.patterns.centeredHero) out.push("centered-hero");
  if (fp.patterns.gradientBackground) out.push("gradient-background");
  if (fp.patterns.cardRow) out.push("card-row");
  const main = fp.fonts[0]?.family.toLowerCase();
  if (main && DEFAULT_FONTS.has(main)) out.push("default-font");
  const purpleBlue = fp.colors.some((c) => {
    const { h, s, l } = hue(c.rgb);
    return c.weight > 0.03 && h >= 230 && h <= 290 && s > 0.4 && l > 0.2 && l < 0.8;
  });
  if (purpleBlue) out.push("purple-blue");
  if (fp.layout?.composition === "split") out.push("split-hero");
  if (fp.layout?.uniformSections) out.push("uniform-sections");
  return out;
}

export function fontDistance(a: StyleFingerprint, b: StyleFingerprint): number {
  const fa = new Set(a.fonts.slice(0, 2).map((f) => f.family.toLowerCase()));
  const fb = new Set(b.fonts.slice(0, 2).map((f) => f.family.toLowerCase()));
  const union = new Set([...fa, ...fb]);
  if (!union.size) return 0;
  const inter = [...fa].filter((f) => fb.has(f)).length;
  return 1 - inter / union.size;
}

/** Weighted mean distance from each color in one set to the nearest color in the other, both ways, 0-1. */
export function colorSetDistance(a: StyleFingerprint, b: StyleFingerprint): number {
  const MAX = Math.hypot(255, 255, 255);
  const oneWay = (x: StyleFingerprint, y: StyleFingerprint) => {
    if (!x.colors.length || !y.colors.length) return 0;
    const total = x.colors.reduce((s, c) => s + c.weight, 0) || 1;
    return (
      x.colors.reduce((sum, c) => sum + c.weight * Math.min(...y.colors.map((d) => colorDistance(c.rgb, d.rgb))), 0) /
      total /
      MAX
    );
  };
  return Math.min(1, ((oneWay(a, b) + oneWay(b, a)) / 2) * 2);
}

export function thumbnailDistance(a: number[], b: number[]): number {
  if (!a.length || a.length !== b.length) return 0;
  return a.reduce((s, v, i) => s + Math.abs(v - b[i]!), 0) / a.length / 255;
}

const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);

export function scoreCondition(condition: string, pages: PageResult[]): ConditionScore {
  const font: number[] = [];
  const color: number[] = [];
  const layout: number[] = [];
  const composition: number[] = [];
  for (let i = 0; i < pages.length; i++) {
    for (let j = i + 1; j < pages.length; j++) {
      const a = pages[i]!;
      const b = pages[j]!;
      font.push(fontDistance(a.fingerprint, b.fingerprint));
      color.push(colorSetDistance(a.fingerprint, b.fingerprint));
      // Thumbnails differ less than the other signals, so scale them up to a comparable range.
      layout.push(Math.min(1, thumbnailDistance(a.thumbnail, b.thumbnail) * 3));
      const [ca, cb] = [a.fingerprint.layout?.composition, b.fingerprint.layout?.composition];
      composition.push(ca && cb && ca !== cb ? 1 : 0);
    }
  }
  const patternRates = Object.fromEntries(
    patternNames.map((p) => [p, pages.length ? pages.filter((pg) => pg.patterns.includes(p)).length / pages.length : 0]),
  ) as Record<PatternName, number>;
  const [f, c, l, k] = [mean(font), mean(color), mean(layout), mean(composition)];
  const compositions: Record<string, number> = {};
  for (const p of pages) {
    const name = p.fingerprint.layout?.composition ?? "unknown";
    compositions[name] = (compositions[name] ?? 0) + 1;
  }
  return {
    condition,
    pages: pages.length,
    diversity: (f + c + l + k) / 4,
    fontDiversity: f,
    colorDiversity: c,
    layoutDiversity: l,
    compositionDiversity: k,
    compositions,
    genericPerPage: mean(pages.map((p) => p.patterns.length)),
    patternRates,
  };
}

async function findPages(dir: string): Promise<string[]> {
  const out: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await findPages(path)));
    else if (entry.name === "index.html") out.push(path);
  }
  return out.sort();
}

export interface BenchOptions {
  runsDir: string;
  outDir?: string;
}

export interface BenchResult {
  scores: ConditionScore[];
  pages: PageResult[];
  report?: string;
}

export async function runBench(options: BenchOptions): Promise<BenchResult> {
  const root = resolve(options.runsDir);
  const conditions = (await readdir(root, { withFileTypes: true })).filter((e) => e.isDirectory()).map((e) => e.name).sort();
  if (!conditions.length) throw new Error(`No condition folders found in ${options.runsDir}`);
  if (options.outDir) await mkdir(options.outDir, { recursive: true });

  const browser = await launchBrowser();
  const pages: PageResult[] = [];
  try {
    for (const condition of conditions) {
      for (const file of await findPages(join(root, condition))) {
        const brief = relative(join(root, condition), file).split(/[\\/]/)[0] ?? "page";
        const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
        try {
          await page.goto(pathToFileURL(file).href, { waitUntil: "networkidle" });
          const fingerprint = await page.evaluate(fingerprintInPage, undefined);
          const shot = (await page.screenshot({ fullPage: false })) as Buffer;
          const thumbnail = await page.evaluate(thumbnailInPage, {
            dataUrl: `data:image/png;base64,${shot.toString("base64")}`,
            w: 32,
            h: 20,
          });
          let screenshot: string | undefined;
          if (options.outDir) {
            screenshot = `${condition}--${brief}.png`;
            await writeFile(join(options.outDir, screenshot), shot);
          }
          pages.push({
            condition,
            brief,
            file: relative(root, file),
            fingerprint,
            thumbnail,
            patterns: detectPatterns(fingerprint),
            screenshot,
          });
        } finally {
          await page.close();
        }
      }
    }
  } finally {
    await browser.close();
  }

  const scores = conditions
    .filter((c) => pages.some((p) => p.condition === c))
    .map((c) => scoreCondition(c, pages.filter((p) => p.condition === c)));
  const result: BenchResult = { scores, pages };
  if (options.outDir) {
    result.report = join(options.outDir, "report.md");
    await writeFile(result.report, renderBenchReport(result));
    const slim = { scores, pages: pages.map(({ thumbnail: _t, ...rest }) => rest) };
    await writeFile(join(options.outDir, "report.json"), `${JSON.stringify(slim, null, 2)}\n`);
  }
  return result;
}

const pct = (n: number) => `${Math.round(n * 100)}%`;
const fix = (n: number) => n.toFixed(2);

export function renderBenchReport(result: BenchResult): string {
  const lines = [
    "# Design DNA benchmark report",
    "",
    "Higher diversity is better; fewer generic patterns is better. See benchmark/README.md for definitions.",
    "",
    "| Condition | Pages | Diversity | Fonts | Colors | Layout | Composition | Generic patterns per page |",
    "|---|---|---|---|---|---|---|---|",
    ...result.scores.map(
      (s) =>
        `| ${s.condition} | ${s.pages} | **${fix(s.diversity)}** | ${fix(s.fontDiversity)} | ${fix(s.colorDiversity)} | ${fix(s.layoutDiversity)} | ${fix(s.compositionDiversity)} | **${fix(s.genericPerPage)}** |`,
    ),
    "",
    "## First-screen compositions (pages)",
    "",
    ...result.scores.map(
      (s) =>
        `- ${s.condition}: ${Object.entries(s.compositions)
          .sort((a, b) => b[1] - a[1])
          .map(([name, n]) => `${name} ${n}`)
          .join(", ")}`,
    ),
    "",
    "## Generic patterns (share of pages)",
    "",
    `| Condition | ${patternNames.join(" | ")} |`,
    `|---|${patternNames.map(() => "---").join("|")}|`,
    ...result.scores.map((s) => `| ${s.condition} | ${patternNames.map((p) => pct(s.patternRates[p])).join(" | ")} |`),
    "",
    "## Pages",
    "",
  ];
  for (const p of result.pages) {
    const fonts = p.fingerprint.fonts.map((f) => f.family).join(", ") || "none";
    lines.push(`### ${p.condition} / ${p.brief}`, "");
    if (p.screenshot) lines.push(`![${p.condition} ${p.brief}](${p.screenshot})`, "");
    lines.push(`- Fonts: ${fonts}`, `- Composition: ${p.fingerprint.layout?.composition ?? "unknown"}`, `- Generic patterns: ${p.patterns.join(", ") || "none"}`, "");
  }
  return `${lines.join("\n")}\n`;
}

export async function isDirectory(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isDirectory();
  } catch {
    return false;
  }
}
