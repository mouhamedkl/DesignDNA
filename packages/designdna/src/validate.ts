import { designDnaSchema, type DesignDna } from "./schema.js";
import { parseFrontmatter } from "./parse.js";
import { contrastRatio } from "./contrast.js";

export interface Issue {
  path: string;
  message: string;
}

export interface ValidationResult {
  ok: boolean;
  dna?: DesignDna;
  errors: Issue[];
  warnings: Issue[];
}

/** Minimum body sections a Design DNA file should explain in prose. */
export const recommendedSections = ["Rationale"] as const;

const WCAG_AA_TEXT = 4.5;
const WCAG_AA_LARGE = 3;

export function validateDesignDna(source: string): ValidationResult {
  let data: unknown;
  let body: string;
  try {
    ({ data, body } = parseFrontmatter(source));
  } catch (err) {
    return {
      ok: false,
      errors: [{ path: "(file)", message: (err as Error).message }],
      warnings: [],
    };
  }

  const parsed = designDnaSchema.safeParse(data);
  if (!parsed.success) {
    return {
      ok: false,
      errors: parsed.error.issues.map((i) => ({
        path: i.path.length ? i.path.join(".") : "(root)",
        message: i.message,
      })),
      warnings: [],
    };
  }

  const dna = parsed.data;
  const warnings: Issue[] = [];
  const color = (role: string) => {
    const ref = dna.color.roles[role];
    return ref ? dna.color.palette[ref]?.value : undefined;
  };

  const checks: Array<[string, string, number]> = [
    ["text", "background", WCAG_AA_TEXT],
    ["text", "surface", WCAG_AA_TEXT],
    ["muted", "background", WCAG_AA_LARGE],
    ["accent", "background", WCAG_AA_LARGE],
  ];
  for (const [fg, bg, min] of checks) {
    const a = color(fg);
    const b = color(bg);
    if (!a || !b) continue;
    const ratio = contrastRatio(a, b);
    if (ratio < min) {
      warnings.push({
        path: `color.roles.${fg}`,
        message: `${fg} on ${bg} has contrast ${ratio.toFixed(2)}:1, below ${min}:1 (WCAG AA)`,
      });
    }
  }

  if (!dna.direction.explored?.length) {
    warnings.push({
      path: "direction.explored",
      message: "No alternative directions recorded; Design DNA expects you to compare at least two",
    });
  }

  for (const section of recommendedSections) {
    if (!new RegExp(`^#{1,3}\\s+${section}\\b`, "im").test(body)) {
      warnings.push({
        path: "(body)",
        message: `Missing a "## ${section}" section explaining why these choices fit the product`,
      });
    }
  }

  return { ok: true, dna, errors: [], warnings };
}
