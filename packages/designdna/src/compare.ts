import { readFile, writeFile } from "node:fs/promises";
import { launchBrowser, type Browserish } from "./inspect.js";

export interface Region {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Changed pixels inside the region. */
  pixels: number;
}

export interface ImageDiff {
  before: { width: number; height: number };
  after: { width: number; height: number };
  /** Pixels that differ, counting pixels present in only one image. */
  changedPixels: number;
  /** changedPixels divided by the pixels of the larger canvas (0 to 1). */
  ratio: number;
  /** Changed areas, largest first (at most 12). */
  regions: Region[];
  /** PNG: the after image faded to grey, changed pixels in red. */
  diffPng?: Uint8Array;
}

export interface CompareOptions {
  /** Colour difference (0 to 1, YIQ) below which pixels count as equal. Default 0.1, as in pixelmatch. */
  threshold?: number;
  /** Write the diff image. Default true. */
  diffImage?: boolean;
  /** Reuse an open browser (it is left open). */
  browser?: Browserish;
}

interface InPageResult {
  before: { width: number; height: number };
  after: { width: number; height: number };
  changedPixels: number;
  total: number;
  regions: Region[];
  diff?: string;
}

/**
 * Runs inside a blank page: decodes both PNGs with the browser, compares them pixel by pixel and
 * groups changed pixels into regions on a 16px grid. Must be self-contained.
 */
async function diffInPage(args: { a: string; b: string; threshold: number; diffImage: boolean }): Promise<InPageResult> {
  const load = (src: string) =>
    new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("cannot decode image"));
      img.src = src;
    });
  const [a, b] = await Promise.all([load(args.a), load(args.b)]);
  const MAX = 16384;
  const w = Math.min(MAX, Math.max(a.naturalWidth, b.naturalWidth));
  const h = Math.min(MAX, Math.max(a.naturalHeight, b.naturalHeight));
  const pixels = (img: HTMLImageElement) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d", { willReadFrequently: true })!;
    ctx.drawImage(img, 0, 0);
    return ctx.getImageData(0, 0, w, h).data;
  };
  const pa = pixels(a);
  const pb = pixels(b);
  const inA = (x: number, y: number) => x < a.naturalWidth && y < a.naturalHeight;
  const inB = (x: number, y: number) => x < b.naturalWidth && y < b.naturalHeight;

  // Perceptual colour distance in YIQ space, blended on white (pixelmatch's metric).
  const maxDelta = 35215 * args.threshold * args.threshold;
  const blend = (c: number, alpha: number) => 255 + (c - 255) * alpha;
  const yiq = (r: number, g: number, bl: number) => [
    r * 0.29889531 + g * 0.58662247 + bl * 0.11448223,
    r * 0.59597799 - g * 0.2741761 - bl * 0.32180189,
    r * 0.21147017 - g * 0.52261711 + bl * 0.31114694,
  ];

  const cell = 16;
  const cols = Math.ceil(w / cell);
  const rows = Math.ceil(h / cell);
  const cellCount = new Uint32Array(cols * rows);
  const out = args.diffImage ? new ImageData(w, h) : undefined;
  let changed = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      let diff: boolean;
      if (inA(x, y) !== inB(x, y)) diff = true;
      else {
        const aa = pa[i + 3]! / 255;
        const ab = pb[i + 3]! / 255;
        const [y1, i1, q1] = yiq(blend(pa[i]!, aa), blend(pa[i + 1]!, aa), blend(pa[i + 2]!, aa));
        const [y2, i2, q2] = yiq(blend(pb[i]!, ab), blend(pb[i + 1]!, ab), blend(pb[i + 2]!, ab));
        const d = 0.5053 * (y1! - y2!) ** 2 + 0.299 * (i1! - i2!) ** 2 + 0.1957 * (q1! - q2!) ** 2;
        diff = d > maxDelta;
      }
      if (diff) {
        changed++;
        cellCount[Math.floor(y / cell) * cols + Math.floor(x / cell)]!++;
      }
      if (out) {
        if (diff) {
          out.data[i] = 230;
          out.data[i + 1] = 30;
          out.data[i + 2] = 30;
          out.data[i + 3] = 255;
        } else {
          const src = inB(x, y) ? pb : pa;
          const grey = 255 - (255 - (src[i]! * 0.3 + src[i + 1]! * 0.59 + src[i + 2]! * 0.11)) * 0.25;
          out.data[i] = out.data[i + 1] = out.data[i + 2] = grey;
          out.data[i + 3] = 255;
        }
      }
    }
  }

  // Connected groups of cells with more than 3 changed pixels (single anti-aliased pixels are noise).
  const seen = new Uint8Array(cols * rows);
  const regions: Region[] = [];
  for (let start = 0; start < cols * rows; start++) {
    if (seen[start] || cellCount[start]! <= 3) continue;
    const stack = [start];
    seen[start] = 1;
    let x0 = Infinity;
    let y0 = Infinity;
    let x1 = -1;
    let y1 = -1;
    let px = 0;
    while (stack.length) {
      const c = stack.pop()!;
      const cx = c % cols;
      const cy = Math.floor(c / cols);
      x0 = Math.min(x0, cx);
      y0 = Math.min(y0, cy);
      x1 = Math.max(x1, cx);
      y1 = Math.max(y1, cy);
      px += cellCount[c]!;
      // 8-neighbours, and one empty cell of slack so nearby changes merge.
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const nx = cx + dx;
          const ny = cy + dy;
          if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
          const n = ny * cols + nx;
          if (!seen[n] && cellCount[n]! > 3) {
            seen[n] = 1;
            stack.push(n);
          }
        }
      }
    }
    regions.push({
      x: x0 * cell,
      y: y0 * cell,
      w: Math.min(w, (x1 + 1) * cell) - x0 * cell,
      h: Math.min(h, (y1 + 1) * cell) - y0 * cell,
      pixels: px,
    });
  }
  regions.sort((r, s) => s.pixels - r.pixels);

  let diff: string | undefined;
  if (out) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d")!;
    ctx.putImageData(out, 0, 0);
    ctx.strokeStyle = "rgb(230, 30, 30)";
    ctx.lineWidth = 3;
    for (const r of regions.slice(0, 12)) ctx.strokeRect(r.x - 4, r.y - 4, r.w + 8, r.h + 8);
    diff = c.toDataURL("image/png");
  }
  return {
    before: { width: a.naturalWidth, height: a.naturalHeight },
    after: { width: b.naturalWidth, height: b.naturalHeight },
    changedPixels: changed,
    total: w * h,
    regions: regions.slice(0, 12),
    diff,
  };
}

