import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";
import type { DesignDna } from "./schema.js";
import { collectInPage, type PageSnapshot } from "./collect.js";
import { compareSnapshots, type NamedSnapshot } from "./consistency.js";
import { analyzeSnapshot, dnaFamilies, type AnalyzeOptions, type Finding } from "./analyze.js";
import { collectLayoutInPage } from "./layout.js";
import { analyzeLayout, type LayoutMetrics, type LayoutOptions } from "./quality.js";
import { analyzeStructure } from "./structure.js";
import { compareImages, describeDiff, type Region } from "./compare.js";
import { fingerprintInPage } from "./fingerprint.js";
import { checkAvoidList, mergeAvoidChecks, type AvoidCheck } from "./avoid.js";

/** Named viewports for `--viewports`. Heights are typical first screens for each class of device. */
export const viewportPresets = {
  mobile: { width: 375, height: 812 },
  tablet: { width: 768, height: 1024 },
  laptop: { width: 1280, height: 800 },
  desktop: { width: 1440, height: 900 },
  wide: { width: 1920, height: 1080 },
} as const;
export type ViewportPreset = keyof typeof viewportPresets;
export const isViewportPreset = (name: string): name is ViewportPreset => name in viewportPresets;

/** The first-screen height used for a width: the preset's when it matches one, else a typical one. */
export function viewportHeight(width: number): number {
  const preset = Object.values(viewportPresets).find((p) => p.width === width);
  if (preset) return preset.height;
  return width <= 600 ? 812 : width <= 1024 ? 1024 : 900;
}

export interface InspectOptions extends AnalyzeOptions, LayoutOptions {
  url: string;
  dna: DesignDna;
  widths?: number[];
  outDir?: string;
  /** Max text elements sampled per page. */
  limit?: number;
  /** Reuse an open browser (it is left open). By default one is launched and closed. */
  browser?: Browserish;
  /**
   * Folder of earlier screenshots (an earlier report folder) to compare against. Missing
   * screenshots are copied there, so the first run creates the baseline. Needs `outDir`.
   */
  baseline?: string;
  /** Share of changed pixels (0 to 1) above which a viewport counts as changed. Default 0.001 (0.1%). */
  maxDiff?: number;
  /** Also save the first screen alone as first-<width>.png (used by the visual critic). */
  firstScreens?: boolean;
}

/** How a viewport's screenshot compares with the baseline. */
export interface Regression {
  status: "created" | "unchanged" | "changed";
  /** Share of pixels that changed (0 to 1). */
  ratio?: number;
  regions?: Region[];
  /** Diff image file, next to the screenshot. */
  diff?: string;
  summary?: string;
}

export interface ViewportResult {
  width: number;
  screenshot?: string;
  /** First screen only, when `firstScreens` is set. */
  firstScreen?: string;
  findings: Finding[];
  /** Hierarchy and composition measurements. */
  metrics?: LayoutMetrics;
  /** Comparison with the baseline screenshot, when a baseline was given. */
  regression?: Regression;
  /** The DNA's avoid list, checked automatically where possible. */
  avoid?: AvoidCheck[];
  /** Raw data, kept for cross-page checks; not written to report.json. */
  snapshot?: PageSnapshot;
}

export interface InspectResult {
  url: string;
  viewports: ViewportResult[];
  /** The DNA's avoid list across all viewports: an item is found if any viewport shows it. */
  avoid?: AvoidCheck[];
  errors: number;
  warnings: number;
  report?: string;
}

export interface Browserish {
  newPage(opts: { viewport: { width: number; height: number } }): Promise<{
    goto(url: string, opts: { waitUntil: "networkidle" }): Promise<unknown>;
    evaluate<R, A>(fn: (arg: A) => R | Promise<R>, arg: A): Promise<R>;
    screenshot(opts: { path?: string; fullPage: boolean; animations?: "disabled" | "allow" }): Promise<Uint8Array>;
    close(): Promise<void>;
  }>;
  close(): Promise<void>;
}

export async function launchBrowser(): Promise<Browserish> {
  type Mod = { chromium: { launch(): Promise<Browserish> } };
  let mod: Mod;
  try {
    mod = (await import("playwright")) as unknown as Mod;
  } catch {
    // Run through npx, designdna lives in a cache folder: look for the project's own Playwright.
    try {
      mod = createRequire(join(process.cwd(), "package.json"))("playwright") as Mod;
    } catch {
      throw new Error(
        "designdna inspect needs Playwright. Install it in the project with: npm i -D playwright && npx playwright install chromium",
      );
    }
  }
  return mod.chromium.launch();
}

