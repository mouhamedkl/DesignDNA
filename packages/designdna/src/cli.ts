#!/usr/bin/env node
import { readFile, writeFile } from "node:fs/promises";
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { validateDesignDna } from "./validate.js";
import { renderComponentGuide } from "./components.js";
import { compareFiles, describeDiff } from "./compare.js";
import { aiCritique, critiqueImages, renderCritique, renderCritiquePacket, writeCritique } from "./critique.js";
import { inspectPage, inspectSite, isViewportPreset, pageName, viewportPresets } from "./inspect.js";
import { computeSeed, explainTotal, hueName } from "./seed.js";
import { detectProject, renderDetection } from "./detect.js";
import { isDirectory, runBench } from "./bench.js";
import { generateTokens, tokenFormats, type TokenFormat } from "./tokens.js";
import { agents, initSkill, isAgent, type Agent } from "./init.js";
import { profileReferences, renderRefsSummary } from "./refs.js";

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
  designdna critique <url...>     Inspect, then score the screenshots as an art director would:
                                  writes a critique packet for the agent, or asks Claude with --ai
  designdna refs [url...]         Measure real reference sites, find the conventions they share
                                  and, with a design-dna.md, check the DNA copies none of them
                                  (no URLs: the ones in the DNA's research.references)
  designdna compare <a.png> <b.png> Compare two screenshots and write a diff image
  designdna mcp                   Run an MCP server (stdio) exposing these commands as agent tools
  designdna bench <runs-dir>      Score how diverse and generic benchmark pages are (see benchmark/)
  designdna tokens [file]         Generate design tokens from a Design DNA file (default: design-dna.md)
  designdna components [file]     Write component guidelines (Markdown) from a Design DNA file

Options:
  --agent <name>  init: claude, codex, cursor, gemini or all (repeatable, default: all)
  --force         init: overwrite an existing skill folder
  --strict        validate: treat warnings as errors
  --format <f>    tokens: css, tailwind, json or shadcn (default: css)
  --json          detect, refs: print JSON instead of text
  -o, --out <p>   tokens, components: write to a file instead of stdout
                  inspect, bench, refs: report folder (default: designdna-report,
                  bench-report, designdna-refs)
  --dna <file>    inspect: Design DNA file (default: design-dna.md)
                  refs: compare with this Design DNA (used when the file exists)
  --width <px>    inspect: viewport width (repeatable, default: 375 and 1280)
  --viewports <l> inspect: named viewports, comma-separated: mobile (375), tablet (768),
                  laptop (1280), desktop (1440), wide (1920), or all
  --baseline <d>  inspect: compare screenshots with an earlier report folder; missing ones
                  are copied there, so the first run creates the baseline
  --max-diff <p>  inspect: percent of changed pixels that counts as a change (default 0.1)
  --threshold <t> compare: colour difference treated as equal, 0 to 1 (default 0.1)
  --ai            critique: ask Claude for the scores (needs @anthropic-ai/sdk and an
                  Anthropic credential: ant auth login, or ANTHROPIC_API_KEY)
  --model <id>    critique: model for --ai (default claude-opus-5-5)
  --min-score <n> critique: exit with 1 when a score is below n (with --ai)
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
      baseline: { type: "string" },
      "max-diff": { type: "string" },
      threshold: { type: "string" },
      ai: { type: "boolean", default: false },
      model: { type: "string" },
      "min-score": { type: "string" },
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
      `total:  ${explainTotal(files.join(" "), seed.total)}\nsource: ${seed.source}\nground: ${seed.ground}\nhue:    ${seed.hue} (${hueName(seed.hue)})\ntype:   ${seed.type}\nfonts:  ${seed.fonts.join(", ")}\nlayout: ${seed.composition}\nstyles: ${seed.vocabularies[0]} (logic) + ${seed.vocabularies[1]} (moves)\n`,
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
  if (command === "refs") {
    return runRefs(files, values.dna, values.out, values.json, out, err);
  }
  if (command === "compare") {
    if (files.length !== 2) {
      err.write("compare takes two PNG files, for example: designdna compare before.png after.png -o diff.png\n");
      return 1;
    }
    const threshold = values.threshold === undefined ? undefined : Number(values.threshold);
    if (threshold !== undefined && !(threshold >= 0 && threshold <= 1)) {
      err.write("--threshold must be between 0 and 1\n");
      return 1;
    }
    const diff = await compareFiles(files[0]!, files[1]!, values.out ?? "diff.png", { threshold });
    out.write(`${describeDiff(diff)}\n`);
    for (const r of diff.regions) out.write(`  region x${r.x} y${r.y} ${r.w}×${r.h} (${r.pixels} px)\n`);
    if (diff.changedPixels) out.write(`Diff image: ${values.out ?? "diff.png"}\n`);
    return 0;
  }
  if (command === "inspect" || command === "critique") {
    const names = (values.viewports ?? []).flatMap((v) => v.split(",")).map((v) => v.trim().toLowerCase()).filter(Boolean);
    const expanded = names.flatMap((n) => (n === "all" ? Object.keys(viewportPresets) : [n]));
    const unknown = expanded.filter((n) => !isViewportPreset(n));
    if (unknown.length) {
      err.write(`Unknown viewport "${unknown[0]}". Use ${Object.keys(viewportPresets).join(", ")} or all\n`);
      return 1;
    }
    const presetWidths = expanded.filter(isViewportPreset).map((n) => String(viewportPresets[n].width));
    const widthFlags = [...(values.width ?? []), ...presetWidths];
    const maxDiff = values["max-diff"] === undefined ? undefined : Number(values["max-diff"]);
    if (maxDiff !== undefined && !(maxDiff >= 0 && maxDiff <= 100)) {
      err.write("--max-diff is a percentage between 0 and 100\n");
      return 1;
    }
    if (command === "critique") {
      return runCritique(files, values.dna, widthFlags, values.out ?? "designdna-report", values.ai, values.model, values["min-score"], out, err);
    }
    return runInspect(files, values.dna, widthFlags.length ? widthFlags : undefined, values.out, values.strict, out, err, {
      baseline: values.baseline,
      maxDiff: maxDiff === undefined ? undefined : maxDiff / 100,
    });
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

async function runRefs(
  urls: string[],
  dnaFile: string,
  outDir: string | undefined,
  json: boolean,
  out: Output,
  err: Output,
): Promise<number> {
  let dna;
  if (existsSync(dnaFile)) {
    dna = await loadDna(dnaFile, err);
    if (!dna) return 1;
  }
  if (!urls.length && dna?.research) urls = dna.research.references.map((r) => r.url);
  if (!urls.length) {
    err.write("refs takes one or more reference URLs, for example: designdna refs https://a.example https://b.example\n");
    return 1;
  }
  const bad = urls.find((u) => !/^(https?|file|data):/i.test(u));
  if (bad) {
    err.write(`"${bad}" is not a URL (start it with https://)\n`);
    return 1;
  }
  const result = await profileReferences({ urls, dna, outDir: outDir ?? "designdna-refs" });
  out.write(json ? `${JSON.stringify(result, null, 2)}\n` : `${renderRefsSummary(result)}\n\nReport: ${result.report}\n`);
  const loaded = result.profiles.filter((p) => !p.error).length;
  return loaded === 0 || result.dna?.matches.some((m) => m.tooClose) ? 1 : 0;
}

async function runInspect(
  urls: string[],
  dnaFile: string,
  widthFlags: string[] | undefined,
  outDir: string | undefined,
  strict: boolean,
  out: Output,
  err: Output,
  extra: { baseline?: string; maxDiff?: number } = {},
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
    const site = await inspectSite({ urls, dna, widths, outDir: outDir ?? "designdna-report", ...extra });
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

  const result = await inspectPage({ url, dna, widths, outDir: outDir ?? "designdna-report", ...extra });
  for (const v of result.viewports) {
    out.write(`${v.width}px\n`);
    if (!v.findings.length) out.write("  no issues\n");
    for (const f of v.findings) out.write(`  ${f.severity.padEnd(7)} ${f.rule}: ${f.message}\n`);
    if (v.regression?.status === "created") out.write("  baseline created\n");
    if (v.regression?.status === "unchanged") out.write(`  baseline unchanged (${v.regression.summary})\n`);
  }
  out.write(`\n${result.errors} error(s), ${result.warnings} warning(s). Report: ${result.report}\n`);
  return result.errors || (strict && result.warnings) ? 1 : 0;
}

async function runCritique(
  urls: string[],
  dnaFile: string,
  widthFlags: string[],
  outDir: string,
  ai: boolean,
  model: string | undefined,
  minScoreFlag: string | undefined,
  out: Output,
  err: Output,
): Promise<number> {
  if (!urls.length) {
    err.write("critique takes one or more URLs, for example: designdna critique http://localhost:3000 --ai\n");
    return 1;
  }
  const minScore = minScoreFlag === undefined ? undefined : Number(minScoreFlag);
  if (minScore !== undefined && !(minScore >= 1 && minScore <= 5)) {
    err.write("--min-score must be between 1 and 5\n");
    return 1;
  }
  const widths = [...new Set(widthFlags.flatMap((w) => w.split(",")).map(Number))].sort((a, b) => a - b);
  if (widths.some((w) => !Number.isInteger(w) || w < 200 || w > 4000)) {
    err.write("--width must be a whole number of pixels between 200 and 4000\n");
    return 1;
  }
  const dna = await loadDna(dnaFile, err);
  if (!dna) return 1;
  const options = { dna, widths, outDir, firstScreens: true };
  const result = urls.length > 1 ? await inspectSite({ ...options, urls }) : await inspectPage({ ...options, url: urls[0]! });
  out.write(`Automated checks: ${result.errors} error(s), ${result.warnings} warning(s). Report: ${result.report}\n`);
  const images = critiqueImages(result, outDir);
  const packet = renderCritiquePacket(dna, result, images, outDir);
  if (!ai) {
    const file = await writeCritique(outDir, packet);
    out.write(`\nCritique packet: ${file}\nOpen the screenshots it lists, score the six criteria, and fill in its table.\nOr run again with --ai to ask Claude.\n`);
    return 0;
  }
  let scored;
  try {
    scored = await aiCritique(dna, result, images, { model });
  } catch (e) {
    err.write(`✗ ${(e as Error).message}\n`);
    await writeCritique(outDir, packet);
    return 1;
  }
  const file = await writeCritique(outDir, packet, scored);
  out.write(`\n${renderCritique(scored.critique, scored.model)}\nCritique: ${file}\n`);
  const low = scored.critique.scores.filter((s) => minScore !== undefined && s.score < minScore);
  return low.length ? 1 : 0;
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
