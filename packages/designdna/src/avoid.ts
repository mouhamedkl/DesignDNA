import type { DesignDna } from "./schema.js";
import type { Finding } from "./analyze.js";
import type { StyleFingerprint } from "./fingerprint.js";
import type { Rgb } from "./color.js";

/**
 * Turns the `avoid` items a browser can recognise into automatic checks. Everything else in
 * the avoid list stays in the report's manual review.
 */
export type AvoidCheckName = "purple-blue-gradient" | "gradient" | "card-row";

/** One `avoid` item and, when it can be checked automatically, whether the page shows it. */
export interface AvoidCheck {
  item: string;
  check?: AvoidCheckName;
  found: boolean;
  /** Elements that show the pattern. */
  where: string[];
}

const COLOR_WORDS =
  /\b(red|orange|yellow|green|teal|cyan|blue|purple|violet|indigo|pink|magenta|rainbow|neon|gold|grey|gray|black|white)\b/;

/** Which automatic check, if any, matches an avoid item's wording. */
export function avoidCheckFor(item: string): AvoidCheckName | undefined {
  const t = item.toLowerCase();
  if (/gradient/.test(t)) {
    if (/\b(purple|violet|indigo)\b/.test(t) && /\bblue\b/.test(t)) return "purple-blue-gradient";
    // A gradient in other named colors is not something this check can judge.
    return COLOR_WORDS.test(t) ? undefined : "gradient";
  }
  if (/\bcards?\b/.test(t) && /\b(grid|row|rows|column|columns|equal)\b/.test(t)) return "card-row";
  return undefined;
}

function hsl([r, g, b]: Rgb): { h: number; s: number; l: number } {
  const [R, G, B] = [r / 255, g / 255, b / 255];
  const max = Math.max(R, G, B);
  const min = Math.min(R, G, B);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = max === R ? (G - B) / d + (G < B ? 6 : 0) : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
  return { h: h * 60, s, l };
}

const vivid = (c: Rgb, from: number, to: number) => {
  const { h, s, l } = hsl(c);
  return s >= 0.3 && l > 0.15 && l < 0.85 && h >= from && h < to;
};
/** Violet and purple, including the indigo-violet of #7c3aed and #8b5cf6. */
export const isPurple = (c: Rgb) => vivid(c, 250, 300);
/** Blue, from cyan-blue to indigo (#2563eb, #3b82f6, #6366f1). */
export const isBlue = (c: Rgb) => vivid(c, 190, 250);

/** Gradients on the page that run between a purple and a blue stop. */
export function purpleBlueGradients(fp: StyleFingerprint): string[] {
  return (fp.gradients ?? [])
    .filter((g) => g.stops.some(isPurple) && g.stops.some(isBlue))
    .map((g) => `\`${g.selector}\` (${Math.round(g.share * 100)}% of the first screen)`);
}

function detect(check: AvoidCheckName, fp: StyleFingerprint): string[] {
  if (check === "purple-blue-gradient") return purpleBlueGradients(fp);
  if (check === "gradient") {
    const large = (fp.gradients ?? []).filter((g) => g.share >= 0.1);
    if (large.length) return large.map((g) => `\`${g.selector}\` (${Math.round(g.share * 100)}% of the first screen)`);
    return fp.patterns.gradientBackground ? ["a gradient background"] : [];
  }
  return fp.patterns.cardRow ? ["a row of three or more boxes of the same size"] : [];
}

/** Checks the page against the DNA's avoid list. Returns one finding per avoid item the page shows. */
export function checkAvoidList(dna: DesignDna, fp: StyleFingerprint): { checks: AvoidCheck[]; findings: Finding[] } {
  const checks: AvoidCheck[] = [];
  const findings: Finding[] = [];
  for (const item of dna.avoid) {
    const check = avoidCheckFor(item);
    const where = check ? detect(check, fp) : [];
    checks.push({ item, check, found: where.length > 0, where });
    if (check && where.length) {
      findings.push({
        // The card-row detector is a heuristic, so it warns; gradients are read from the CSS.
        severity: check === "card-row" ? "warning" : "error",
        rule: `avoid-${check}`,
        message: `The page shows a pattern the Design DNA avoids: "${item.replace(/\.$/, "")}"`,
        examples: where.slice(0, 3),
      });
    }
  }
  return { checks, findings };
}

/** Combines the checks of several viewports: an item is found if any viewport shows it. */
export function mergeAvoidChecks(lists: AvoidCheck[][]): AvoidCheck[] {
  const first = lists[0];
  if (!first) return [];
  return first.map((c, i) => {
    const all = lists.map((l) => l[i]).filter((x): x is AvoidCheck => x !== undefined);
    return { ...c, found: all.some((x) => x.found), where: [...new Set(all.flatMap((x) => x.where))] };
  });
}
