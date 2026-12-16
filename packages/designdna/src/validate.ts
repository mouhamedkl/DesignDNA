import { designDnaSchema, type DesignDna } from "./schema.js";
import { parseFrontmatter } from "./parse.js";
import { contrastRatio } from "./contrast.js";
import { styleVocabularies } from "./seed.js";
import { checkLayoutSpec } from "./structure.js";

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

  const interactive = /button|link|input|field|select|tab|toggle|switch|checkbox|radio|menu|nav|search|slider/;
  for (const [name, c] of Object.entries(dna.components ?? {})) {
    if (c.fill && c.text) {
      const ratio = contrastRatio(dna.color.palette[c.text]!.value, dna.color.palette[c.fill]!.value);
      if (ratio < WCAG_AA_TEXT) {
        warnings.push({
          path: `components.${name}.text`,
          message: `${c.text} on ${c.fill} has contrast ${ratio.toFixed(2)}:1, below ${WCAG_AA_TEXT}:1 (WCAG AA)`,
        });
      }
    }
    if (interactive.test(`${name} ${c.kind ?? ""}`) && !Object.keys(c.states ?? {}).some((s) => /focus/i.test(s))) {
      warnings.push({
        path: `components.${name}.states`,
        message: `"${name}" is interactive but has no focus state`,
      });
    }
  }

  if (!dna.direction.explored?.length) {
    warnings.push({
      path: "direction.explored",
      message: "No alternative directions recorded; Design DNA expects you to compare at least two",
    });
  }

  // Art direction: named styles are vocabularies to blend, never presets.
  const style = dna.direction.style;
  if (style) {
    const words = (s: string) => s.toLowerCase().replace(/\(.*?\)/g, "").trim();
    const named = new Set([...styleVocabularies, ...style.blend.map((b) => b.vocabulary)].map(words));
    if (named.has(words(style.name))) {
      warnings.push({
        path: "direction.style.name",
        message: `"${style.name}" is a vocabulary's name, not a new style: name the blend in the product's words`,
      });
    }
    if (style.blend.length < 2) {
      warnings.push({
        path: "direction.style.blend",
        message: "Only one vocabulary: a single named style becomes a preset; blend at least two (references/styles.md)",
      });
    }
    for (const [i, b] of style.blend.entries()) {
      if (b.takes.length > 4) {
        warnings.push({
          path: `direction.style.blend.${i}.takes`,
          message: `Takes ${b.takes.length} things from "${b.vocabulary}": borrowing that much reproduces it; keep 2 or 3 and translate them`,
        });
      }
    }
    if (!style.rules?.length) {
      warnings.push({
        path: "direction.style.rules",
        message: "Add at least one rule of the style's own, from the product's world, that none of its vocabularies has",
      });
    }
  }

  // Product intelligence: who comes back how often decides how much a screen should hold.
  const { frequency, expertise } = dna.product;
  const heavy = (frequency === "daily" || frequency === "all-day") && expertise !== "newcomer";
  const light = (frequency === "once" || frequency === "occasional") && expertise !== "expert";
  for (const [i, page] of (dna.pages ?? []).entries()) {
    if (heavy && page.density === "airy") {
      warnings.push({
        path: `pages.${i}.density`,
        message: `"${page.name}" is airy, but its users come back ${frequency} and know the product: they usually need more on one screen (compact or balanced), or say why in the Rationale`,
      });
    }
    if (light && page.density === "compact") {
      warnings.push({
        path: `pages.${i}.density`,
        message: `"${page.name}" is compact, but its users come ${frequency} and are not experts: stage the information (balanced or airy), or say why in the Rationale`,
      });
    }
  }
  const used = new Set((dna.pages ?? []).flatMap((p) => p.journeys ?? []));
  if (dna.pages?.some((p) => p.journeys)) {
    for (const j of dna.product.journeys ?? []) {
      if (!used.has(j.name)) {
        warnings.push({ path: "product.journeys", message: `Journey "${j.name}" passes through none of the pages` });
      }
    }
  }
  if (dna.pages && !dna.product.journeys) {
    warnings.push({ path: "product.journeys", message: "Pages are listed but no user journeys: name the 2 to 5 things users come to do" });
  }

  warnings.push(...checkLayoutSpec(dna));

  // A missing study is not flagged (older files, offline work); a thin one is.
  if (dna.research) {
    if (dna.research.references.length < 3) {
      warnings.push({
        path: "research.references",
        message: `Only ${dna.research.references.length} reference(s); compare at least 3 to see what the category shares`,
      });
    }
    if (!dna.research.conventions?.length) {
      warnings.push({
        path: "research.conventions",
        message: "Name the conventions the references share that this product moves away from",
      });
    }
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
