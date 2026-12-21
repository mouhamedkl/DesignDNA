/**
 * How the first screen is composed, as detected by the browser:
 * - centered: the main heading is centered
 * - split: heading on one side, a panel, image or mockup beside it on the other
 * - poster: the main heading alone takes up a large part of the first screen
 * - object-first: a wide panel (table, map, tool...) dominates the first screen under a small heading
 * - rail: a tall fixed or sticky column at one edge beside the content
 * - text-column: a left- or right-aligned block of text with nothing large beside it
 * - other: none of these
 */
export type Composition =
  | "centered"
  | "split"
  | "poster"
  | "object-first"
  | "rail"
  | "text-column"
  | "other";

/** A compact description of a page's visual style, collected in the browser. */
export interface StyleFingerprint {
  /** Font families weighted by amount of text, most used first. */
  fonts: Array<{ family: string; weight: number }>;
  /** Dominant colors (text and backgrounds), weighted by area, most used first. */
  colors: Array<{ rgb: [number, number, number]; weight: number }>;
  patterns: {
    centeredHero: boolean;
    gradientBackground: boolean;
    cardRow: boolean;
  };
  /**
   * Gradient backgrounds (including gradient text) that cover at least 1% of the first screen,
   * largest first, with their opaque color stops.
   */
  gradients?: Array<{ selector: string; stops: Array<[number, number, number]>; share: number }>;
  layout?: {
    composition: Composition;
    /** Top-level sections found down the page. */
    sections: number;
    /** Four or more sections, and nearly all share one text left edge and the same vertical padding. */
    uniformSections: boolean;
  };
}

