import { readFile } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import { createInterface } from "node:readline";
import { join, resolve } from "node:path";
import { validateDesignDna } from "./validate.js";
import { renderComponentGuide } from "./components.js";
import { inspectSite, pageName } from "./inspect.js";
import { critiqueInstructions } from "./critique.js";
import { computeSeed, explainTotal, hueName } from "./seed.js";
import { detectProject, renderDetection } from "./detect.js";
import { generateTokens, tokenFormats, type TokenFormat } from "./tokens.js";
import { profileReferences, renderRefsSummary } from "./refs.js";

/**
 * A Model Context Protocol server over stdio (JSON-RPC 2.0, one message per line) that exposes
 * the designdna commands as tools, so Claude Code, Codex, Cursor and Gemini CLI can call them
 * without shelling out. No SDK dependency: the server only needs initialize, ping,
 * tools/list and tools/call.
 */

const VERSION = (
  JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as { version: string }
).version;

export const supportedProtocolVersions = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];

type Json = Record<string, unknown>;
type Content = { type: "text"; text: string } | { type: "image"; data: string; mimeType: string };
interface ToolResult {
  content: Content[];
  isError?: boolean;
}

interface Tool {
  name: string;
  title: string;
  description: string;
  inputSchema: Json;
  annotations?: Json;
  run(args: Json, cwd: string): Promise<ToolResult>;
}

const text = (t: string, isError = false): ToolResult => ({ content: [{ type: "text", text: t }], ...(isError ? { isError } : {}) });
const str = (v: unknown, fallback: string) => (typeof v === "string" && v.trim() ? v : fallback);
const readOnly = { readOnlyHint: true, openWorldHint: false };

async function loadDna(args: Json, cwd: string) {
  const file = resolve(cwd, str(args.path, "design-dna.md"));
  let source: string;
  try {
    source = await readFile(file, "utf8");
  } catch {
    return { error: text(`Cannot read ${file}. Write design-dna.md first (see the design-dna skill).`, true) };
  }
  const result = validateDesignDna(source);
  if (!result.ok || !result.dna) {
    return {
      error: text(`${file} is not valid:\n${result.errors.map((e) => `- ${e.path}: ${e.message}`).join("\n")}`, true),
    };
  }
  return { dna: result.dna };
}

const pathProp = { type: "string", description: "Path to design-dna.md, relative to the project (default: design-dna.md)" };

