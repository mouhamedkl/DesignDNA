#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { realpathSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { validateDesignDna } from "./validate.js";

const VERSION = "0.1.0";
const HELP = `designdna ${VERSION}

Usage:
  designdna validate [files...]   Check Design DNA files (default: design-dna.md)

Options:
  --strict      Treat warnings as errors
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
