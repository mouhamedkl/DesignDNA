import type { Finding } from "./analyze.js";
import type { DesignDna, GridSpec, NavPattern } from "./schema.js";
import type { LayoutSnapshot, NavBox } from "./layout.js";

interface Issue {
  path: string;
  message: string;
}

/** Bottom tabs hold at most this many destinations; a top bar or sidebar this many before it needs grouping. */
const MAX_TABS = 5;
const MAX_ITEMS = 7;
/** Patterns that only work on wide screens and need a phone pattern of their own. */
const WIDE_ONLY: NavPattern[] = ["sidebar", "icon-rail"];

const onScale = (v: number, scale: number[], tolerance = 1) => v === 0 || scale.some((s) => Math.abs(s - v) <= tolerance);
const isGrid = (g: DesignDna["layout"]["grid"]): g is GridSpec => typeof g === "object";

/** Checks the layout section of a DNA for gaps and contradictions: grid, spacing, navigation and page sections. */
export function checkLayoutSpec(dna: DesignDna): Issue[] {
  const warnings: Issue[] = [];
  const { grid, spacing, navigation } = dna.layout;

  if (!isGrid(grid)) {
    warnings.push({
      path: "layout.grid",
      message: "The grid is free text: give columns, gutter and margin (and a mobile grid) so it can be built and checked",
    });
  }

  if (spacing) {
    const { base, scale } = spacing;
    if (scale.some((v, i) => i > 0 && v <= scale[i - 1]!)) {
      warnings.push({ path: "layout.spacing.scale", message: "List the spacing scale smallest first, without repeats" });
    }
    const loose = scale.filter((v) => v !== 0 && v % (base / 2) !== 0);
    if (loose.length) {
      warnings.push({
        path: "layout.spacing.scale",
        message: `${loose.join(", ")} ${loose.length > 1 ? "are not multiples" : "is not a multiple"} of the base (${base}) or half of it`,
      });
    }
    const section = spacing.section ?? [];
    const off = section.filter((v) => !onScale(v, scale, 0));
    if (off.length) {
      warnings.push({ path: "layout.spacing.section", message: `Section gaps ${off.join(", ")} are not on the spacing scale` });
    }
    if (section.length && new Set(section).size < 2) {
      warnings.push({
        path: "layout.spacing.section",
        message: "Only one section gap: give at least two so the page has a rhythm (tight after related sections, wide before a change)",
      });
    }
    if (isGrid(grid)) {
      const sizes: Array<[string, number | undefined]> = [
        ["gutter", grid.gutter],
        ["margin", grid.margin],
        ["mobile.gutter", grid.mobile?.gutter],
        ["mobile.margin", grid.mobile?.margin],
      ];
      for (const [key, v] of sizes) {
        if (v !== undefined && !onScale(v, scale, 0)) {
          warnings.push({ path: `layout.grid.${key}`, message: `${v}px is not on the spacing scale (${scale.join(", ")})` });
        }
      }
    }
  } else {
    warnings.push({ path: "layout.spacing", message: "No spacing scale: list the values the product uses (base and scale)" });
  }

  if (isGrid(grid) && !grid.mobile && grid.columns > 4) {
    warnings.push({ path: "layout.grid.mobile", message: `${grid.columns} columns will not fit a phone: give the mobile grid` });
  }

  if (navigation) {
    const n = navigation.items?.length ?? 0;
    const phone = navigation.mobile ?? navigation.pattern;
    if (phone === "bottom-tabs" && n > MAX_TABS) {
      warnings.push({
        path: "layout.navigation.items",
        message: `${n} items do not fit bottom tabs (at most ${MAX_TABS}): move the rest into a menu`,
      });
    } else if (["top-bar", "sidebar", "icon-rail"].includes(navigation.pattern) && n > MAX_ITEMS) {
      warnings.push({
        path: "layout.navigation.items",
        message: `${n} top-level items: people scan about ${MAX_ITEMS} at most; group them or move some into the content`,
      });
    }
    if (WIDE_ONLY.includes(phone)) {
      warnings.push({
        path: "layout.navigation.mobile",
        message: `A ${phone} does not fit a phone: name the mobile pattern (bottom-tabs, menu...)`,
      });
    }
    const { frequency } = dna.product;
    if ((frequency === "once" || frequency === "occasional") && (navigation.pattern === "sidebar" || navigation.pattern === "icon-rail")) {
      warnings.push({
        path: "layout.navigation.pattern",
        message: `A ${navigation.pattern} suits tools people live in; users who come ${frequency} usually need less chrome, or say why in the Rationale`,
      });
    }
  } else {
    warnings.push({
      path: "layout.navigation",
      message: "No navigation pattern: say how people move between pages (references/layout.md, Navigation)",
    });
  }

  for (const [i, page] of (dna.pages ?? []).entries()) {
    const sections = page.sections ?? [];
    for (let k = 1; k < sections.length; k++) {
      const a = sections[k - 1]!;
      const b = sections[k]!;
      if (a.density === b.density && (a.width ?? "wide") === (b.width ?? "wide")) {
        warnings.push({
          path: `pages.${i}.sections.${k}`,
          message: `"${a.name}" and "${b.name}" in a row share density and width: change one, or merge them (Page rhythm)`,
        });
      }
    }
    if (sections.length >= 3 && new Set(sections.map((s) => s.density)).size === 1) {
      warnings.push({
        path: `pages.${i}.sections`,
        message: `Every section of "${page.name}" is ${sections[0]!.density}: vary the density down the page`,
      });
    }
    const gaps = new Set(dna.layout.spacing?.section ?? []);
    for (const [k, s] of sections.entries()) {
      if (s.space !== undefined && gaps.size && !gaps.has(s.space)) {
        warnings.push({ path: `pages.${i}.sections.${k}.space`, message: `${s.space}px is not one of layout.spacing.section` });
      }
    }
  }
  return warnings;
}

