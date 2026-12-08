import type { Finding } from "./analyze.js";
import type { Box, LayoutSnapshot, TextBlock } from "./layout.js";

/** Numbers behind the hierarchy and composition checks, shown in the report. */
export interface LayoutMetrics {
  hierarchy: {
    /** The largest text in the first screen. */
    focal?: { tag: string; text: string; fontSize: number };
    h1Size?: number;
    /** Median size of running text (p, li, td, dd...). */
    bodySize?: number;
    /** H1 size divided by body size. */
    scale?: number;
    /** Largest size per heading level, h1 to h6 (0 when the level is not used). */
    headings: number[];
    /** Text of the first filled button in the first screen. */
    primaryAction?: string;
  };
  composition: {
    /** Share of the first screen covered by text, media and buttons (0 to 1). */
    coverage: number;
    /** Where the content's weight sits in the first screen: -1 left/top, 0 centre, 1 right/bottom. */
    balance: { x: number; y: number };
    /** Distinct left edges of left-aligned text in the first screen. */
    alignmentAxes: number;
    /** Number of top-level bands on the page. */
    sections: number;
    /** Longest run of consecutive bands with the same structure and height. */
    repeatedRun: number;
    /** Page height in screens. */
    screens: number;
  };
}

export interface LayoutOptions {
  /** Touch targets smaller than this (px) are flagged at mobile widths. WCAG 2.5.8 AA: 24. */
  minTarget?: number;
  /** Widths at or below this count as mobile. */
  mobileWidth?: number;
}

