import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { DesignDna } from "./schema.js";
import { fingerprintInPage, type Composition, type StyleFingerprint } from "./fingerprint.js";
import { launchBrowser, type Browserish } from "./inspect.js";
import { hexToRgb } from "./contrast.js";
import { colorDistance, rgbToHex, type Rgb } from "./color.js";
import { hueName, typeCatalog, typeCategories } from "./seed.js";

/**
 * Reference intelligence: measure real sites in the product's category, find the conventions
 * they share (the look to move away from), and check that a Design DNA does not copy any one
 * of them. The agent finds the URLs (web search); this module only measures and compares.
 */

/** What the page itself reports, measured in the browser at desktop width. */
export interface PageMeasures {
  title: string;
  /** Families with their generic fallback, most used first. */
  display?: { family: string; generic: "serif" | "sans" | "mono" };
  body?: { family: string; generic: "serif" | "sans" | "mono" };
  h1Size?: number;
  bodySize?: number;
  /** Words in the main heading. */
  h1Words?: number;
  /** Text-like elements in uppercase, as a share of text elements. */
  uppercaseShare: number;
  ground: Rgb;
  /** Most used saturated color that is not the ground (buttons, links, highlights). */
  accent?: Rgb;
  nav: {
    kind: "top bar" | "side" | "none";
    links: number;
    sticky: boolean;
  };
  hero: {
    /** Button-like controls visible in the first screen. */
    actions: number;
    /** Share of the first screen covered by images, video, canvas or large SVG. */
    media: number;
    words: number;
  };
  /** Median border radius of buttons and boxed blocks, in px. */
  radius?: number;
  /** Median paragraph width in characters. */
  measure?: number;
  /** Page height in first screens. */
  screens: number;
  /** Share of the page area covered by images and video. */
  imagery: number;
}

export interface ReferenceProfile {
  url: string;
  error?: string;
  measures?: PageMeasures;
  fingerprint?: StyleFingerprint;
  /** Discrete traits used to find conventions, e.g. "ground: light neutral". */
  traits: string[];
  screenshots: string[];
}

export interface Convention {
  trait: string;
  count: number;
  urls: string[];
}

export interface DnaMatch {
  url: string;
  shared: string[];
  tooClose: boolean;
}

export interface RefsResult {
  profiles: ReferenceProfile[];
  conventions: Convention[];
  dna?: { followed: Convention[]; matches: DnaMatch[] };
  report?: string;
}

