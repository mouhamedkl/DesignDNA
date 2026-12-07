import { hexToRgb } from "./contrast.js";

export type Rgb = [number, number, number];

/** Parse a CSS rgb()/rgba() string as returned by getComputedStyle. Returns undefined when transparent. */
export function parseCssColor(value: string): Rgb | undefined {
  const m = /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)/.exec(value);
  if (!m) return undefined;
  const alpha = m[4] === undefined ? 1 : m[4].endsWith("%") ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
  if (alpha === 0) return undefined;
  return [Number(m[1]), Number(m[2]), Number(m[3])].map((n) => Math.round(n)) as Rgb;
}

export function rgbToHex([r, g, b]: Rgb): string {
  return `#${[r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("")}`;
}

export function colorDistance(a: Rgb, b: Rgb): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}

/** Closest palette entry to a color, with its RGB distance. */
export function nearestPaletteColor(
  color: Rgb,
  palette: Record<string, { value: string }>,
): { name: string; distance: number } | undefined {
  let best: { name: string; distance: number } | undefined;
  for (const [name, entry] of Object.entries(palette)) {
    const distance = colorDistance(color, hexToRgb(entry.value));
    if (!best || distance < best.distance) best = { name, distance };
  }
  return best;
}
