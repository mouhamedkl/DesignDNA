#!/usr/bin/env node
import { readFile, writeFile } from "node:fs/promises";
import { readFileSync, realpathSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { validateDesignDna } from "./validate.js";
import { renderComponentGuide } from "./components.js";
import { inspectPage, inspectSite, isViewportPreset, pageName, viewportPresets } from "./inspect.js";
import { computeSeed, hueName } from "./seed.js";
import { detectProject, renderDetection } from "./detect.js";
import { isDirectory, runBench } from "./bench.js";
import { generateTokens, tokenFormats, type TokenFormat } from "./tokens.js";
import { agents, initSkill, isAgent, type Agent } from "./init.js";

const VERSION = (
  JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as { version: string }
).version;
const HELP = `designdna ${VERSION}

Usage:
  designdna init [dir]            Install the Design DNA skill into a project (default: .)
  designdna detect [dir]          Report the project's existing stack, fonts and colors (default: .)
  designdna seed <product name>   Show the seeded starting point for the first art direction
  designdna validate [files...]   Check Design DNA files (default: design-dna.md)
  designdna inspect <url...>      Check rendered pages against design-dna.md with Playwright
                                  (several URLs also compare the pages with each other)
  designdna mcp                   Run an MCP server (stdio) exposing these commands as agent tools
  designdna bench <runs-dir>      Score how diverse and generic benchmark pages are (see benchmark/)
  designdna tokens [file]         Generate design tokens from a Design DNA file (default: design-dna.md)
  designdna components [file]     Write component guidelines (Markdown) from a Design DNA file

Options:
  --agent <name>  init: claude, codex, cursor, gemini or all (repeatable, default: all)
  --force         init: overwrite an existing skill folder
  --strict        validate: treat warnings as errors
  --format <f>    tokens: css, tailwind, json or shadcn (default: css)
  --json          detect: print JSON instead of Markdown
  -o, --out <p>   tokens, components: write to a file instead of stdout
                  inspect, bench: report folder (default: designdna-report, bench-report)
  --dna <file>    inspect: Design DNA file (default: design-dna.md)
  --width <px>    inspect: viewport width (repeatable, default: 375 and 1280)
  --viewports <l> inspect: named viewports, comma-separated: mobile (375), tablet (768),
                  laptop (1280), desktop (1440), wide (1920), or all
  -h, --help    Show this help
  -v, --version Show the version
`;

interface Output {
  write(text: string): unknown;
}

export async function run(
  argv: string[],
  out: Output = process.stdout,
  err: Output = process.stderr,
): Promise<number> {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      strict: { type: "boolean", default: false },
      agent: { type: "string", multiple: true },
      force: { type: "boolean", default: false },
      format: { type: "string", default: "css" },
      json: { type: "boolean", default: false },
      out: { type: "string", short: "o" },
      dna: { type: "string", default: "design-dna.md" },
      width: { type: "string", multiple: true },
      viewports: { type: "string", multiple: true },
      help: { type: "boolean", short: "h", default: false },
      version: { type: "boolean", short: "v", default: false },
    },
  });

  if (values.version) {
    out.write(`${VERSION}\n`);
    return 0;
  }
  const [command, ...files] = positionals;
  if (values.help || !command) {
    out.write(HELP);
    return command || values.help ? 0 : 1;
  }
  if (command === "init") {
    return runInit(files, values.agent, values.force, out, err);
  }
  if (command === "mcp") {
    const { serveStdio } = await import("./mcp.js");
    await serveStdio();
    return 0;
  }
  if (command === "detect") {
    if (files.length > 1) {
      err.write("detect takes at most one project directory\n");
      return 1;
    }
    const result = await detectProject(files[0] ?? ".");
    out.write(values.json ? `${JSON.stringify(result, null, 2)}\n` : renderDetection(result));
    return 0;
  }
  if (command === "seed") {
    if (!files.length) {
      err.write('seed takes a product name, for example: designdna seed "Crux Yard"\n');
      return 1;
    }
    const seed = computeSeed(files.join(" "));
    out.write(
      `total:  ${seed.total}\nsource: ${seed.source}\nground: ${seed.ground}\nhue:    ${seed.hue} (${hueName(seed.hue)})\ntype:   ${seed.type}\nfonts:  ${seed.fonts.join(", ")}\nlayout: ${seed.composition}\n`,
    );
    return 0;
  }
  if (command === "bench") {
    const [dir, ...rest] = files;
    if (!dir || rest.length || !(await isDirectory(dir))) {
      err.write("bench takes one runs folder containing one subfolder per condition\n");
      return 1;
    }
    const result = await runBench({ runsDir: dir, outDir: values.out ?? "bench-report" });
    out.write("condition        pages  diversity  generic/page\n");
    for (const s of result.scores) {
      out.write(`${s.condition.padEnd(16)} ${String(s.pages).padStart(5)}  ${s.diversity.toFixed(2).padStart(9)}  ${s.genericPerPage.toFixed(2).padStart(12)}\n`);
    }
    out.write(`\nReport: ${result.report}\n`);
    return 0;
  }
  if (command === "inspect") {
    const names = (values.viewports ?? []).flatMap((v) => v.split(",")).map((v) => v.trim().toLowerCase()).filter(Boolean);
    const expanded = names.flatMap((n) => (n === "all" ? Object.keys(viewportPresets) : [n]));
    const unknown = expanded.filter((n) => !isViewportPreset(n));
    if (unknown.length) {
      err.write(`Unknown viewport "${unknown[0]}". Use ${Object.keys(viewportPresets).join(", ")} or all\n`);
      return 1;
    }
    const presetWidths = expanded.filter(isViewportPreset).map((n) => String(viewportPresets[n].width));
    const widthFlags = [...(values.width ?? []), ...presetWidths];
    return runInspect(files, values.dna, widthFlags.length ? widthFlags : undefined, values.out, values.strict, out, err);
  }
  if (command === "components") {
    if (files.length > 1) {
      err.write("components takes one Design DNA file\n");
      return 1;
    }
    const dna = await loadDna(files[0] ?? "design-dna.md", err);
    if (!dna) return 1;
    const guide = renderComponentGuide(dna);
    if (values.out) {
      await writeFile(values.out, guide);
      out.write(`✓ wrote ${values.out}\n`);
    } else {
      out.write(guide);
    }
    return 0;
  }
  if (command === "tokens") {
    return runTokens(files, values.format, values.out, out, err);
  }
  if (command !== "validate") {
    err.write(`Unknown command "${command}"\n\n${HELP}`);
    return 1;
  }

  const targets = files.length ? files : ["design-dna.md"];
  let failed = false;
  for (const file of targets) {
    let source: string;
    try {
      source = await readFile(file, "utf8");
    } catch {
      err.write(`✗ ${file}: cannot read file\n`);
      failed = true;
      continue;
    }
    const result = validateDesignDna(source);
    const hasWarnings = result.warnings.length > 0;
    const fileFailed = !result.ok || (values.strict && hasWarnings);
    failed ||= fileFailed;
    out.write(`${fileFailed ? "✗" : "✓"} ${file}\n`);
    for (const e of result.errors) out.write(`  error   ${e.path}: ${e.message}\n`);
    for (const w of result.warnings) out.write(`  warning ${w.path}: ${w.message}\n`);
  }
  return failed ? 1 : 0;
}