export async function inspectPage(options: InspectOptions): Promise<InspectResult> {
  const widths = options.widths?.length ? options.widths : [375, 1280];
  const families = dnaFamilies(options.dna);
  if (options.baseline && !options.outDir) throw new Error("A baseline comparison needs a report folder (outDir).");
  if (options.outDir) await mkdir(options.outDir, { recursive: true });

  const browser = options.browser ?? (await launchBrowser());
  const viewports: ViewportResult[] = [];
  try {
    for (const width of widths) {
      const height = viewportHeight(width);
      const page = await browser.newPage({ viewport: { width, height } });
      try {
        await page.goto(options.url, { waitUntil: "networkidle" });
        const data = await page.evaluate(collectInPage, { families, limit: options.limit ?? 1500 });
        const snapshot: PageSnapshot = { url: options.url, width, ...data };
        let screenshot: string | undefined;
        let firstScreen: string | undefined;
        if (options.outDir && options.firstScreens) {
          firstScreen = `first-${width}.png`;
          await page.screenshot({ path: join(options.outDir, firstScreen), fullPage: false, animations: "disabled" });
        }
        if (options.outDir) {
          screenshot = `screenshot-${width}.png`;
          await page.screenshot({ path: join(options.outDir, screenshot), fullPage: true, animations: "disabled" });
        }
        const geometry = await page.evaluate(collectLayoutInPage, { limit: options.limit ?? 1500 });
        const layout = analyzeLayout(geometry, options);
        const avoid = checkAvoidList(options.dna, await page.evaluate(fingerprintInPage, undefined));
        viewports.push({
          width,
          screenshot,
          firstScreen,
          findings: [
            ...analyzeSnapshot(options.dna, snapshot, options),
            ...layout.findings,
            ...analyzeStructure(options.dna, geometry, options),
            ...avoid.findings,
          ],
          metrics: layout.metrics,
          avoid: avoid.checks,
          snapshot,
        });
        if (options.baseline && options.outDir && screenshot) {
          const v = viewports[viewports.length - 1]!;
          v.regression = await compareWithBaseline(browser, options.outDir, options.baseline, screenshot, options.maxDiff ?? 0.001);
          if (v.regression.status === "changed") {
            v.findings.push({
              severity: "warning",
              rule: "visual-change",
              message: `The screenshot differs from the baseline: ${v.regression.summary}. Check ${v.regression.diff}; if the change is intended, update the baseline.`,
              examples: [],
            });
          }
        }
      } finally {
        await page.close();
      }
    }
  } finally {
    if (!options.browser) await browser.close();
  }

  const all = viewports.flatMap((v) => v.findings);
  const result: InspectResult = {
    url: options.url,
    viewports,
    avoid: mergeAvoidChecks(viewports.map((v) => v.avoid ?? [])),
    errors: all.filter((f) => f.severity === "error").length,
    warnings: all.filter((f) => f.severity === "warning").length,
  };
  if (options.outDir) {
    result.report = join(options.outDir, "report.md");
    await writeFile(result.report, renderReport(options.dna, result));
    await writeFile(join(options.outDir, "report.json"), `${JSON.stringify(result, withoutSnapshots, 2)}\n`);
    await writeFile(join(options.outDir, "summary.md"), renderSummary(options.dna, result));
  }
  return result;
}

async function compareWithBaseline(
  browser: Browserish,
  outDir: string,
  baselineDir: string,
  screenshot: string,
  maxDiff: number,
): Promise<Regression> {
  const current = join(outDir, screenshot);
  const previous = join(baselineDir, screenshot);
  if (!existsSync(previous)) {
    await mkdir(baselineDir, { recursive: true });
    await copyFile(current, previous);
    return { status: "created" };
  }
  const d = await compareImages(await readFile(previous), await readFile(current), { browser });
  const changed = d.ratio > maxDiff || d.before.height !== d.after.height || d.before.width !== d.after.width;
  const result: Regression = { status: changed ? "changed" : "unchanged", ratio: d.ratio, regions: d.regions, summary: describeDiff(d) };
  if (d.changedPixels && d.diffPng) {
    result.diff = screenshot.replace(/^screenshot-/, "diff-");
    await writeFile(join(outDir, result.diff), d.diffPng);
  }
  return result;
}

const withoutSnapshots = (key: string, value: unknown) => (key === "snapshot" ? undefined : value);

export interface SiteOptions extends Omit<InspectOptions, "url"> {
  urls: string[];
}

export interface SiteResult {
  pages: InspectResult[];
  /** Cross-page findings per viewport width. */
  consistency: Array<{ width: number; findings: Finding[] }>;
  errors: number;
  warnings: number;
  report?: string;
}

/** A short, readable name for a page: its path, or the file name for file:// URLs. */
export function pageName(url: string): string {
  try {
    const u = new URL(url);
    if (u.protocol === "file:") return u.pathname.split("/").pop() || url;
    return `${u.pathname}${u.search}` || "/";
  } catch {
    return url;
  }
}

