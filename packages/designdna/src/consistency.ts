import type { PageSnapshot, TextSample } from "./collect.js";
import { parseCssColor, rgbToHex } from "./color.js";
import { firstFamily, type Finding } from "./analyze.js";

/** One page as seen by the consistency check. `name` is how the page is shown in findings. */
export interface NamedSnapshot {
  name: string;
  snapshot: PageSnapshot;
}

const hex = (css: string): string => {
  const rgb = parseCssColor(css);
  return rgb ? rgbToHex(rgb) : css;
};

const textStyle = (s: TextSample): string =>
  `${firstFamily(s.fontFamily)} ${Math.round(s.fontSize)}px/${s.fontWeight}`;

/** The most common value, or undefined for an empty list. */
function dominant(values: string[]): string | undefined {
  const counts = new Map<string, number>();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  let best: string | undefined;
  let bestCount = 0;
  for (const [v, c] of counts) if (c > bestCount) [best, bestCount] = [v, c];
  return best;
}

/**
 * Compares a value across pages. Pages without the value are skipped.
 * Returns a finding when at least two pages disagree.
 */
function compare(
  rule: Finding["rule"],
  label: string,
  pages: NamedSnapshot[],
  pick: (snap: PageSnapshot) => string | undefined,
): Finding | undefined {
  const byValue = new Map<string, string[]>();
  for (const { name, snapshot } of pages) {
    const value = pick(snapshot);
    if (value === undefined) continue;
    byValue.set(value, [...(byValue.get(value) ?? []), name]);
  }
  if (byValue.size < 2) return undefined;
  const examples = [...byValue].sort((a, b) => b[1].length - a[1].length).map(([v, names]) => `${v}: ${names.join(", ")}`);
  return {
    rule,
    severity: "warning",
    message: `${label} differs across pages (${byValue.size} variants)`,
    examples,
  };
}

/**
 * Cross-page checks: the same role (headings, body text, buttons, page background) should
 * look the same on every page. Call it with snapshots taken at the same viewport width.
 */
export function compareSnapshots(pages: NamedSnapshot[]): Finding[] {
  if (pages.length < 2) return [];
  const findings: Array<Finding | undefined> = [];

  for (const tag of ["h1", "h2", "h3"]) {
    findings.push(
      compare(`consistency-${tag}`, `${tag.toUpperCase()} style`, pages, (s) =>
        dominant(s.samples.filter((x) => x.tag === tag).map(textStyle)),
      ),
    );
  }
  findings.push(
    compare("consistency-body", "Body text style", pages, (s) =>
      dominant(s.samples.filter((x) => x.tag === "p").map(textStyle)),
    ),
  );
  findings.push(compare("consistency-background", "Page background", pages, (s) => hex(s.pageBackground)));
  findings.push(
    compare("consistency-button", "Main button style", pages, (s) =>
      dominant(
        s.controls.map((c) => `${hex(c.background)} on ${hex(c.color)}, radius ${c.borderRadius}, ${firstFamily(c.fontFamily)}`),
      ),
    ),
  );

  // Too many corner radii across the whole site usually means components drifted apart.
  const radii = new Map<string, Set<string>>();
  for (const { name, snapshot } of pages) {
    for (const c of snapshot.controls) radii.set(c.borderRadius, (radii.get(c.borderRadius) ?? new Set()).add(name));
  }
  if (radii.size > 3) {
    findings.push({
      rule: "consistency-radius",
      severity: "warning",
      message: `Buttons use ${radii.size} different corner radii across pages`,
      examples: [...radii].map(([r, names]) => `${r}: ${[...names].join(", ")}`),
    });
  }

  return findings.filter((f): f is Finding => f !== undefined);
}