async function loadDna(file: string, err: Output) {
  let source: string;
  try {
    source = await readFile(file, "utf8");
  } catch {
    err.write(`✗ ${file}: cannot read file\n`);
    return undefined;
  }
  const result = validateDesignDna(source);
  if (!result.ok || !result.dna) {
    err.write(`✗ ${file} is not valid, run designdna validate first\n`);
    for (const e of result.errors) err.write(`  error   ${e.path}: ${e.message}\n`);
    return undefined;
  }
  return result.dna;
}

async function runInspect(
  urls: string[],
  dnaFile: string,
  widthFlags: string[] | undefined,
  outDir: string | undefined,
  strict: boolean,
  out: Output,
  err: Output,
): Promise<number> {
  const [url] = urls;
  if (!url) {
    err.write("inspect takes one or more URLs, for example: designdna inspect http://localhost:3000 http://localhost:3000/pricing\n");
    return 1;
  }
  const widths = [...new Set((widthFlags ?? []).flatMap((w) => w.split(",")).map(Number))].sort((a, b) => a - b);
  if (widths.some((w) => !Number.isInteger(w) || w < 200 || w > 4000)) {
    err.write("--width must be a whole number of pixels between 200 and 4000\n");
    return 1;
  }
  const dna = await loadDna(dnaFile, err);
  if (!dna) return 1;

  if (urls.length > 1) {
    const site = await inspectSite({ urls, dna, widths, outDir: outDir ?? "designdna-report" });
    for (const p of site.pages) out.write(`${pageName(p.url)}: ${p.errors} error(s), ${p.warnings} warning(s)\n`);
    for (const c of site.consistency) {
      out.write(`\nconsistency ${c.width}px\n`);
      if (!c.findings.length) out.write("  consistent\n");
      for (const f of c.findings) {
        out.write(`  ${f.severity.padEnd(7)} ${f.rule}: ${f.message}\n`);
        for (const e of f.examples) out.write(`          ${e}\n`);
      }
    }
    out.write(`\n${site.errors} error(s), ${site.warnings} warning(s). Report: ${site.report}\n`);
    return site.errors || (strict && site.warnings) ? 1 : 0;
  }

  const result = await inspectPage({ url, dna, widths, outDir: outDir ?? "designdna-report" });
  for (const v of result.viewports) {
    out.write(`${v.width}px\n`);
    if (!v.findings.length) out.write("  no issues\n");
    for (const f of v.findings) out.write(`  ${f.severity.padEnd(7)} ${f.rule}: ${f.message}\n`);
  }
  out.write(`\n${result.errors} error(s), ${result.warnings} warning(s). Report: ${result.report}\n`);
  return result.errors || (strict && result.warnings) ? 1 : 0;
}

