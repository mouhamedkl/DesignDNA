import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join } from "node:path";
import { z } from "zod";
import type { DesignDna } from "./schema.js";
import { pageName, type InspectResult, type SiteResult } from "./inspect.js";

/** The art-director rubric, the same six lines as Step 7 of the skill. */
export const criteria = [
  { id: "identity", question: "Identity: with the logo removed, could this only be this product?", five: "The concept is obvious in the first screen." },
  { id: "signatures", question: "Signatures: is every signature move visible where users will notice it?", five: "All present, none buried below the fold." },
  { id: "hierarchy", question: "Hierarchy: is there one clear first thing to read and one main action per screen?", five: "The eye lands where it should." },
  { id: "craft", question: "Craft: alignment, spacing rhythm, line lengths, type sizes from the scale.", five: "Nothing looks accidental." },
  { id: "restraint", question: "Restraint: no avoid pattern, no decoration the concept does not explain, no row of equal cards.", five: "Every element earns its place, and repeated items vary in size or form." },
  { id: "mobile", question: "Mobile: does the narrow screenshot keep the concept, not just stack it?", five: "It feels designed for the phone." },
] as const;
export type CriterionId = (typeof criteria)[number]["id"];

export const critiqueSchema = z.object({
  scores: z.array(
    z.object({
      criterion: z.enum(criteria.map((c) => c.id) as [CriterionId, ...CriterionId[]]),
      score: z.number().int().min(1).max(5),
      evidence: z.string().describe("One sentence pointing at something visible in the screenshots."),
      fix: z.string().describe("The single most useful change, or an empty string for a 5."),
    }),
  ),
  verdict: z.string().describe("Two sentences at most: does the page carry the direction?"),
});
export type Critique = z.infer<typeof critiqueSchema>;

export interface CritiqueImage {
  label: string;
  file: string;
}

/** The screenshots worth showing a critic: for each page (at most 3), each first screen and the widest full page. */
export function critiqueImages(result: InspectResult | SiteResult, outDir: string): CritiqueImage[] {
  const pages = "pages" in result ? result.pages : [result];
  const images: CritiqueImage[] = [];
  for (const [i, p] of pages.slice(0, 3).entries()) {
    const dir = "pages" in result ? join(outDir, `page-${i + 1}`) : outDir;
    const name = pageName(p.url);
    for (const v of p.viewports) {
      if (v.firstScreen) images.push({ label: `${name}, first screen at ${v.width}px`, file: join(dir, v.firstScreen) });
    }
    const widest = [...p.viewports].sort((a, b) => b.width - a.width)[0];
    if (widest?.screenshot) images.push({ label: `${name}, full page at ${widest.width}px`, file: join(dir, widest.screenshot) });
  }
  return images.slice(0, 12);
}

/** The brief a critic needs: the direction, its signatures and avoid list, and what the automated checks found. */
export function critiqueBrief(dna: DesignDna, result: InspectResult | SiteResult): string {
  const pages = "pages" in result ? result.pages : [result];
  const lines = [
    `Product: ${dna.product.name}: ${dna.product.summary}`,
    `Audience: ${dna.product.audience.join(", ")}. Personality: ${dna.product.personality.join(", ")}.`,
    `Art direction: ${dna.direction.name}: ${dna.direction.concept}`,
    ...(dna.product.type ? [`Product type: ${dna.product.type}${dna.product.frequency ? `, used ${dna.product.frequency}` : ""}${dna.product.expertise ? ` by ${dna.product.expertise} users` : ""}.`] : []),
    ...(dna.pages?.length
      ? ["", "Pages and what each must do (judge hierarchy against these):", ...dna.pages.map((p) => `- ${p.name}: ${p.goal} Primary: ${p.primary}. Density: ${p.density}.${p.show?.length ? ` First screen shows: ${p.show.join(", ")}.` : ""}`)]
      : []),
    "",
    "Signature moves that should be visible:",
    ...dna.signatures.map((s) => `- ${s}`),
    "",
    "Patterns that must not appear:",
    ...dna.avoid.map((a) => `- ${a}`),
    "",
    "Automated checks (fonts, colours, contrast, hierarchy, composition) already found:",
  ];
  const findings = pages.flatMap((p) =>
    p.viewports.flatMap((v) => v.findings.map((f) => `- ${pageName(p.url)} ${v.width}px, ${f.rule}: ${f.message}`)),
  );
  lines.push(...(findings.length ? findings.slice(0, 30) : ["- nothing"]));
  return lines.join("\n");
}

export function critiqueInstructions(): string {
  return [
    "You are a strict art director reviewing a rendered web page against its Design DNA.",
    "Score each criterion from 1 to 5 using only what is visible in the screenshots. 3 is competent",
    "but generic, 4 is good, 5 is exceptional. Do not reward intentions the screenshots do not show.",
    "Give one sentence of evidence per score that points at something visible, and the single most",
    "useful fix for anything under 5. The automated findings are listed so you do not repeat them;",
    "judge what a script cannot.",
    "",
    "| Criterion | Question | 5 means |",
    "|---|---|---|",
    ...criteria.map((c) => `| ${c.id} | ${c.question} | ${c.five} |`),
  ].join("\n");
}