/**
 * Inspects several pages of the same product, then checks that headings, body text, buttons
 * and backgrounds look the same from page to page.
 */
export async function inspectSite(options: SiteOptions): Promise<SiteResult> {
  const pages: InspectResult[] = [];
  const browser = options.browser ?? (await launchBrowser());
  try {
    for (const [i, url] of options.urls.entries()) {
      const outDir = options.outDir ? join(options.outDir, `page-${i + 1}`) : undefined;
      const baseline = options.baseline ? join(options.baseline, `page-${i + 1}`) : undefined;
      pages.push(await inspectPage({ ...options, url, outDir, browser, baseline }));
    }
  } finally {
    if (!options.browser) await browser.close();
  }
  const widths = pages[0]?.viewports.map((v) => v.width) ?? [];
  const consistency = widths.map((width) => {
    const named: NamedSnapshot[] = [];
    for (const p of pages) {
      const snapshot = p.viewports.find((v) => v.width === width)?.snapshot;
      if (snapshot) named.push({ name: pageName(p.url), snapshot });
    }
    return { width, findings: compareSnapshots(named) };
  });
  const consistencyWarnings = consistency.reduce((n, c) => n + c.findings.length, 0);
  const result: SiteResult = {
    pages,
    consistency,
    errors: pages.reduce((n, p) => n + p.errors, 0),
    warnings: pages.reduce((n, p) => n + p.warnings, 0) + consistencyWarnings,
  };
  if (options.outDir) {
    result.report = join(options.outDir, "report.md");
    await writeFile(result.report, renderSiteReport(options.dna, result));
    await writeFile(join(options.outDir, "report.json"), `${JSON.stringify(result, withoutSnapshots, 2)}\n`);
    await writeFile(join(options.outDir, "summary.md"), renderSummary(options.dna, result));
  }
  return result;
}

export function renderSiteReport(dna: DesignDna, result: SiteResult): string {
  const lines = [
    `# Design DNA site check: ${dna.product.name}`,
    "",
    `**${result.pages.length} pages, ${result.errors} error(s), ${result.warnings} warning(s)**`,
    "",
    "## Consistency across pages",
    "",
    "The same role should look the same on every page. A difference can be deliberate (a",
    "landing page with a larger H1, for example): keep it only if the DNA explains it.",
    "",
  ];
  for (const c of result.consistency) {
    lines.push(`### ${c.width}px`, "");
    if (!c.findings.length) lines.push("Consistent.", "");
    for (const f of c.findings) {
      lines.push(`- **${f.severity}** \`${f.rule}\`: ${f.message}`);
      for (const e of f.examples) lines.push(`  - ${e}`);
    }
    lines.push("");
  }
  lines.push("## Pages", "");
  for (const [i, p] of result.pages.entries()) {
    lines.push(`- [${pageName(p.url)}](page-${i + 1}/report.md): ${p.errors} error(s), ${p.warnings} warning(s)`);
  }
  return `${lines.join("\n")}\n`;
}

export function renderReport(dna: DesignDna, result: InspectResult): string {
  const lines = [
    `# Design DNA visual check: ${dna.product.name}`,
    "",
    `URL: ${result.url}`,
    `Direction: ${dna.direction.name}`,
    "",
    `**${result.errors} error(s), ${result.warnings} warning(s)**`,
    "",
    "Automated checks cover fonts, palette, contrast, overflow, text size, visual hierarchy,",
    "composition, tap targets and the avoid items a browser can recognise (gradients, rows of equal cards).",
    `They cannot judge whether the page feels like "${dna.direction.name}":`,
    "compare the screenshots against the signature moves and the rest of the avoid list below.",
    "",
  ];
  for (const v of result.viewports) {
    lines.push(`## ${v.width}px`, "");
    if (v.screenshot) lines.push(`![${v.width}px](${v.screenshot})`, "");
    if (v.regression) lines.push(...renderRegression(v.regression), "");
    if (v.metrics) lines.push(...renderMetrics(v.metrics), "");
    if (!v.findings.length) lines.push("No issues found.", "");
    for (const f of v.findings) {
      lines.push(`- **${f.severity}** \`${f.rule}\`: ${f.message}`);
      for (const e of f.examples) lines.push(`  - ${e}`);
    }
    lines.push("");
  }
  lines.push("## Manual review", "", "Signature moves that should be visible:", "");
  for (const s of dna.signatures) lines.push(`- [ ] ${s}`);
  lines.push("", "Patterns that should not appear:", "");
  const checks = result.avoid?.length ? result.avoid : dna.avoid.map((item): AvoidCheck => ({ item, found: false, where: [] }));
  for (const c of checks) {
    if (!c.check) lines.push(`- [ ] Not present: ${c.item}`);
    else if (c.found) lines.push(`- ❌ **Found automatically:** ${c.item} (\`avoid-${c.check}\`: ${c.where.join(", ")})`);
    else lines.push(`- ✅ Checked automatically, not found: ${c.item}`);
  }
  return `${lines.join("\n")}\n`;
}