/** Runs inside the page via Playwright; must be self-contained. */
export function measureInPage(): PageMeasures {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const visible = (el: Element) => {
    const st = getComputedStyle(el);
    if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const generic = (stack: string): "serif" | "sans" | "mono" => {
    const s = stack.toLowerCase();
    if (/mono|courier|consol|menlo/.test(s)) return "mono";
    if (/sans/.test(s)) return "sans";
    if (/serif|georgia|times|garamond|caslon|baskerville/.test(s)) return "serif";
    return "sans";
  };
  const first = (stack: string) => (stack.split(",")[0] ?? "").trim().replace(/^["']|["']$/g, "");
  const median = (xs: number[]) => {
    if (!xs.length) return undefined;
    const s = [...xs].sort((a, b) => a - b);
    return s[Math.floor(s.length / 2)];
  };
  const rgb = (css: string): [number, number, number] | undefined => {
    const m = /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?/.exec(css);
    if (!m) return undefined;
    const a = m[4] === undefined ? 1 : m[4].endsWith("%") ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
    if (a < 0.5) return undefined;
    return [Math.round(Number(m[1])), Math.round(Number(m[2])), Math.round(Number(m[3]))];
  };
  const saturation = ([r, g, b]: [number, number, number]) => {
    const max = Math.max(r, g, b) / 255;
    const min = Math.min(r, g, b) / 255;
    const l = (max + min) / 2;
    if (max === min) return 0;
    return l > 0.5 ? (max - min) / (2 - max - min) : (max - min) / (max + min);
  };

  const all = Array.from(document.body.querySelectorAll<HTMLElement>("*")).filter(visible);

  // Type: body = family and size carrying the most text; display = the main heading's.
  const bodyFam = new Map<string, number>();
  const bodySizes = new Map<number, number>();
  let textEls = 0;
  let upper = 0;
  for (const el of all) {
    const text = Array.from(el.childNodes)
      .filter((n) => n.nodeType === Node.TEXT_NODE)
      .map((n) => n.textContent ?? "")
      .join("")
      .trim();
    if (text.length < 2) continue;
    const st = getComputedStyle(el);
    textEls++;
    if (st.textTransform === "uppercase" || (text.length > 3 && text === text.toUpperCase() && /[A-Z]/.test(text))) upper++;
    bodyFam.set(st.fontFamily, (bodyFam.get(st.fontFamily) ?? 0) + text.length);
    const size = Math.round(parseFloat(st.fontSize));
    bodySizes.set(size, (bodySizes.get(size) ?? 0) + text.length);
  }
  const topKey = <K>(m: Map<K, number>) => [...m.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
  const bodyStack = topKey(bodyFam);
  const h1 =
    Array.from(document.querySelectorAll<HTMLElement>("h1")).find((el) => visible(el) && (el.textContent ?? "").trim()) ??
    all
      .filter((el) => el.getBoundingClientRect().top < vh && (el.textContent ?? "").trim() && el.children.length === 0)
      .sort((a, b) => parseFloat(getComputedStyle(b).fontSize) - parseFloat(getComputedStyle(a).fontSize))[0];
  const h1Style = h1 ? getComputedStyle(h1) : undefined;

  // Color: ground = the body (or html) background; accent = the most used saturated non-ground color.
  const bodyBg = rgb(getComputedStyle(document.body).backgroundColor) ?? rgb(getComputedStyle(document.documentElement).backgroundColor) ?? [255, 255, 255];
  let ground = bodyBg;
  // A full-width wrapper often paints the real ground.
  for (const el of all.slice(0, 40)) {
    const r = el.getBoundingClientRect();
    const c = rgb(getComputedStyle(el).backgroundColor);
    if (c && r.width >= vw * 0.95 && r.height >= vh) {
      ground = c;
      break;
    }
  }
  const accents = new Map<string, number>();
  const addAccent = (c: [number, number, number] | undefined, w: number) => {
    if (!c || saturation(c) < 0.35) return;
    const l = (Math.max(...c) + Math.min(...c)) / 510;
    if (l < 0.12 || l > 0.92) return;
    if (Math.hypot(c[0] - ground[0], c[1] - ground[1], c[2] - ground[2]) < 40) return;
    const key = c.join(",");
    accents.set(key, (accents.get(key) ?? 0) + w);
  };

  // Controls, media, radius.
  const isButton = (el: HTMLElement) => {
    const tag = el.tagName.toLowerCase();
    if (tag !== "a" && tag !== "button" && el.getAttribute("role") !== "button") return false;
    const st = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (r.height < 28 || r.width < 60) return false;
    return !!rgb(st.backgroundColor) || parseFloat(st.borderTopWidth) > 0;
  };
  let actions = 0;
  let mediaArea = 0;
  let imageryArea = 0;
  const radii: number[] = [];
  for (const el of all) {
    const st = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const tag = el.tagName.toLowerCase();
    if (isButton(el)) {
      radii.push(parseFloat(st.borderTopLeftRadius) || 0);
      addAccent(rgb(st.backgroundColor), r.width * r.height * 4);
      if (r.top < vh && r.bottom > 0) actions++;
    } else if (r.width > 160 && r.height > 120 && (rgb(st.backgroundColor) || parseFloat(st.borderTopWidth) > 0 || st.boxShadow !== "none")) {
      radii.push(parseFloat(st.borderTopLeftRadius) || 0);
    }
    if (tag === "a") addAccent(rgb(st.color), (el.textContent ?? "").length * 20);
    addAccent(rgb(st.backgroundColor), Math.min(r.width, vw) * Math.min(r.height, vh) * 0.2);
    const isMedia = ["img", "video", "canvas", "picture", "iframe"].includes(tag) || (tag === "svg" && r.width * r.height > vw * vh * 0.02) ||
      (st.backgroundImage.includes("url(") && r.width * r.height > vw * vh * 0.05);
    if (isMedia && !(tag === "img" && el.closest("picture"))) {
      const area = r.width * r.height;
      imageryArea += area;
      const w = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0));
      const h = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
      mediaArea += w * h;
    }
  }

  // Navigation: a nav/header near the top, or a tall column at the left edge.
  const navs = Array.from(document.querySelectorAll<HTMLElement>("nav, header, [role=navigation]")).filter(visible);
  let nav: PageMeasures["nav"] = { kind: "none", links: 0, sticky: false };
  for (const n of navs) {
    const r = n.getBoundingClientRect();
    const st = getComputedStyle(n);
    const links = Array.from(n.querySelectorAll("a, button")).filter(visible).length;
    if (r.height >= vh * 0.6 && r.width <= vw * 0.3 && r.left < vw * 0.05 && links >= 3) {
      nav = { kind: "side", links, sticky: st.position === "fixed" || st.position === "sticky" };
      break;
    }
    if (r.top < 160 && r.width >= vw * 0.5 && links >= 1 && nav.kind === "none") {
      let sticky = false;
      for (let e: HTMLElement | null = n; e && e !== document.body; e = e.parentElement) {
        const p = getComputedStyle(e).position;
        if (p === "fixed" || p === "sticky") sticky = true;
      }
      nav = { kind: "top bar", links, sticky };
    }
  }

  // First-screen words, paragraph measure.
  let heroWords = 0;
  const measures: number[] = [];
  for (const el of Array.from(document.querySelectorAll<HTMLElement>("h1,h2,h3,p,li,a,span,button,td,dd")).filter(visible)) {
    const r = el.getBoundingClientRect();
    const own = Array.from(el.childNodes).filter((n) => n.nodeType === Node.TEXT_NODE).map((n) => n.textContent ?? "").join(" ").trim();
    if (own && r.top < vh && r.bottom > 0) heroWords += own.split(/\s+/).length;
    if (el.tagName === "P" && (el.textContent ?? "").length > 120) {
      measures.push(Math.round(r.width / (parseFloat(getComputedStyle(el).fontSize) * 0.5)));
    }
  }

  const accentKey = topKey(accents);
  const pageHeight = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
  return {
    title: document.title.trim().slice(0, 100),
    display: h1Style ? { family: first(h1Style.fontFamily), generic: generic(h1Style.fontFamily) } : undefined,
    body: bodyStack ? { family: first(bodyStack), generic: generic(bodyStack) } : undefined,
    h1Size: h1Style ? Math.round(parseFloat(h1Style.fontSize)) : undefined,
    bodySize: topKey(bodySizes),
    h1Words: h1 ? (h1.textContent ?? "").trim().split(/\s+/).length : undefined,
    uppercaseShare: textEls ? Math.round((upper / textEls) * 100) / 100 : 0,
    ground,
    accent: accentKey ? (accentKey.split(",").map(Number) as [number, number, number]) : undefined,
    nav,
    hero: { actions, media: Math.round((mediaArea / (vw * vh)) * 100) / 100, words: heroWords },
    radius: median(radii),
    measure: median(measures),
    screens: Math.round((pageHeight / vh) * 10) / 10,
    imagery: Math.round((imageryArea / (vw * pageHeight)) * 100) / 100,
  };
}

// ---------------------------------------------------------------------------------------------
// Traits

function hsl([r, g, b]: Rgb): { h: number; s: number; l: number } {
  const [R, G, B] = [r / 255, g / 255, b / 255];
  const max = Math.max(R, G, B);
  const min = Math.min(R, G, B);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = max === R ? (G - B) / d + (G < B ? 6 : 0) : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
  h *= 60;
  return { h, s, l };
}

/** "light neutral", "dark blue", "color field orange"... */
export function groundTone(c: Rgb): string {
  const { h, s, l } = hsl(c);
  const tinted = s > 0.12 && l < 0.97;
  if (l >= 0.8) return tinted ? `light ${hueName(Math.round(h))}` : "light neutral";
  if (l <= 0.22) return s > 0.25 ? `dark ${hueName(Math.round(h))}` : "dark neutral";
  return s > 0.3 ? `color field ${hueName(Math.round(h))}` : "mid neutral";
}

export function accentHue(c: Rgb | undefined): string {
  if (!c) return "none";
  return hueName(Math.round(hsl(c).h));
}

const compositionTrait: Record<Composition, string> = {
  centered: "centered hero",
  split: "split hero (text beside a panel or image)",
  poster: "poster hero (one huge statement)",
  "object-first": "object first (a working panel fills the first screen)",
  rail: "rail (a fixed column beside the content)",
  "text-column": "off-center text column",
  other: "other composition",
};

function radiusClass(px: number | undefined): string | undefined {
  if (px === undefined) return undefined;
  if (px <= 2) return "sharp corners";
  if (px <= 10) return "soft corners";
  if (px < 999 && px <= 20) return "round corners";
  return "pill corners";
}

/** Turns measurements into discrete, comparable traits. */
export function traitsOf(m: PageMeasures, f?: StyleFingerprint): string[] {
  const t: string[] = [];
  t.push(`ground: ${groundTone(m.ground)}`);
  t.push(`accent: ${accentHue(m.accent)}`);
  if (m.display) t.push(`display type: ${m.display.generic}`);
  if (m.body) t.push(`body type: ${m.body.generic}`);
  if (m.display && m.body) t.push(m.display.family.toLowerCase() === m.body.family.toLowerCase() ? "one type family" : "two type families");
  if (m.h1Size && m.bodySize) {
    const ratio = m.h1Size / m.bodySize;
    t.push(`heading scale: ${ratio >= 5 ? "huge (5x+ body)" : ratio >= 3 ? "large (3-5x body)" : "modest (under 3x body)"}`);
  }
  if (m.uppercaseShare >= 0.2) t.push("lots of uppercase");
  if (f?.layout) t.push(`composition: ${compositionTrait[f.layout.composition]}`);
  if (f?.patterns.centeredHero && f.layout?.composition !== "centered") t.push("centered heading");
  if (f?.patterns.cardRow) t.push("row of equal cards");
  if (f?.patterns.gradientBackground) t.push("gradient background");
  if (f?.layout?.uniformSections) t.push("uniform sections (same width and padding)");
  t.push(`nav: ${m.nav.kind}${m.nav.kind === "none" ? "" : m.nav.links > 7 ? ", many links" : ", few links"}${m.nav.sticky ? ", sticky" : ""}`);
  t.push(`first-screen actions: ${m.hero.actions === 0 ? "none" : m.hero.actions <= 2 ? "1-2" : "3+"}`);
  t.push(`first-screen media: ${m.hero.media >= 0.35 ? "image-led" : m.hero.media >= 0.08 ? "some" : "type only"}`);
  const words = m.hero.words;
  t.push(`first-screen density: ${words < 60 ? "sparse" : words < 180 ? "moderate" : "dense"}`);
  const r = radiusClass(m.radius);
  if (r) t.push(r);
  t.push(`page length: ${m.screens < 3 ? "short" : m.screens < 8 ? "medium" : "long"}`);
  return t;
}

/** Traits shared by most references: what the category looks like by default. */
export function findConventions(profiles: ReferenceProfile[], minShare = 0.6): Convention[] {
  const ok = profiles.filter((p) => !p.error);
  if (ok.length < 2) return [];
  const counts = new Map<string, string[]>();
  for (const p of ok) for (const t of new Set(p.traits)) counts.set(t, [...(counts.get(t) ?? []), p.url]);
  const need = Math.max(2, Math.ceil(ok.length * minShare));
  return [...counts.entries()]
    .filter(([, urls]) => urls.length >= need)
    .map(([trait, urls]) => ({ trait, count: urls.length, urls }))
    .sort((a, b) => b.count - a.count || a.trait.localeCompare(b.trait));
}

// ---------------------------------------------------------------------------------------------
// Design DNA vs references

const dnaCompositionTrait: Record<string, Composition> = {
  "object first": "object-first",
  poster: "poster",
  rail: "rail",
  "long column": "text-column",
  index: "text-column",
};

function fontGeneric(font: { family: string; fallback?: string }): "serif" | "sans" | "mono" | undefined {
  const fb = (font.fallback ?? "").toLowerCase();
  if (/monospace/.test(fb)) return "mono";
  if (/sans-serif|system-ui|sans\b/.test(fb)) return "sans";
  if (/\bserif\b/.test(fb)) return "serif";
  return categoryGeneric(font.family);
}

function categoryGeneric(family: string): "serif" | "sans" | "mono" | undefined {
  const cat = typeCategories.find((c) => typeCatalog[c].some((f) => f.toLowerCase() === family.toLowerCase()));
  if (!cat) {
    if (/mono|code/i.test(family)) return "mono";
    if (/serif|garamond|caslon|baskerville|georgia/i.test(family) && !/sans/i.test(family)) return "serif";
    return undefined;
  }
  if (cat === "Serif") return "serif";
  if (cat === "Slab serif or monospace") return /mono|code/i.test(family) ? "mono" : "serif";
  return "sans";
}

/** The traits a Design DNA commits to, in the same vocabulary as traitsOf. */
export function dnaTraits(dna: DesignDna): string[] {
  const t: string[] = [];
  const role = (r: string) => {
    const ref = dna.color.roles[r];
    return ref ? dna.color.palette[ref]?.value : undefined;
  };
  const bg = role("background");
  if (bg) t.push(`ground: ${groundTone(hexToRgb(bg))}`);
  const accent = role("accent");
  if (accent) t.push(`accent: ${accentHue(hexToRgb(accent))}`);
  const d = fontGeneric(dna.typography.display);
  const b = fontGeneric(dna.typography.body);
  if (d) t.push(`display type: ${d}`);
  if (b) t.push(`body type: ${b}`);
  t.push(dna.typography.display.family.toLowerCase() === dna.typography.body.family.toLowerCase() ? "one type family" : "two type families");
  const comp = dna.layout.composition ? dnaCompositionTrait[dna.layout.composition.toLowerCase()] : undefined;
  if (comp) t.push(`composition: ${compositionTrait[comp]}`);
  const radius = dna.layout.radius ? parseFloat(dna.layout.radius) : undefined;
  const r = radiusClass(Number.isFinite(radius) ? radius : undefined);
  if (r) t.push(r);
  return t;
}

/** Concrete overlaps between the DNA and one reference: same faces, near-identical colors, same composition. */
export function compareDnaWithReference(dna: DesignDna, p: ReferenceProfile): DnaMatch {
  const shared: string[] = [];
  const m = p.measures;
  if (m) {
    const fam = (s?: string) => (s ?? "").toLowerCase();
    if (m.display && fam(m.display.family) === fam(dna.typography.display.family)) shared.push(`display face ${dna.typography.display.family}`);
    if (m.body && fam(m.body.family) === fam(dna.typography.body.family) && fam(dna.typography.body.family) !== fam(dna.typography.display.family)) {
      shared.push(`body face ${dna.typography.body.family}`);
    }
    const role = (r: string) => {
      const ref = dna.color.roles[r];
      return ref ? dna.color.palette[ref]?.value : undefined;
    };
    const bg = role("background");
    if (bg && colorDistance(hexToRgb(bg), m.ground) < 30) shared.push(`background ${bg} (theirs ${rgbToHex(m.ground)})`);
    const accent = role("accent");
    if (accent && m.accent && colorDistance(hexToRgb(accent), m.accent) < 45) shared.push(`accent ${accent} (theirs ${rgbToHex(m.accent)})`);
  }
  const comp = dna.layout.composition ? dnaCompositionTrait[dna.layout.composition.toLowerCase()] : undefined;
  if (comp && p.fingerprint?.layout?.composition === comp) shared.push(`composition ${dna.layout.composition}`);
  return { url: p.url, shared, tooClose: shared.length >= 3 };
}

// ---------------------------------------------------------------------------------------------
// Running

export interface RefsOptions {
  urls: string[];
  outDir?: string;
  dna?: DesignDna;
  browser?: Browserish;
  /** Milliseconds to wait for each page (default 30000). */
  timeout?: number;
}

type Pageish = Awaited<ReturnType<Browserish["newPage"]>> & {
  goto(url: string, opts: { waitUntil: "load" | "networkidle"; timeout?: number }): Promise<unknown>;
  waitForTimeout?(ms: number): Promise<void>;
};

export async function profileReferences(options: RefsOptions): Promise<RefsResult> {
  const outDir = options.outDir ?? "designdna-refs";
  await mkdir(outDir, { recursive: true });
  const browser = options.browser ?? (await launchBrowser());
  const profiles: ReferenceProfile[] = [];
  try {
    for (const [i, url] of options.urls.entries()) {
      const profile: ReferenceProfile = { url, traits: [], screenshots: [] };
      try {
        for (const width of [1280, 375]) {
          const page = (await browser.newPage({ viewport: { width, height: width === 1280 ? 800 : 812 } })) as Pageish;
          try {
            await page.goto(url, { waitUntil: "load", timeout: options.timeout ?? 30_000 });
            await page.waitForTimeout?.(1500);
            if (width === 1280) {
              profile.measures = await page.evaluate(measureInPage, undefined);
              profile.fingerprint = await page.evaluate(fingerprintInPage, undefined);
            }
            const shot = `ref-${i + 1}-${width}.png`;
            await page.screenshot({ path: join(outDir, shot), fullPage: false, animations: "disabled" });
            profile.screenshots.push(shot);
          } finally {
            await page.close();
          }
        }
        profile.traits = traitsOf(profile.measures!, profile.fingerprint);
      } catch (e) {
        profile.error = (e as Error).message.split("\n")[0];
      }
      profiles.push(profile);
    }
  } finally {
    if (!options.browser) await browser.close();
  }
  const result = summarizeReferences(profiles, options.dna);
  result.report = join(outDir, "refs.md");
  await writeFile(result.report, renderRefsReport(result));
  await writeFile(join(outDir, "refs.json"), `${JSON.stringify(result, null, 2)}\n`);
  return result;
}

export function summarizeReferences(profiles: ReferenceProfile[], dna?: DesignDna): RefsResult {
  const conventions = findConventions(profiles);
  if (!dna) return { profiles, conventions };
  const mine = new Set(dnaTraits(dna));
  return {
    profiles,
    conventions,
    dna: {
      followed: conventions.filter((c) => mine.has(c.trait)),
      matches: profiles.filter((p) => !p.error).map((p) => compareDnaWithReference(dna, p)),
    },
  };
}

const host = (url: string) => {
  try {
    const u = new URL(url);
    if (u.protocol === "data:") return "inline page";
    return u.hostname.replace(/^www\./, "") || u.pathname.split("/").pop() || url;
  } catch {
    return url;
  }
};

const pathOf = (url: string) => {
  try {
    const u = new URL(url);
    if (u.protocol === "data:") return "";
    if (u.protocol === "file:") return u.pathname;
    return `${u.pathname}${u.search}`;
  } catch {
    return "";
  }
};

/**
 * Readable names for references: the domain, and when several references share it, the path
 * (localhost/about.html), and when that is still ambiguous, the page title as well.
 */
export function referenceNames(profiles: Array<Pick<ReferenceProfile, "url" | "measures">>): Map<string, string> {
  const count = (names: string[], name: string) => names.filter((n) => n === name).length;
  const hosts = profiles.map((p) => host(p.url));
  const withPath = profiles.map((p, i) => {
    if (count(hosts, hosts[i]!) < 2) return hosts[i]!;
    const path = pathOf(p.url);
    if (!path) return hosts[i]!;
    const u = new URL(p.url);
    return u.protocol === "file:" ? path : `${hosts[i]}${path}`;
  });
  const names = new Map<string, string>();
  for (const [i, p] of profiles.entries()) {
    let name = withPath[i]!;
    const title = p.measures?.title;
    if (count(withPath, name) > 1 && title) name = `${name} "${title}"`;
    names.set(p.url, name);
  }
  return names;
}

export function renderRefsReport(r: RefsResult): string {
  const ok = r.profiles.filter((p) => !p.error);
  const names = referenceNames(r.profiles);
  const name = (url: string) => names.get(url) ?? host(url);
  const lines = ["# Reference study", ""];
  lines.push(
    `${ok.length} of ${r.profiles.length} reference(s) measured at 1280px (first screens also at 375px).`,
    "Study the screenshots for what numbers miss: the idea, the voice, what each one does well.",
    "",
  );
  lines.push("## Measurements", "");
  lines.push("| | Display / body | H1 / body px | Ground | Accent | Composition | Nav | First screen | Corners | Length |");
  lines.push("|---|---|---|---|---|---|---|---|---|---|");
  for (const p of r.profiles) {
    if (p.error || !p.measures) {
      lines.push(`| ${name(p.url)} | could not load: ${p.error ?? "unknown"} | | | | | | | | |`);
      continue;
    }
    const m = p.measures;
    const comp = p.fingerprint?.layout?.composition ?? "?";
    lines.push(
      `| [${name(p.url)}](${p.url}) | ${m.display?.family ?? "?"} / ${m.body?.family ?? "?"} | ${m.h1Size ?? "?"} / ${m.bodySize ?? "?"} | ${rgbToHex(m.ground)} ${groundTone(m.ground)} | ${m.accent ? `${rgbToHex(m.accent)} ${accentHue(m.accent)}` : "none"} | ${comp} | ${m.nav.kind}, ${m.nav.links} links${m.nav.sticky ? ", sticky" : ""} | ${m.hero.words} words, ${m.hero.actions} action(s), ${Math.round(m.hero.media * 100)}% media | ${m.radius ?? "?"}px | ${m.screens} screens |`,
    );
  }
  lines.push("", "## Conventions of the category", "");
  if (!r.conventions.length) {
    lines.push("Fewer than two references loaded, or they share no trait with most of the others.");
  } else {
    lines.push("Traits most references share. This is the default look of the category: question each one before you repeat it.", "");
    for (const c of r.conventions) lines.push(`- **${c.trait}** (${c.count} of ${ok.length})`);
  }
  if (r.dna) {
    lines.push("", "## Your Design DNA against the references", "");
    if (r.dna.followed.length) {
      lines.push("Conventions your DNA follows (fine when the Rationale says why):", "");
      for (const c of r.dna.followed) lines.push(`- ${c.trait}`);
      lines.push("");
    } else {
      lines.push("Your DNA follows none of the conventions above.", "");
    }
    for (const m of r.dna.matches) {
      const label = m.tooClose ? "**too close**" : m.shared.length ? "shares" : "distinct";
      lines.push(`- ${name(m.url)}: ${label}${m.shared.length ? `: ${m.shared.join("; ")}` : ""}`);
    }
    if (r.dna.matches.some((m) => m.tooClose)) {
      lines.push("", "A DNA that shares three or more of face, colors and composition with one reference is a copy of it. Change at least two of them.");
    }
  }
  lines.push("", "## Screenshots", "");
  for (const p of r.profiles) for (const s of p.screenshots) lines.push(`- ${name(p.url)}: [${s}](${s})`);
  lines.push("");
  return lines.join("\n");
}

export function renderRefsSummary(r: RefsResult): string {
  const ok = r.profiles.filter((p) => !p.error);
  const names = referenceNames(r.profiles);
  const name = (url: string) => names.get(url) ?? host(url);
  const lines = [`${ok.length} of ${r.profiles.length} reference(s) measured.`];
  for (const p of r.profiles) if (p.error) lines.push(`  could not load ${p.url}: ${p.error}`);
  lines.push("", "Conventions:");
  if (!r.conventions.length) lines.push("  none found (need at least two references)");
  for (const c of r.conventions) lines.push(`  ${c.count}/${ok.length}  ${c.trait}`);
  if (r.dna) {
    lines.push("", "Design DNA:");
    lines.push(`  follows ${r.dna.followed.length} convention(s)${r.dna.followed.length ? `: ${r.dna.followed.map((c) => c.trait).join("; ")}` : ""}`);
    for (const m of r.dna.matches) {
      if (m.shared.length) lines.push(`  ${m.tooClose ? "too close to" : "shares with"} ${name(m.url)}: ${m.shared.join("; ")}`);
    }
  }
  return lines.join("\n");
}
