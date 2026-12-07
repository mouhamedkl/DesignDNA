#!/usr/bin/env node
import { readFile, writeFile } from "node:fs/promises";
import { realpathSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { validateDesignDna } from "./validate.js";
import { generateTokens, tokenFormats, type TokenFormat } from "./tokens.js";
import { agents, initSkill, isAgent, type Agent } from "./init.js";

const VERSION = "0.1.0";
const HELP = `designdna ${VERSION}

Usage:
  designdna init [dir]            Install the Design DNA skill into a project (default: .)
  designdna validate [files...]   Check Design DNA files (default: design-dna.md)
  designdna tokens [file]         Generate design tokens from a Design DNA file (default: design-dna.md)

Options:
  --agent <name>  init: claude, codex, cursor, gemini or all (repeatable, default: all)
  --force         init: overwrite an existing skill folder
  --strict        validate: treat warnings as errors
  --format <f>    tokens: css, tailwind or json (default: css)
  -o, --out <p>   tokens: write to a file instead of stdout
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
      out: { type: "string", short: "o" },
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
  const file = files[0] ?? "design-dna.md";
  let source: string;
  try {
    source = await readFile(file, "utf8");
  } catch {
    err.write(`✗ ${file}: cannot read file\n`);
    return 1;
  }
  const result = validateDesignDna(source);
  if (!result.ok || !result.dna) {
    err.write(`✗ ${file} is not valid, run designdna validate first\n`);
    for (const e of result.errors) err.write(`  error   ${e.path}: ${e.message}\n`);
    return 1;
  }
  const output = generateTokens(result.dna, format as TokenFormat);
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