export const tools: Tool[] = [
  {
    name: "designdna_detect",
    title: "Detect existing design system",
    description:
      "Read a project and list its framework, styling, component and icon libraries, fonts, named colors, most used colors, dark mode and RTL. Run before designing so the Design DNA restyles what exists.",
    inputSchema: { type: "object", properties: { dir: { type: "string", description: "Project folder (default: .)" } } },
    annotations: readOnly,
    async run(args, cwd) {
      return text(renderDetection(await detectProject(resolve(cwd, str(args.dir, ".")))));
    },
  },
  {
    name: "designdna_seed",
    title: "Seed the first art direction",
    description:
      "Compute the seeded starting point (concept source, ground, ground hue, display type category, three display face candidates, page composition and two style vocabularies to blend) for a product name, used for the first of three art directions.",
    inputSchema: {
      type: "object",
      properties: { name: { type: "string", description: "Product name" } },
      required: ["name"],
    },
    annotations: readOnly,
    async run(args) {
      if (typeof args.name !== "string" || !args.name.trim()) return text("name is required", true);
      const s = computeSeed(args.name);
      return text(
        `total: ${explainTotal(args.name, s.total)}\nsource: ${s.source}\nground: ${s.ground}\nhue: ${s.hue} (${hueName(s.hue)})\ntype: ${s.type}\nfonts: ${s.fonts.join(", ")}\nlayout: ${s.composition}\nstyles: ${s.vocabularies[0]} (logic) + ${s.vocabularies[1]} (moves)`,
      );
    },
  },
  {
    name: "designdna_validate",
    title: "Validate design-dna.md",
    description: "Check design-dna.md: schema errors, WCAG contrast of color roles and components, focus states, rationale.",
    inputSchema: { type: "object", properties: { path: pathProp } },
    annotations: readOnly,
    async run(args, cwd) {
      const file = resolve(cwd, str(args.path, "design-dna.md"));
      let source: string;
      try {
        source = await readFile(file, "utf8");
      } catch {
        return text(`Cannot read ${file}`, true);
      }
      const r = validateDesignDna(source);
      const lines = [r.ok ? `✓ ${file} is valid` : `✗ ${file} has errors`];
      for (const e of r.errors) lines.push(`error ${e.path}: ${e.message}`);
      for (const w of r.warnings) lines.push(`warning ${w.path}: ${w.message}`);
      return text(lines.join("\n"), !r.ok);
    },
  },
  {
    name: "designdna_tokens",
    title: "Generate design tokens",
    description:
      "Turn design-dna.md into tokens: css (custom properties), tailwind (v4 @theme), shadcn (shadcn/ui variables) or json (DTCG). Returns the file content; write it into the project's theme file.",
    inputSchema: {
      type: "object",
      properties: { path: pathProp, format: { type: "string", enum: [...tokenFormats], description: "Default: css" } },
    },
    annotations: readOnly,
    async run(args, cwd) {
      const format = str(args.format, "css");
      if (!tokenFormats.includes(format as TokenFormat)) return text(`format must be one of ${tokenFormats.join(", ")}`, true);
      const { dna, error } = await loadDna(args, cwd);
      if (error) return error;
      return text(generateTokens(dna, format as TokenFormat));
    },
  },
  {
    name: "designdna_components",
    title: "Component guidelines",
    description:
      "Markdown guidelines for each component in design-dna.md: look, colors with tokens and contrast, states, do and avoid.",
    inputSchema: { type: "object", properties: { path: pathProp } },
    annotations: readOnly,
    async run(args, cwd) {
      const { dna, error } = await loadDna(args, cwd);
      if (error) return error;
      return text(renderComponentGuide(dna));
    },
  },
  {
    name: "designdna_refs",
    title: "Study reference sites",
    description:
      "Measure real websites in the product's category (find them with web search first) in Chromium (needs Playwright): fonts, type scale, ground and accent colors, first-screen composition, navigation, density, corners. Returns the conventions most of them share (the category's default look to move away from) and their first-screen screenshots. With a design-dna.md present, also reports which conventions the DNA follows and whether it is too close to any one reference.",
    inputSchema: {
      type: "object",
      properties: {
        urls: { type: "array", items: { type: "string" }, minItems: 1, description: "Reference URLs, ideally 4 to 6 from the category and 1 or 2 from outside it" },
        path: { type: "string", description: "Path to design-dna.md to compare with (default: design-dna.md, skipped when it does not exist)" },
        screenshots: { type: "boolean", description: "Return the desktop first screens (default: true, first 6)" },
      },
      required: ["urls"],
    },
    annotations: { readOnlyHint: false, openWorldHint: true },
    async run(args, cwd) {
      const urls = Array.isArray(args.urls) ? args.urls.filter((u): u is string => typeof u === "string") : [];
      if (!urls.length) return text("urls is required", true);
      let dna;
      if (existsSync(resolve(cwd, str(args.path, "design-dna.md")))) {
        const loaded = await loadDna(args, cwd);
        if (loaded.error) return loaded.error;
        dna = loaded.dna;
      }
      const outDir = join(cwd, "designdna-refs");
      let result;
      try {
        result = await profileReferences({ urls, dna, outDir });
      } catch (e) {
        return text((e as Error).message, true);
      }
      const lines = [
        renderRefsSummary(result),
        "",
        `Full table: ${result.report}`,
        "",
        "Now look at the screenshots: for each reference, name one principle worth borrowing (how it orders information, paces the page, makes the main action obvious), not its look. Record them in research.references of design-dna.md, and the conventions you will not repeat in research.conventions.",
      ];
      const content: Content[] = [{ type: "text", text: lines.join("\n") }];
      if (args.screenshots !== false) {
        for (const p of result.profiles.slice(0, 6)) {
          const shot = p.screenshots.find((s) => s.endsWith("-1280.png"));
          if (!shot) continue;
          const data = await readFile(join(outDir, shot));
          content.push({ type: "text", text: p.url }, { type: "image", data: data.toString("base64"), mimeType: "image/png" });
        }
      }
      return { content };
    },
  },
  {
    name: "designdna_inspect",
    title: "Inspect rendered pages",
    description:
      "Open running pages in Chromium (needs Playwright), check fonts, palette, contrast, overflow, text size, visual hierarchy, composition and tap targets against design-dna.md, compare pages with each other, and return the findings with screenshots so you can judge the art direction yourself.",
    inputSchema: {
      type: "object",
      properties: {
        urls: { type: "array", items: { type: "string" }, minItems: 1, description: "Page URLs, e.g. http://localhost:3000" },
        path: pathProp,
        widths: { type: "array", items: { type: "integer", minimum: 200, maximum: 4000 }, description: "Default: [375, 1280]. Tablet: 768, desktop: 1440, wide: 1920" },
        screenshots: { type: "boolean", description: "Return screenshots of the widest viewport (default: true, first 4 pages)" },
      },
      required: ["urls"],
    },
    annotations: { readOnlyHint: false, openWorldHint: true },
    async run(args, cwd) {
      const urls = Array.isArray(args.urls) ? args.urls.filter((u): u is string => typeof u === "string") : [];
      if (!urls.length) return text("urls is required", true);
      const widths = Array.isArray(args.widths) ? args.widths.map(Number) : undefined;
      const { dna, error } = await loadDna(args, cwd);
      if (error) return error;
      const outDir = join(cwd, "designdna-report");
      let site;
      try {
        site = await inspectSite({ urls, dna, widths, outDir });
      } catch (e) {
        return text((e as Error).message, true);
      }
      const lines = [`${site.errors} error(s), ${site.warnings} warning(s). Report: ${site.report}`];
      for (const p of site.pages) {
        lines.push("", `## ${pageName(p.url)}`);
        for (const v of p.viewports) {
          lines.push(`${v.width}px: ${v.findings.length ? "" : "no issues"}`);
          for (const f of v.findings) lines.push(`- ${f.severity} ${f.rule}: ${f.message}${f.examples.length ? ` (${f.examples.slice(0, 2).join("; ")})` : ""}`);
          const m = v.metrics;
          if (m) {
            const focal = m.hierarchy.focal ? `${m.hierarchy.focal.tag} ${m.hierarchy.focal.fontSize}px "${m.hierarchy.focal.text}"` : "none";
            lines.push(
              `  measures: focal ${focal}; H1/body ${m.hierarchy.scale ?? "n/a"}x; main action ${m.hierarchy.primaryAction ? `"${m.hierarchy.primaryAction}"` : "none"}; first-screen coverage ${Math.round(m.composition.coverage * 100)}%; weight x ${m.composition.balance.x}, y ${m.composition.balance.y}; ${m.composition.screens} screens`,
            );
          }
        }
      }
      if (site.pages.length > 1) {
        lines.push("", "## Consistency across pages");
        for (const c of site.consistency) {
          lines.push(`${c.width}px: ${c.findings.length ? "" : "consistent"}`);
          for (const f of c.findings) lines.push(`- ${f.rule}: ${f.message} (${f.examples.join("; ")})`);
        }
      }
      lines.push(
        "",
        `Now critique the screenshots below for "${dna.product.name}" (direction: ${dna.direction.name}).`,
        critiqueInstructions(),
        "",
        "Signature moves that should be visible:",
        ...dna.signatures.map((s) => `- ${s}`),
        "",
        "Patterns that must not appear:",
        ...dna.avoid.map((a) => `- ${a}`),
        "",
        "Fix every criterion under 4, then call this tool again.",
      );
      const content: Content[] = [{ type: "text", text: lines.join("\n") }];
      if (args.screenshots !== false) {
        for (const [i, p] of site.pages.slice(0, 4).entries()) {
          const widest = [...p.viewports].sort((a, b) => b.width - a.width)[0];
          if (!widest?.screenshot) continue;
          const data = await readFile(join(outDir, `page-${i + 1}`, widest.screenshot));
          content.push({ type: "image", data: data.toString("base64"), mimeType: "image/png" });
        }
      }
      return { content };
    },
  },
];