/** A Markdown packet an agent can fill in itself: rubric, brief and screenshot list. */
export function renderCritiquePacket(dna: DesignDna, result: InspectResult | SiteResult, images: CritiqueImage[], outDir: string): string {
  const rel = (f: string) => (f.startsWith(outDir) ? f.slice(outDir.length).replace(/^[\\/]/, "") : f);
  return [
    `# Visual critique: ${dna.product.name}`,
    "",
    critiqueInstructions(),
    "",
    "## Brief",
    "",
    critiqueBrief(dna, result),
    "",
    "## Screenshots",
    "",
    ...images.map((i) => `- ${i.label}: [${rel(i.file)}](${rel(i.file)})`),
    "",
    "## Scores",
    "",
    "| Criterion | Score | Evidence | Fix |",
    "|---|---|---|---|",
    ...criteria.map((c) => `| ${c.id} |  |  |  |`),
    "",
  ].join("\n");
}

export function renderCritique(c: Critique, model?: string): string {
  const mean = c.scores.reduce((n, s) => n + s.score, 0) / (c.scores.length || 1);
  return [
    `**Visual critique${model ? ` (${model})` : ""}: ${mean.toFixed(1)} / 5.** ${c.verdict}`,
    "",
    "| Criterion | Score | Evidence | Fix |",
    "|---|---|---|---|",
    ...c.scores.map((s) => `| ${s.criterion} | ${s.score} | ${s.evidence.replace(/\|/g, "/")} | ${s.fix.replace(/\|/g, "/")} |`),
    "",
  ].join("\n");
}

export interface AiCritiqueOptions {
  model?: string;
  /** Effort for the model (low to max). Default high. */
  effort?: "low" | "medium" | "high" | "xhigh" | "max";
}

export const DEFAULT_CRITIC_MODEL = "claude-opus-5-5";

/**
 * Asks Claude to score the screenshots. Needs the optional `@anthropic-ai/sdk` package and an
 * Anthropic credential (ANTHROPIC_API_KEY, or a profile from `ant auth login`).
 */
export async function aiCritique(
  dna: DesignDna,
  result: InspectResult | SiteResult,
  images: CritiqueImage[],
  options: AiCritiqueOptions = {},
): Promise<{ critique: Critique; model: string }> {
  type Sdk = typeof import("@anthropic-ai/sdk");
  type ZodHelper = typeof import("@anthropic-ai/sdk/helpers/zod");
  let sdk: Sdk;
  let helper: ZodHelper;
  try {
    sdk = await import("@anthropic-ai/sdk");
    helper = await import("@anthropic-ai/sdk/helpers/zod");
  } catch {
    try {
      const req = createRequire(join(process.cwd(), "package.json"));
      sdk = req("@anthropic-ai/sdk") as Sdk;
      helper = req("@anthropic-ai/sdk/helpers/zod") as ZodHelper;
    } catch {
      throw new Error("The AI critic needs the Anthropic SDK. Install it in the project with: npm i -D @anthropic-ai/sdk");
    }
  }
  const Anthropic = sdk.default;
  const client = new Anthropic();
  const model = options.model ?? DEFAULT_CRITIC_MODEL;

  const content: Array<
    { type: "text"; text: string } | { type: "image"; source: { type: "base64"; media_type: "image/png"; data: string } }
  > = [];
  for (const image of images) {
    content.push({ type: "text", text: image.label });
    content.push({ type: "image", source: { type: "base64", media_type: "image/png", data: (await readFile(image.file)).toString("base64") } });
  }
  content.push({ type: "text", text: `${critiqueBrief(dna, result)}\n\nScore all six criteria.` });

  const response = await client.messages.parse({
    model,
    max_tokens: 16000,
    system: critiqueInstructions(),
    output_config: { effort: options.effort ?? "high", format: helper.zodOutputFormat(critiqueSchema) },
    messages: [{ role: "user", content }],
  });
  if (response.stop_reason === "refusal") throw new Error("The model declined to critique these screenshots.");
  if (!response.parsed_output) throw new Error(`The model did not return a critique (stop reason: ${response.stop_reason}).`);
  return { critique: response.parsed_output, model };
}

/** Writes critique.md (the packet, plus scores when there are any) and critique.json. */
export async function writeCritique(outDir: string, packet: string, ai?: { critique: Critique; model: string }): Promise<string> {
  const file = join(outDir, "critique.md");
  await writeFile(file, ai ? `${renderCritique(ai.critique, ai.model)}\n---\n\n${packet}` : packet);
  if (ai) await writeFile(join(outDir, "critique.json"), `${JSON.stringify({ model: ai.model, ...ai.critique }, null, 2)}\n`);
  return file;
}