const BODY_TAGS = new Set(["p", "li", "td", "dd", "blockquote", "figcaption", "label", "span", "div"]);
const firstScreen = (b: Box, height: number, width = Infinity) => b.y < height && b.y + b.h > 0 && b.x + b.w > 0 && b.x < width;
const median = (xs: number[]) => {
  if (!xs.length) return undefined;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
};
const quote = (t: { selector: string; text: string }) => `\`${t.selector}\` "${t.text}"`;
const round = (n: number, d = 2) => Math.round(n * 10 ** d) / 10 ** d;
const inChrome = (selector: string) => /(^|[\s>.#])(nav|header|footer)\b/i.test(selector);

function intersection(a: Box, b: Box): number {
  const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  return w > 0 && h > 0 ? w * h : 0;
}
const contains = (a: Box, b: Box, slack = 2) =>
  b.x >= a.x - slack && b.y >= a.y - slack && b.x + b.w <= a.x + a.w + slack && b.y + b.h <= a.y + a.h + slack;

/** Measures hierarchy and composition and reports clear problems. Judgement calls stay in the metrics. */
export function analyzeLayout(layout: LayoutSnapshot, options: LayoutOptions = {}): { findings: Finding[]; metrics: LayoutMetrics } {
  const { width: vw, height: vh } = layout.viewport;
  const minTarget = options.minTarget ?? 24;
  const mobile = vw <= (options.mobileWidth ?? 600);
  const findings: Finding[] = [];
  const texts = layout.texts;
  const top = texts.filter((t) => firstScreen(t, vh, vw));
  /** True when one text element sits inside the other in the DOM (an <em> in an <h1>, say). */
  const nested = (a: TextBlock, b: TextBlock) => {
    const isAncestor = (anc: TextBlock, d: TextBlock) => {
      for (let p = d.parent; p !== undefined; p = texts[p]?.parent) if (texts[p] === anc) return true;
      return false;
    };
    return isAncestor(a, b) || isAncestor(b, a);
  };

  // ---- Hierarchy ----
  const headings = [1, 2, 3, 4, 5, 6].map((n) => Math.max(0, ...texts.filter((t) => t.tag === `h${n}`).map((t) => t.fontSize)));
  const h1s = texts.filter((t) => t.tag === "h1");
  const h1 = h1s[0];
  const bodySize = median(texts.filter((t) => BODY_TAGS.has(t.tag) && t.text.length >= 30).map((t) => t.fontSize));
  const bySize = [...top].sort((a, b) => b.fontSize - a.fontSize);
  const focal = bySize[0];

  if (!h1s.length) {
    findings.push({ severity: "warning", rule: "hierarchy-h1", message: "The page has no visible H1: screen readers and search engines cannot tell what it is about.", examples: [] });
  } else if (h1s.length > 1) {
    findings.push({ severity: "warning", rule: "hierarchy-h1", message: `${h1s.length} H1 elements: one page, one main heading.`, examples: h1s.slice(0, 3).map(quote) });
  }
  if (h1 && h1.y >= vh) {
    findings.push({ severity: "warning", rule: "hierarchy-h1", message: `The H1 starts ${h1.y}px down, below the first screen (${vh}px).`, examples: [quote(h1)] });
  }
  if (focal && h1 && firstScreen(h1, vh, vw) && focal.tag !== "h1" && focal.fontSize > h1.fontSize * 1.15 && !nested(h1, focal)) {
    findings.push({
      severity: "warning",
      rule: "hierarchy-focal",
      message: `The largest text in the first screen is not the H1 (${focal.fontSize}px against ${h1.fontSize}px). Fine for a deliberate display numeral or word; otherwise the eye lands on the wrong thing.`,
      examples: [quote(focal), quote(h1)],
    });
  }
  // Two big, separate texts of nearly the same size compete for the eye.
  if (focal && bodySize) {
    const rival = bySize.find(
      (t) =>
        t !== focal &&
        t.fontSize >= focal.fontSize * 0.92 &&
        t.fontSize >= bodySize * 1.8 &&
        Math.abs(t.y - focal.y) > focal.fontSize * 2 &&
        !nested(focal, t) &&
        !contains(focal, t) &&
        !contains(t, focal),
    );
    if (rival) {
      findings.push({
        severity: "warning",
        rule: "hierarchy-focal",
        message: `Two separate texts of nearly the same size (${focal.fontSize}px and ${rival.fontSize}px) compete for attention in the first screen. Make one clearly dominant.`,
        examples: [quote(focal), quote(rival)],
      });
    }
  }
  const order: string[] = [];
  for (let n = 1; n < 6; n++) {
    const upper = headings[n - 1]!;
    const lower = headings[n]!;
    if (upper && lower && lower > upper + 0.5) order.push(`h${n + 1} ${lower}px > h${n} ${upper}px`);
  }
  if (order.length) {
    findings.push({ severity: "warning", rule: "hierarchy-scale", message: "Heading levels are not in size order, so the outline and the look disagree.", examples: order });
  }
  const scale = h1 && bodySize ? h1.fontSize / bodySize : undefined;
  if (scale !== undefined && scale < 1.5) {
    findings.push({
      severity: "warning",
      rule: "hierarchy-scale",
      message: `The H1 is only ${round(scale, 1)}× the body size (${h1!.fontSize}px against ${bodySize}px). A flat scale makes every line look equally important; aim for 2× or more.`,
      examples: [quote(h1!)],
    });
  }
  // Skip links and controls parked off to the side are not part of the visible design.
  const filled = layout.controls.filter((c) => c.filled && c.x + c.w > 0 && c.x < vw && !/^skip to\b/i.test(c.text));
  const filledTop = filled.filter((c) => firstScreen(c, vh, vw) && !inChrome(c.selector));
  if (filled.length && !filled.some((c) => firstScreen(c, vh, vw))) {
    findings.push({
      severity: "warning",
      rule: "hierarchy-action",
      message: `No button is visible in the first screen at ${vw}px; the first one starts ${Math.min(...filled.map((c) => c.y))}px down.`,
      examples: filled.slice(0, 2).map(quote),
    });
  }
  const distinctTop = [...new Map(filledTop.map((c) => [c.text.toLowerCase(), c])).values()];
  if (distinctTop.length >= 4) {
    findings.push({
      severity: "warning",
      rule: "hierarchy-action",
      message: `${distinctTop.length} different filled buttons in the first screen: none reads as the main action. Keep one filled, make the others quieter.`,
      examples: distinctTop.slice(0, 4).map(quote),
    });
  }

  // ---- Composition ----
  // Overlapping text: two separate text boxes drawn on top of each other.
  const overlaps: string[] = [];
  // SVG <text> is part of a drawing (dials, before/after sliders): leave it out.
  const sample = texts.filter((t) => !["text", "tspan", "textpath"].includes(t.tag)).slice(0, 600);
  for (let i = 0; i < sample.length && overlaps.length < 5; i++) {
    for (let j = i + 1; j < sample.length && overlaps.length < 5; j++) {
      const a = sample[i]!;
      const b = sample[j]!;
      const area = intersection(a, b);
      if (!area || nested(a, b)) continue;
      if (area / Math.min(a.w * a.h, b.w * b.h) > 0.3) overlaps.push(`${quote(a)} and ${quote(b)}`);
    }
  }
  if (overlaps.length) {
    findings.push({
      severity: "warning",
      rule: "composition-overlap",
      message: "Text is drawn on top of other text. If one layer is decoration, make sure the readable text stays clear of it.",
      examples: overlaps,
    });
  }
  if (layout.clipped.length) {
    findings.push({
      severity: "warning",
      rule: "composition-clipped",
      message: `${layout.clipped.length} text element(s) are cut off by their container without an ellipsis.`,
      examples: layout.clipped.slice(0, 5).map(quote),
    });
  }
  if (layout.offscreen.length) {
    findings.push({
      severity: "warning",
      rule: "composition-offscreen",
      message: `${layout.offscreen.length} element(s) reach past the right edge at ${vw}px and are partly hidden.`,
      examples: layout.offscreen.slice(0, 5).map((o) => `\`${o.selector}\` ends at ${o.right}px`),
    });
  }

  // Coverage and balance of the first screen, on a coarse grid.
  const cols = 32;
  const rows = 24;
  const covered = new Uint8Array(cols * rows);
  let mass = 0;
  let mx = 0;
  let my = 0;
  const leaves: Box[] = [
    ...top.map((t) => ({ ...t, w: Math.min(t.w, Math.max(t.fontSize * 0.5 * t.text.length, t.fontSize)) })),
    ...layout.media.filter((m) => firstScreen(m, vh, vw)),
    ...layout.controls.filter((c) => c.filled && firstScreen(c, vh, vw)),
  ];
  for (const b of leaves) {
    const x0 = Math.max(0, Math.floor((b.x / vw) * cols));
    const x1 = Math.min(cols - 1, Math.floor(((b.x + b.w) / vw) * cols));
    const y0 = Math.max(0, Math.floor((b.y / vh) * rows));
    const y1 = Math.min(rows - 1, Math.floor(((b.y + b.h) / vh) * rows));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) covered[y * cols + x] = 1;
  }
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (!covered[y * cols + x]) continue;
      mass++;
      mx += (x + 0.5) / cols;
      my += (y + 0.5) / rows;
    }
  }
  const coverage = mass / (cols * rows);
  const balance = mass ? { x: round((mx / mass) * 2 - 1), y: round((my / mass) * 2 - 1) } : { x: 0, y: 0 };

  // Left edges of left-aligned text, clustered within 6px.
  const lefts = top
    .filter((t) => t.w < vw * 0.95 && Math.abs(t.x + t.w / 2 - vw / 2) > 8)
    .map((t) => t.x)
    .sort((a, b) => a - b);
  let alignmentAxes = 0;
  let last = -Infinity;
  for (const x of lefts) {
    if (x - last > 6) alignmentAxes++;
    last = x;
  }

  // Repeated bands: the same structure at nearly the same height, again and again.
  let repeatedRun = layout.sections.length ? 1 : 0;
  let run = 1;
  for (let i = 1; i < layout.sections.length; i++) {
    const a = layout.sections[i - 1]!;
    const b = layout.sections[i]!;
    const same = a.shape === b.shape && a.shape !== "" && Math.abs(a.h - b.h) <= Math.max(a.h, b.h) * 0.15;
    run = same ? run + 1 : 1;
    repeatedRun = Math.max(repeatedRun, run);
  }
  if (repeatedRun >= 4) {
    findings.push({
      severity: "warning",
      rule: "composition-rhythm",
      message: `${repeatedRun} bands in a row have the same structure and height. Vary scale, density or layout so the page has a rhythm.`,
      examples: [],
    });
  }

  // ---- Touch targets ----
  if (mobile) {
    // WCAG 2.5.8 spacing exception: an undersized target passes when a minTarget-wide square
    // centred on it does not touch any other target.
    const grow = (t: Box): Box => {
      const w = Math.max(t.w, minTarget);
      const h = Math.max(t.h, minTarget);
      return { x: t.x + t.w / 2 - w / 2, y: t.y + t.h / 2 - h / 2, w, h };
    };
    const small = layout.targets.filter(
      (t) => (t.w < minTarget || t.h < minTarget) && layout.targets.some((o) => o !== t && !contains(t, o, 0) && !contains(o, t, 0) && intersection(grow(t), o) > 0),
    );
    if (small.length) {
      findings.push({
        severity: "warning",
        rule: "tap-target",
        message: `${small.length} tappable element(s) are smaller than ${minTarget}×${minTarget}px at ${vw}px (WCAG 2.5.8; 44px is more comfortable).`,
        examples: small.slice(0, 5).map((t) => `${quote(t)} (${t.w}×${t.h}px)`),
      });
    }
  }

  return {
    findings,
    metrics: {
      hierarchy: {
        focal: focal && { tag: focal.tag, text: focal.text, fontSize: focal.fontSize },
        h1Size: h1?.fontSize,
        bodySize,
        scale: scale === undefined ? undefined : round(scale, 1),
        headings,
        primaryAction: filledTop[0]?.text ?? filled.find((c) => firstScreen(c, vh, vw))?.text,
      },
      composition: {
        coverage: round(coverage),
        balance,
        alignmentAxes,
        sections: layout.sections.length,
        repeatedRun,
        screens: round(layout.pageHeight / vh, 1),
      },
    },
  };
}

export type { TextBlock };