/** Where the page's navigation sits and how it behaves. Produced in the page by `collectLayoutInPage`. */
export interface NavMeasure {
  /** Navigation found: the detected pattern, or none. */
  kind: "top-bar" | "sidebar" | "icon-rail" | "bottom-tabs" | "menu" | "none";
  links: number;
  sticky: boolean;
}

/** Turns the raw navigation boxes into a pattern. */
export function classifyNav(
  navs: NavBox[],
  viewport: { width: number; height: number },
): NavMeasure {
  const { width: vw, height: vh } = viewport;
  const bottom = navs.find((n) => n.fixed && n.y + n.h >= vh - 2 && n.y > vh / 2 && n.w >= vw * 0.6 && n.links >= 2);
  if (bottom) return { kind: "bottom-tabs", links: bottom.links, sticky: true };
  const side = navs.find((n) => n.x < 40 && n.h >= vh * 0.6 && n.w < vw * 0.35 && n.links >= 2);
  if (side) return { kind: side.w <= 96 ? "icon-rail" : "sidebar", links: side.links, sticky: side.fixed };
  const top = navs.find((n) => n.y < 160 && n.w >= vw * 0.5);
  if (top) {
    if (top.toggle && top.links <= 1) return { kind: "menu", links: top.links, sticky: top.fixed };
    if (top.links >= 2) return { kind: "top-bar", links: top.links, sticky: top.fixed };
    if (top.toggle) return { kind: "menu", links: top.links, sticky: top.fixed };
  }
  if (navs.some((n) => n.toggle)) return { kind: "menu", links: 0, sticky: false };
  return { kind: "none", links: 0, sticky: false };
}

/**
 * Compares the rendered page with the DNA's grid, spacing scale and navigation.
 * Only clear contradictions are reported; small differences stay out of the report.
 */