async function runTokens(
  files: string[],
  format: string,
  outFile: string | undefined,
  out: Output,
  err: Output,
): Promise<number> {
  if (files.length > 1) {
    err.write("tokens takes one Design DNA file\n");
    return 1;
  }
  if (!tokenFormats.includes(format as TokenFormat)) {
    err.write(`Unknown format "${format}". Use one of: ${tokenFormats.join(", ")}\n`);
    return 1;
  }
  const dna = await loadDna(files[0] ?? "design-dna.md", err);
  if (!dna) return 1;
  const output = generateTokens(dna, format as TokenFormat);
  if (outFile) {
    await writeFile(outFile, output);
    out.write(`✓ wrote ${outFile}\n`);
  } else {
    out.write(output);
  }
  return 0;
}

function runInit(
  dirs: string[],
  agentFlags: string[] | undefined,
  force: boolean,
  out: Output,
  err: Output,
): number {
  if (dirs.length > 1) {
    err.write("init takes at most one project directory\n");
    return 1;
  }
  const requested = (agentFlags ?? ["all"]).flatMap((a) => a.split(",")).map((a) => a.trim().toLowerCase());
  const selected: Agent[] = [];
  for (const name of requested) {
    if (name === "all") selected.push(...agents);
    else if (isAgent(name)) selected.push(name);
    else {
      err.write(`Unknown agent "${name}". Use one of: ${agents.join(", ")}, all\n`);
      return 1;
    }
  }

  const result = initSkill({ projectDir: dirs[0] ?? ".", agents: selected, force });
  for (const path of result.installed) out.write(`✓ installed ${path}\n`);
  for (const path of result.skipped) out.write(`- skipped ${path} (already exists, use --force to overwrite)\n`);
  if (result.installed.length) {
    out.write(
      "\nNext: ask your agent to design or redesign the UI. It will create design-dna.md first.\n",
    );
  }
  return 0;
}

function isMain(): boolean {
  const entry = process.argv[1];
  if (!entry) return false;
  try {
    return import.meta.url === pathToFileURL(realpathSync(entry)).href;
  } catch {
    return false;
  }
}
if (isMain()) {
  run(process.argv.slice(2)).then(
    (code) => process.exit(code),
    (e: unknown) => {
      process.stderr.write(`${(e as Error).message}\n`);
      process.exit(1);
    },
  );
}