const dataUrl = (png: Uint8Array) => `data:image/png;base64,${Buffer.from(png).toString("base64")}`;

/** Compares two PNG screenshots. Uses Chromium (via Playwright) to decode and draw them, so it needs no image library. */
export async function compareImages(before: Uint8Array, after: Uint8Array, options: CompareOptions = {}): Promise<ImageDiff> {
  const browser = options.browser ?? (await launchBrowser());
  try {
    const page = await browser.newPage({ viewport: { width: 400, height: 300 } });
    try {
      const r = await page.evaluate(diffInPage, {
        a: dataUrl(before),
        b: dataUrl(after),
        threshold: options.threshold ?? 0.1,
        diffImage: options.diffImage ?? true,
      });
      return {
        before: r.before,
        after: r.after,
        changedPixels: r.changedPixels,
        ratio: r.total ? r.changedPixels / r.total : 0,
        regions: r.regions,
        diffPng: r.diff ? new Uint8Array(Buffer.from(r.diff.split(",")[1] ?? "", "base64")) : undefined,
      };
    } finally {
      await page.close();
    }
  } finally {
    if (!options.browser) await browser.close();
  }
}

/** Compares two PNG files and writes the diff image to `diffPath` when given. */
export async function compareFiles(
  beforePath: string,
  afterPath: string,
  diffPath?: string,
  options: CompareOptions = {},
): Promise<ImageDiff> {
  const [a, b] = await Promise.all([readFile(beforePath), readFile(afterPath)]);
  const result = await compareImages(a, b, { ...options, diffImage: options.diffImage ?? Boolean(diffPath) });
  if (diffPath && result.diffPng) await writeFile(diffPath, result.diffPng);
  return result;
}

/** One line per diff: share changed, size change and the largest regions. */
export function describeDiff(d: ImageDiff): string {
  const pct = d.ratio * 100;
  const parts = [`${pct < 0.01 && d.changedPixels ? "<0.01" : pct.toFixed(2)}% of pixels changed`];
  if (d.before.width !== d.after.width || d.before.height !== d.after.height) {
    parts.push(`size ${d.before.width}×${d.before.height} → ${d.after.width}×${d.after.height}`);
  }
  if (d.regions.length) {
    parts.push(
      `${d.regions.length} region(s), largest at ${d.regions
        .slice(0, 3)
        .map((r) => `x${r.x} y${r.y} ${r.w}×${r.h}`)
        .join(", ")}`,
    );
  }
  return parts.join("; ");
}
