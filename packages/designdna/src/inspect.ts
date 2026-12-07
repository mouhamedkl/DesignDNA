import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { DesignDna } from "./schema.js";
import { collectInPage, type PageSnapshot } from "./collect.js";
import { analyzeSnapshot, dnaFamilies, type AnalyzeOptions, type Finding } from "./analyze.js";

export interface InspectOptions extends AnalyzeOptions {
  url: string;
  dna: DesignDna;
  widths?: number[];
  outDir?: string;
  /** Max text elements sampled per page. */
  limit?: number;
}

export interface ViewportResult {
  width: number;
  screenshot?: string;
  findings: Finding[];
}

export interface InspectResult {
  url: string;
  viewports: ViewportResult[];
  errors: number;
  warnings: number;
  report?: string;
}

export interface Browserish {
  newPage(opts: { viewport: { width: number; height: number } }): Promise<{
    goto(url: string, opts: { waitUntil: "networkidle" }): Promise<unknown>;
    evaluate<R, A>(fn: (arg: A) => R | Promise<R>, arg: A): Promise<R>;
    screenshot(opts: { path?: string; fullPage: boolean }): Promise<Uint8Array>;
    close(): Promise<void>;
  }>;
  close(): Promise<void>;
}

export async function launchBrowser(): Promise<Browserish> {
  let mod: { chromium: { launch(): Promise<Browserish> } };
  try {
    mod = (await import("playwright")) as unknown as typeof mod;
  } catch {
    throw new Error(
      "designdna inspect needs Playwright. Install it with: npm i -D playwright && npx playwright install chromium",
    );
  }
  return mod.chromium.launch();
}

export async function inspectPage(options: InspectOptions): Promise<InspectResult> {
  const widths = options.widths?.length ? options.widths : [375, 1280];
  const families = dnaFamilies(options.dna);
  if (options.outDir) await mkdir(options.outDir, { recursive: true });

  const browser = await launchBrowser();
  const viewports: ViewportResult[] = [];
  try {
    for (const width of widths) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      try {
        await page.goto(options.url, { waitUntil: "networkidle" });
        const data = await page.evaluate(collectInPage, { families, limit: options.limit ?? 1500 });
        const snapshot: PageSnapshot = { url: options.url, width, ...data };
        let screenshot: string | undefined;
        if (options.outDir) {
          screenshot = `screenshot-${width}.png`;
          await page.screenshot({ path: join(options.outDir, screenshot), fullPage: true });
        }
        viewports.push({ width, screenshot, findings: analyzeSnapshot(options.dna, snapshot, options) });
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }

  const all = viewports.flatMap((v) => v.findings);
  const result: InspectResult = {
    url: options.url,
    viewports,
    errors: all.filter((f) => f.severity === "error").length,
    warnings: all.filter((f) => f.severity === "warning").length,
  };
  if (options.outDir) {
    result.report = join(options.outDir, "report.md");
    await writeFile(result.report, renderReport(options.dna, result));
    await writeFile(join(options.outDir, "report.json"), `${JSON.stringify(result, null, 2)}\n`);
  }
  return result;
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
    "Automated checks cover fonts, palette, contrast, overflow and text size. They cannot judge",
    `whether the page feels like "${dna.direction.name}": compare the screenshots against the`,
    "signature moves and the avoid list below.",
    "",
  ];
  for (const v of result.viewports) {
    lines.push(`## ${v.width}px`, "");
    if (v.screenshot) lines.push(`![${v.width}px](${v.screenshot})`, "");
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
  for (const a of dna.avoid) lines.push(`- [ ] Not present: ${a}`);
  return `${lines.join("\n")}\n`;
}