/** Runs inside the page via Playwright; must be self-contained. */
export function fingerprintInPage(): StyleFingerprint {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const fonts = new Map<string, number>();
  const colors = new Map<string, number>();
  const addColor = (css: string, weight: number) => {
    const m = /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?/.exec(css);
    if (!m) return;
    const a = m[4] === undefined ? 1 : m[4].endsWith("%") ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
    if (a < 0.5) return;
    const key = [m[1], m[2], m[3]].map((n) => Math.round(Number(n))).join(",");
    colors.set(key, (colors.get(key) ?? 0) + weight);
  };

  let hero: { size: number; el: HTMLElement } | undefined;
  let gradientBackground = false;
  const gradients: NonNullable<StyleFingerprint["gradients"]> = [];
  const all = Array.from(document.body.querySelectorAll<HTMLElement>("*"));
  const rootBg = getComputedStyle(document.body).backgroundColor;
  addColor(/rgba?\(0,\s*0,\s*0,\s*0\)/.test(rootBg) ? "rgb(255,255,255)" : rootBg, vw * vh * 0.5);

  for (const el of all) {
    const style = getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden") continue;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    const area = Math.min(rect.width, vw) * Math.min(rect.height, vh);

    addColor(style.backgroundColor, area);
    if (style.backgroundImage.includes("gradient")) {
      if (area > vw * vh * 0.1) gradientBackground = true;
      const stops = style.backgroundImage.match(/rgba?\([^)]*\)/g) ?? [];
      for (const stop of stops) addColor(stop, area / stops.length);
      if (area >= vw * vh * 0.01) {
        const rgbs: Array<[number, number, number]> = [];
        for (const stop of stops) {
          const m = /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?/.exec(stop);
          if (!m) continue;
          const a = m[4] === undefined ? 1 : m[4].endsWith("%") ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
          if (a >= 0.5) rgbs.push([Math.round(Number(m[1])), Math.round(Number(m[2])), Math.round(Number(m[3]))]);
        }
        const cls = Array.from(el.classList).slice(0, 2);
        const selector = el.id ? `#${el.id}` : `${el.tagName.toLowerCase()}${cls.length ? `.${cls.join(".")}` : ""}`;
        gradients.push({ selector, stops: rgbs, share: Math.round((area / (vw * vh)) * 100) / 100 });
      }
    }

    const text = Array.from(el.childNodes)
      .filter((n) => n.nodeType === Node.TEXT_NODE)
      .map((n) => n.textContent ?? "")
      .join("")
      .trim();
    if (!text) continue;
    const family = (style.fontFamily.split(",")[0] ?? "").trim().replace(/^["']|["']$/g, "");
    fonts.set(family, (fonts.get(family) ?? 0) + text.length);
    const size = parseFloat(style.fontSize);
    addColor(style.color, text.length * size * size * 0.5);
    if (rect.top < vh && (!hero || size > hero.size)) hero = { size, el };
  }

  // The page's own main heading beats a large number or label inside a panel.
  const h1 = Array.from(document.querySelectorAll<HTMLElement>("h1")).find((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.top < vh && (el.textContent ?? "").trim() !== "";
  });
  if (h1) hero = { size: parseFloat(getComputedStyle(h1).fontSize), el: h1 };

  let centeredHero = false;
  if (hero) {
    const r = hero.el.getBoundingClientRect();
    const align = getComputedStyle(hero.el).textAlign;
    const mid = r.left + r.width / 2;
    centeredHero = align === "center" || (r.width < vw * 0.8 && Math.abs(mid - vw / 2) < vw * 0.05);
  }

  let cardRow = false;
  for (const parent of all) {
    const kids = Array.from(parent.children).filter((c): c is HTMLElement => {
      const r = c.getBoundingClientRect();
      return r.width > 80 && r.height > 80;
    });
    if (kids.length < 3) continue;
    const rects = kids.map((k) => k.getBoundingClientRect());
    const first = rects[0]!;
    const sameRow = rects.filter((r) => Math.abs(r.top - first.top) < 4 && Math.abs(r.width - first.width) < 4);
    if (sameRow.length < 3) continue;
    const boxed = kids.slice(0, sameRow.length).filter((k) => {
      const s = getComputedStyle(k);
      return parseFloat(s.borderRadius) > 0 || s.boxShadow !== "none" || parseFloat(s.borderTopWidth) > 0 ||
        !/rgba?\(0,\s*0,\s*0,\s*0\)/.test(s.backgroundColor);
    });
    if (boxed.length >= 3) {
      cardRow = true;
      break;
    }
  }

  // ---- Layout: first-screen composition ----
  const transparent = (c: string) => /rgba?\(0,\s*0,\s*0,\s*0\)|transparent/.test(c);
  const bodyBg = getComputedStyle(document.body).backgroundColor;
  let composition: Composition = "other";
  const heroRect = hero?.el.getBoundingClientRect();
  const rail = all.some((el) => {
    const st = getComputedStyle(el);
    if (st.position !== "fixed" && st.position !== "sticky") return false;
    const r = el.getBoundingClientRect();
    return r.height >= vh * 0.7 && r.width >= vw * 0.08 && r.width <= vw * 0.35 && (r.left < vw * 0.05 || r.right > vw * 0.95);
  });
  // The largest visible block on the first screen that is not the heading or one of its ancestors.
  let panel: DOMRect | undefined;
  let panelArea = 0;
  for (const el of all) {
    if (hero && (el === hero.el || el.contains(hero.el) || hero.el.contains(el))) continue;
    const r = el.getBoundingClientRect();
    if (r.top >= vh * 0.75 || r.bottom <= 0) continue;
    const w = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0));
    const h = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
    const area = w * h;
    if (area < vw * vh * 0.08 || area > vw * vh * 0.85 || area <= panelArea) continue;
    const st = getComputedStyle(el);
    const tag = el.tagName.toLowerCase();
    const visual =
      ["img", "svg", "canvas", "video", "picture", "table", "iframe", "figure", "form"].includes(tag) ||
      (!transparent(st.backgroundColor) && st.backgroundColor !== bodyBg) ||
      st.backgroundImage !== "none" ||
      parseFloat(st.borderTopWidth) > 0 ||
      st.boxShadow !== "none";
    if (!visual) continue;
    panel = r;
    panelArea = area;
  }
  if (rail) composition = "rail";
  else if (heroRect && hero) {
    const heroArea = Math.min(heroRect.width, vw) * Math.max(0, Math.min(heroRect.bottom, vh) - Math.max(heroRect.top, 0));
    const heroMid = heroRect.left + heroRect.width / 2;
    const beside =
      panel &&
      panel.width < vw * 0.7 &&
      panel.top < heroRect.bottom &&
      panel.bottom > heroRect.top &&
      (panel.left >= heroRect.right - 20 || panel.right <= heroRect.left + 20);
    if (panel && panel.width >= vw * 0.6 && panelArea >= vw * vh * 0.25 && hero.size < 56) composition = "object-first";
    else if (beside) composition = "split";
    else if (heroArea >= vw * vh * 0.3 || hero.size >= vh * 0.14) composition = "poster";
    else if (centeredHero) composition = "centered";
    else if (Math.abs(heroMid - vw / 2) >= vw * 0.05 || heroRect.width >= vw * 0.5) composition = "text-column";
  }

  // ---- Layout: section rhythm down the page ----
  let container: HTMLElement = document.body;
  for (let i = 0; i < 4; i++) {
    const tall = Array.from(container.children).filter(
      (c): c is HTMLElement => c instanceof HTMLElement && c.getBoundingClientRect().height > 150,
    );
    if (tall.length === 1) container = tall[0]!;
    else break;
  }
  const sections = Array.from(container.children).filter(
    (c): c is HTMLElement => c instanceof HTMLElement && c.getBoundingClientRect().height > 150,
  );
  const textLeft = (sec: HTMLElement) => {
    let left = Infinity;
    for (const el of Array.from(sec.querySelectorAll<HTMLElement>("h1,h2,h3,h4,p,li,td,dt,dd,blockquote,figcaption"))) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && (el.textContent ?? "").trim()) left = Math.min(left, r.left);
    }
    return left;
  };
  const mostShared = (values: number[], tolerance: number) =>
    Math.max(0, ...values.map((v) => values.filter((w) => Math.abs(w - v) <= tolerance).length));
  let uniformSections = false;
  if (sections.length >= 4) {
    const lefts = sections.map(textLeft).filter((l) => Number.isFinite(l));
    const pads = sections.map((sec) => {
      const st = getComputedStyle(sec);
      return parseFloat(st.paddingTop) + parseFloat(st.paddingBottom);
    });
    const need = Math.ceil(sections.length * 0.8);
    uniformSections = lefts.length >= 4 && mostShared(lefts, 8) >= need && mostShared(pads, 16) >= need;
  }

  const top = <K>(m: Map<K, number>, n: number) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
  const fontTotal = [...fonts.values()].reduce((a, b) => a + b, 0) || 1;
  const colorTotal = [...colors.values()].reduce((a, b) => a + b, 0) || 1;
  return {
    fonts: top(fonts, 3).map(([family, w]) => ({ family, weight: w / fontTotal })),
    colors: top(colors, 6).map(([key, w]) => ({
      rgb: key.split(",").map(Number) as [number, number, number],
      weight: w / colorTotal,
    })),
    patterns: { centeredHero, gradientBackground, cardRow },
    gradients: gradients.sort((a, b) => b.share - a.share).slice(0, 10),
    layout: { composition, sections: sections.length, uniformSections },
  };
}

/** Runs inside the page: shrink a PNG data URL to a small grayscale thumbnail. */
export async function thumbnailInPage(args: { dataUrl: string; w: number; h: number }): Promise<number[]> {
  const img = new Image();
  img.src = args.dataUrl;
  await img.decode();
  const canvas = document.createElement("canvas");
  canvas.width = args.w;
  canvas.height = args.h;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0, args.w, args.h);
  const data = ctx.getImageData(0, 0, args.w, args.h).data;
  const out: number[] = [];
  for (let i = 0; i < data.length; i += 4) {
    out.push(Math.round(0.299 * data[i]! + 0.587 * data[i + 1]! + 0.114 * data[i + 2]!));
  }
  return out;
}
