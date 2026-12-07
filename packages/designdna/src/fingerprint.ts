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