interface Request {
  jsonrpc: "2.0";
  id?: string | number | null;
  method: string;
  params?: Json;
}

const reply = (id: Request["id"], result: unknown) => ({ jsonrpc: "2.0" as const, id: id ?? null, result });
const fail = (id: Request["id"], code: number, message: string) => ({ jsonrpc: "2.0" as const, id: id ?? null, error: { code, message } });

/** Handles one JSON-RPC message. Returns undefined for notifications. */
export async function handleMessage(msg: Request, cwd = process.cwd()): Promise<Json | undefined> {
  const isNotification = msg.id === undefined;
  switch (msg.method) {
    case "initialize": {
      const asked = String(msg.params?.protocolVersion ?? "");
      return reply(msg.id, {
        protocolVersion: supportedProtocolVersions.includes(asked) ? asked : supportedProtocolVersions[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "designdna", title: "Design DNA", version: VERSION },
        instructions:
          "Design DNA tools. Typical flow: designdna_detect, designdna_refs on real sites in the category, then write design-dna.md with the design-dna skill (designdna_seed for the first direction), designdna_validate, designdna_tokens, build, then designdna_inspect on every changed page.",
      });
    }
    case "ping":
      return isNotification ? undefined : reply(msg.id, {});
    case "tools/list":
      return reply(msg.id, {
        tools: tools.map(({ run: _run, ...t }) => t),
      });
    case "tools/call": {
      const name = String(msg.params?.name ?? "");
      const tool = tools.find((t) => t.name === name);
      if (!tool) return fail(msg.id, -32602, `Unknown tool: ${name}`);
      const args = (msg.params?.arguments ?? {}) as Json;
      try {
        return reply(msg.id, await tool.run(args, cwd));
      } catch (e) {
        return reply(msg.id, text(`${name} failed: ${(e as Error).message}`, true));
      }
    }
    default:
      if (isNotification) return undefined;
      return fail(msg.id, -32601, `Method not found: ${msg.method}`);
  }
}

/** Runs the server on stdin/stdout until stdin closes. Logs go to stderr. */
export async function serveStdio(): Promise<void> {
  const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
  const pending = new Set<Promise<void>>();
  for await (const line of rl) {
    if (!line.trim()) continue;
    let msg: Request;
    try {
      msg = JSON.parse(line) as Request;
    } catch {
      process.stdout.write(`${JSON.stringify(fail(null, -32700, "Parse error"))}\n`);
      continue;
    }
    const job = handleMessage(msg).then((res) => {
      if (res) process.stdout.write(`${JSON.stringify(res)}\n`);
    });
    pending.add(job);
    void job.finally(() => pending.delete(job));
  }
  await Promise.all(pending);
}