function renderRegression(r: Regression): string[] {
  if (r.status === "created") return ["Baseline: none yet, this screenshot is now the baseline."];
  if (r.status === "unchanged") return [`Baseline: unchanged (${r.summary}).`];
  return [`Baseline: **changed**, ${r.summary}.`, "", `![changes](${r.diff})`];
}

/** Hierarchy and composition numbers as a small Markdown table. */
export function renderMetrics(m: LayoutMetrics): string[] {
  const h = m.hierarchy;
  const c = m.composition;
  const side = (v: number, neg: string, pos: string) => (Math.abs(v) < 0.15 ? "centre" : v < 0 ? neg : pos);
  const levels = h.headings.map((s, i) => (s ? `h${i + 1} ${s}px` : "")).filter(Boolean).join(", ");
  return [
    "| Measure | Value |",
    "|---|---|",
    `| Focal point (largest text, first screen) | ${h.focal ? `${h.focal.tag} ${h.focal.fontSize}px "${h.focal.text}"` : "none"} |`,
    `| H1 / body scale | ${h.scale !== undefined ? `${h.scale}× (${h.h1Size}px / ${h.bodySize}px)` : "n/a"} |`,
    `| Heading sizes | ${levels || "no headings"} |`,
    `| Main action in first screen | ${h.primaryAction ? `"${h.primaryAction}"` : "none"} |`,
    `| First-screen coverage | ${Math.round(c.coverage * 100)}% |`,
    `| Visual weight | ${side(c.balance.x, "left", "right")} (${c.balance.x}), ${side(c.balance.y, "top", "bottom")} (${c.balance.y}) |`,
    `| Left alignment lines, first screen | ${c.alignmentAxes} |`,
    `| Bands / longest identical run | ${c.sections} / ${c.repeatedRun} |`,
    `| Page length | ${c.screens} screens |`,
  ];
}

/**
 * A short Markdown summary without images, for pull request comments and CI job summaries.
 * Pass one page result, or a site result for several pages.
 */
export function renderSummary(dna: DesignDna, result: InspectResult | SiteResult): string {
  const pages = "pages" in result ? result.pages : [result];
  const consistency = "consistency" in result ? result.consistency : [];
  const status = result.errors ? "❌" : result.warnings ? "⚠️" : "✅";
  const lines = [
    `### ${status} Design DNA check: ${dna.product.name}`,
    "",
    `Direction **${dna.direction.name}**. ${pages.length} page(s), **${result.errors} error(s)**, ${result.warnings} warning(s).`,
    "",
    "| Page | Width | Errors | Warnings |",
    "|---|---|---|---|",
  ];
  for (const p of pages) {
    for (const v of p.viewports) {
      const e = v.findings.filter((f) => f.severity === "error").length;
      lines.push(`| ${pageName(p.url)} | ${v.width}px | ${e} | ${v.findings.length - e} |`);
    }
  }
  const findings = pages.flatMap((p) =>
    p.viewports.flatMap((v) => v.findings.map((f) => ({ page: pageName(p.url), width: v.width, f }))),
  );
  if (findings.length) {
    lines.push("", "<details><summary>Findings</summary>", "");
    for (const { page, width, f } of findings.slice(0, 40)) {
      lines.push(`- **${f.severity}** \`${f.rule}\` (${page}, ${width}px): ${f.message}`);
    }
    if (findings.length > 40) lines.push(`- ...and ${findings.length - 40} more in the full report`);
    lines.push("", "</details>");
  }
  const changes = pages.flatMap((p) =>
    p.viewports.filter((v) => v.regression?.status === "changed").map((v) => `- ${pageName(p.url)}, ${v.width}px: ${v.regression!.summary}`),
  );
  if (changes.length) lines.push("", "**Visual changes against the baseline:**", "", ...changes);
  const drift = consistency.flatMap((c) => c.findings.map((f) => ({ width: c.width, f })));
  if (drift.length) {
    lines.push("", "<details><summary>Consistency across pages</summary>", "");
    for (const { width, f } of drift) lines.push(`- \`${f.rule}\` (${width}px): ${f.message}: ${f.examples.join("; ")}`);
    lines.push("", "</details>");
  }
  lines.push("", "Screenshots and the full report are in the workflow run's `designdna-report` artifact.");
  return `${lines.join("\n")}\n`;
}