export function analyzeStructure(dna: DesignDna, layout: LayoutSnapshot, options: { mobileWidth?: number } = {}): Finding[] {
  const findings: Finding[] = [];
  const vw = layout.viewport.width;
  const mobile = vw <= (options.mobileWidth ?? 600);
  const { grid, spacing, navigation } = dna.layout;

  // Navigation pattern.
  const expected = navigation ? (mobile ? navigation.mobile ?? navigation.pattern : navigation.pattern) : undefined;
  const nav = layout.navs ? classifyNav(layout.navs, layout.viewport) : undefined;
  const detectable = ["top-bar", "sidebar", "icon-rail", "bottom-tabs", "menu"];
  const near = (a: string, b: string) => a === b || [a, b].every((k) => k === "sidebar" || k === "icon-rail");
  const matches = !expected || !nav || !detectable.includes(expected) || near(expected, nav.kind);
  if (!matches && nav) {
    findings.push({
      severity: "warning",
      rule: "structure-navigation",
      message: `The DNA's navigation at ${vw}px is ${expected}, but the page shows ${nav.kind === "none" ? "no navigation" : `a ${nav.kind}`}`,
      examples: [],
    });
  }
  if (matches && navigation?.sticky !== undefined && nav && nav.kind !== "none" && nav.kind !== "menu" && nav.sticky !== navigation.sticky) {
    findings.push({
      severity: "warning",
      rule: "structure-navigation",
      message: `The navigation ${nav.sticky ? "stays in view" : "scrolls away"}, but the DNA says sticky: ${navigation.sticky}`,
      examples: [],
    });
  }

  // Page margin: text should not start closer to the edge than the grid's margin.
  if (typeof grid === "object") {
    const margin = mobile ? grid.mobile?.margin ?? grid.margin : grid.margin;
    const content = layout.texts.filter((t) => !/(^|[\s>.#])(nav|header|footer)\b/i.test(t.selector));
    const tight = content.filter((t) => t.x < margin - 2 || t.x + t.w > vw - margin + 2);
    if (margin > 0 && tight.length >= Math.max(2, content.length * 0.1)) {
      findings.push({
        severity: "warning",
        rule: "structure-margin",
        message: `${tight.length} text block(s) at ${vw}px run into the ${margin}px page margin of the DNA grid`,
        examples: tight.slice(0, 3).map((t) => `\`${t.selector}\` "${t.text}" at x=${t.x}, ${t.w}px wide`),
      });
    }
    if (!mobile && grid.maxWidth && vw > grid.maxWidth + 2 * margin) {
      const wide = content.filter((t) => t.w > grid.maxWidth! + 2 && !layout.sections.some((s) => s.w >= vw - 2 && t.w >= s.w - 2));
      if (wide.length) {
        findings.push({
          severity: "warning",
          rule: "structure-margin",
          message: `${wide.length} text block(s) are wider than the grid's ${grid.maxWidth}px max width`,
          examples: wide.slice(0, 3).map((t) => `\`${t.selector}\` ${t.w}px`),
        });
      }
    }
  }

  // Spacing scale: margins, paddings and gaps that use none of the DNA's values.
  if (spacing && layout.spacings?.length) {
    const scale = [...spacing.scale, ...(spacing.section ?? [])];
    // Values are whole px after rounding, so a value is on the scale only when it matches exactly.
    const off = layout.spacings.filter((v) => !onScale(v, scale, 0));
    const share = off.length / layout.spacings.length;
    if (layout.spacings.length >= 10 && share > 0.3) {
      const counts = new Map<number, number>();
      for (const v of off) counts.set(v, (counts.get(v) ?? 0) + 1);
      const common = [...counts].sort((a, b) => b[1] - a[1]).slice(0, 5);
      findings.push({
        severity: "warning",
        rule: "structure-spacing",
        message: `${Math.round(share * 100)}% of margins, paddings and gaps at ${vw}px are off the DNA spacing scale (${spacing.scale.join(", ")})`,
        examples: common.map(([v, n]) => `${v}px used ${n} time(s)`),
      });
    }
  }
  return findings;
}
