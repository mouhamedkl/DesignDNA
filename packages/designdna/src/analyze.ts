import type { DesignDna } from "./schema.js";
import type { PageSnapshot, TextSample } from "./collect.js";
import { contrastRatio } from "./contrast.js";
import { nearestPaletteColor, parseCssColor, rgbToHex } from "./color.js";

export type Severity = "error" | "warning";

export interface Finding {
  severity: Severity;
  rule:
    | "missing-font"
    | "off-dna-font"
    | "contrast"
    | "off-palette"
    | "overflow"
    | "tiny-text"
    | "tap-target"
    | "visual-change"
    | `consistency-${string}`
    | `hierarchy-${string}`
    | `composition-${string}`
    | `structure-${string}`
    | `avoid-${string}`;
  message: string;
  examples: string[];
}

export interface AnalyzeOptions {
  /** Max RGB distance for a color to count as a palette color. */
  paletteTolerance?: number;
  /** Text smaller than this (px) is flagged. */
  minFontSize?: number;
}

const GENERIC = new Set([
  "serif", "sans-serif", "monospace", "cursive", "fantasy", "system-ui", "ui-sans-serif",
  "ui-serif", "ui-monospace", "ui-rounded", "emoji", "math", "fangsong",
]);

export function firstFamily(fontFamily: string): string {
  return (fontFamily.split(",")[0] ?? "").trim().replace(/^["']|["']$/g, "");
}

export function dnaFamilies(dna: DesignDna): string[] {
  const { display, body, mono } = dna.typography;
  return [...new Set([display.family, body.family, ...(mono ? [mono.family] : [])])];
}

function isLargeText(s: TextSample): boolean {
  return s.fontSize >= 24 || (s.fontSize >= 18.66 && s.fontWeight >= 700);
}

function example(s: TextSample, detail: string): string {
  return `\`${s.selector}\` "${s.text}" (${detail})`;
}

function grouped(map: Map<string, string[]>, limit = 3): Array<[string, number, string[]]> {
  return [...map.entries()]
    .map(([key, list]): [string, number, string[]] => [key, list.length, list.slice(0, limit)])
    .sort((a, b) => b[1] - a[1]);
}

export function analyzeSnapshot(dna: DesignDna, snap: PageSnapshot, options: AnalyzeOptions = {}): Finding[] {
  const tolerance = options.paletteTolerance ?? 12;
  const minFont = options.minFontSize ?? 12;
  const findings: Finding[] = [];
  const families = dnaFamilies(dna);
  const known = new Set(families.map((f) => f.toLowerCase()));

  for (const family of families) {
    if (snap.fontsAvailable[family] === false) {
      findings.push({
        severity: "error",
        rule: "missing-font",
        message: `"${family}" is in the DNA but the page cannot render it; it falls back to another font. Load it (for example with @font-face or a font provider).`,
        examples: [],
      });
    }
  }

  if (snap.scrollWidth > snap.width + 1) {
    findings.push({
      severity: "error",
      rule: "overflow",
      message: `The page scrolls sideways at ${snap.width}px: content is ${snap.scrollWidth}px wide.`,
      examples: [],
    });
  }

  const offFonts = new Map<string, string[]>();
  const lowContrast: string[] = [];
  const offColors = new Map<string, string[]>();
  const tiny: string[] = [];

  for (const s of snap.samples) {
    const family = firstFamily(s.fontFamily);
    if (family && !known.has(family.toLowerCase()) && !GENERIC.has(family.toLowerCase())) {
      offFonts.set(family, [...(offFonts.get(family) ?? []), example(s, family)]);
    }

    const fg = parseCssColor(s.color);
    const bg = parseCssColor(s.background);
    if (fg && bg) {
      const ratio = contrastRatio(rgbToHex(fg), rgbToHex(bg));
      const min = isLargeText(s) ? 3 : 4.5;
      if (ratio < min) {
        lowContrast.push(example(s, `${ratio.toFixed(2)}:1 on ${rgbToHex(bg)}, needs ${min}:1`));
      }
    }

    for (const [kind, rgb] of [["text", fg], ["background", bg]] as const) {
      if (!rgb) continue;
      const near = nearestPaletteColor(rgb, dna.color.palette);
      if (!near || near.distance > tolerance) {
        const hex = rgbToHex(rgb);
        const key = `${hex} (${kind})`;
        const hint = near ? `closest: ${near.name}` : "no palette";
        offColors.set(key, [...(offColors.get(key) ?? []), example(s, hint)]);
      }
    }

    if (s.fontSize < minFont) tiny.push(example(s, `${s.fontSize}px`));
  }

  if (lowContrast.length) {
    findings.push({
      severity: "error",
      rule: "contrast",
      message: `${lowContrast.length} text element(s) are below WCAG AA contrast.`,
      examples: lowContrast.slice(0, 5),
    });
  }
  for (const [family, count, examples] of grouped(offFonts)) {
    findings.push({
      severity: "warning",
      rule: "off-dna-font",
      message: `${count} element(s) use "${family}", which is not a DNA font.`,
      examples,
    });
  }
  for (const [color, count, examples] of grouped(offColors)) {
    findings.push({
      severity: "warning",
      rule: "off-palette",
      message: `${count} element(s) use ${color}, which is not in the DNA palette.`,
      examples,
    });
  }
  if (tiny.length) {
    findings.push({
      severity: "warning",
      rule: "tiny-text",
      message: `${tiny.length} text element(s) are smaller than ${minFont}px.`,
      examples: tiny.slice(0, 5),
    });
  }
  return findings;
}
