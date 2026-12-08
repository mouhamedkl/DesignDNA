/** Geometry of a rendered page, for the hierarchy and composition checks. Produced by `collectLayoutInPage`. */
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface TextBlock extends Box {
  /** Index of the nearest ancestor that is also in `texts`, if any. */
  parent?: number;
  tag: string;
  selector: string;
  text: string;
  fontSize: number;
  fontWeight: number;
}

export interface ControlBox extends Box {
  selector: string;
  text: string;
  /** True when the control has its own background or border (a button, not a text link). */
  filled: boolean;
}

export interface SectionBox extends Box {
  selector: string;
  /** A rough description of the section's structure: tag names of its direct children. */
  shape: string;
}

export interface LayoutSnapshot {
  viewport: { width: number; height: number };
  pageHeight: number;
  /** Visible elements with their own text, in document order. */
  texts: TextBlock[];
  /** Images, video, canvas and SVG larger than 24px. */
  media: Box[];
  /** Buttons and button-like links. */
  controls: ControlBox[];
  /** Links, buttons and form fields that can be tapped, with their size. */
  targets: ControlBox[];
  /** Top-level bands of the page (children of main, or of body when there is no main). */
  sections: SectionBox[];
  /** Text elements cut off by their container, without an ellipsis. */
  clipped: Array<{ selector: string; text: string }>;
  /** Elements that reach past the right edge of the viewport. */
  offscreen: Array<{ selector: string; right: number }>;
}

/**
 * Runs inside the page (serialized by Playwright), so it must be self-contained.
 */
export function collectLayoutInPage(args: { limit: number }): LayoutSnapshot {
  const describe = (el: Element): string => {
    if (el.id) return `#${el.id}`;
    const parts: string[] = [];
    let node: Element | null = el;
    while (node && node !== document.body && parts.length < 4) {
      let part = node.tagName.toLowerCase();
      const cls = Array.from(node.classList).slice(0, 2);
      if (cls.length) part += `.${cls.join(".")}`;
      parts.unshift(part);
      node = node.parentElement;
    }
    return parts.join(" > ");
  };
  const scrollX = window.scrollX;
  const scrollY = window.scrollY;
  const box = (r: DOMRect) => ({
    x: Math.round(r.left + scrollX),
    y: Math.round(r.top + scrollY),
    w: Math.round(r.width),
    h: Math.round(r.height),
  });
  const visible = (el: Element): boolean => {
    const r = el.getBoundingClientRect();
    if (r.width <= 2 || r.height <= 2) return false;
    // Content of a closed <details>, content-visibility: hidden and the like.
    const check = (el as Element & { checkVisibility?: (o: object) => boolean }).checkVisibility;
    if (check && !check.call(el, { checkOpacity: true, checkVisibilityCSS: true, contentVisibilityAuto: false })) return false;
    const closed = el.closest("details:not([open])");
    if (closed && !el.closest("summary")) return false;
    const s = getComputedStyle(el);
    return s.visibility !== "hidden" && s.display !== "none" && Number(s.opacity) !== 0;
  };
  const transparent = (c: string) => !c || /rgba?\(0,\s*0,\s*0,\s*0\)|transparent/.test(c);
  const vw = document.documentElement.clientWidth;
  /** True when an ancestor below <body> clips or scrolls sideways: a carousel, ticker or scrollable table. */
  const insideScroller = (el: Element): boolean => {
    for (let node = el.parentElement; node && node !== document.body && node !== document.documentElement; node = node.parentElement) {
      if (getComputedStyle(node).overflowX !== "visible") return true;
    }
    return false;
  };
  const indexOf = new Map<Element, number>();

  const texts: TextBlock[] = [];
  const clipped: LayoutSnapshot["clipped"] = [];
  const offscreen: LayoutSnapshot["offscreen"] = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
  for (let node = walker.nextNode(); node && texts.length < args.limit; node = walker.nextNode()) {
    const el = node as HTMLElement;
    if (["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE"].includes(el.tagName)) continue;
    const ownText = Array.from(el.childNodes)
      .filter((c) => c.nodeType === Node.TEXT_NODE)
      .map((c) => c.textContent ?? "")
      .join("")
      .replace(/\s+/g, " ")
      .trim();
    if (!ownText || !visible(el)) continue;
    const style = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    let parent: number | undefined;
    for (let a = el.parentElement; a && parent === undefined; a = a.parentElement) parent = indexOf.get(a);
    indexOf.set(el, texts.length);
    texts.push({
      ...box(r),
      parent,
      tag: el.tagName.toLowerCase(),
      selector: describe(el),
      text: ownText.slice(0, 60),
      fontSize: parseFloat(style.fontSize),
      fontWeight: Number(style.fontWeight) || 400,
    });
    const hides = (v: string) => v === "hidden" || v === "clip";
    if (
      (hides(style.overflowX) && el.scrollWidth > el.clientWidth + 1 && style.textOverflow !== "ellipsis") ||
      (hides(style.overflowY) && el.scrollHeight > el.clientHeight + 2 && !style.webkitLineClamp?.match(/\d/))
    ) {
      clipped.push({ selector: describe(el), text: ownText.slice(0, 60) });
    }
    if (r.right > vw + 1 && r.left < vw && !insideScroller(el)) offscreen.push({ selector: describe(el), right: Math.round(r.right) });
  }

  const media: Box[] = [];
  for (const el of Array.from(document.querySelectorAll("img, picture, video, canvas, svg, iframe")).slice(0, 300)) {
    if (el.closest("svg") && el.tagName.toLowerCase() !== "svg") continue;
    if (!visible(el)) continue;
    const b = box(el.getBoundingClientRect());
    if (b.w > 24 && b.h > 24) media.push(b);
    const right = el.getBoundingClientRect().right;
    if (right > vw + 1 && el.getBoundingClientRect().left < vw && !insideScroller(el)) offscreen.push({ selector: describe(el), right: Math.round(right) });
  }

  const label = (el: HTMLElement) =>
    (el.getAttribute("aria-label") || el.textContent || (el as HTMLInputElement).value || "").replace(/\s+/g, " ").trim().slice(0, 40);
  const isFilled = (el: HTMLElement) => {
    const s = getComputedStyle(el);
    return !transparent(s.backgroundColor) || (parseFloat(s.borderTopWidth) > 0 && s.borderTopStyle !== "none" && !transparent(s.borderTopColor)) || s.backgroundImage !== "none";
  };

  const controls: ControlBox[] = [];
  const controlSelector =
    'button, [role="button"], input[type="submit"], input[type="button"], a[class*="btn"], a[class*="button"], a[class*="cta"]';
  for (const el of Array.from(document.querySelectorAll<HTMLElement>(controlSelector)).slice(0, 200)) {
    if (!visible(el)) continue;
    controls.push({ ...box(el.getBoundingClientRect()), selector: describe(el), text: label(el), filled: isFilled(el) });
  }
  // Links styled as buttons without a telling class name: a padded link with its own background.
  for (const el of Array.from(document.querySelectorAll<HTMLElement>("a[href]")).slice(0, 400)) {
    if (el.matches(controlSelector) || !visible(el)) continue;
    const s = getComputedStyle(el);
    if (!transparent(s.backgroundColor) && parseFloat(s.paddingLeft) >= 8) {
      controls.push({ ...box(el.getBoundingClientRect()), selector: describe(el), text: label(el), filled: true });
    }
  }

  const targets: ControlBox[] = [];
  for (const el of Array.from(
    document.querySelectorAll<HTMLElement>('a[href], button, [role="button"], input:not([type="hidden"]), select, textarea, summary'),
  ).slice(0, 400)) {
    if (!visible(el)) continue;
    // Links inside running text are exempt from target size rules (WCAG 2.5.8).
    if (el.tagName === "A" && getComputedStyle(el).display === "inline") {
      const parent = el.parentElement;
      const siblingText = parent
        ? Array.from(parent.childNodes).some((c) => c !== el && c.nodeType === Node.TEXT_NODE && (c.textContent ?? "").trim())
        : false;
      if (siblingText) continue;
    }
    targets.push({ ...box(el.getBoundingClientRect()), selector: describe(el), text: label(el), filled: isFilled(el) });
  }

  const root = document.querySelector("main") ?? document.body;
  let bands = Array.from(root.children).filter((c) => !["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE"].includes(c.tagName) && visible(c));
  // A single wrapper (div#root, div#app...) is not a band: look inside it.
  while (bands.length === 1 && bands[0]!.children.length > 1) {
    bands = Array.from(bands[0]!.children).filter((c) => visible(c));
  }
  const sections: SectionBox[] = bands.slice(0, 60).map((el) => ({
    ...box(el.getBoundingClientRect()),
    selector: describe(el),
    shape: Array.from(el.children)
      .map((c) => `${c.tagName.toLowerCase()}${c.children.length > 2 ? `[${c.children.length}]` : ""}`)
      .join(" "),
  }));

  return {
    viewport: { width: vw, height: window.innerHeight },
    pageHeight: document.documentElement.scrollHeight,
    texts,
    media,
    controls,
    targets,
    sections,
    clipped: clipped.slice(0, 20),
    offscreen: offscreen.slice(0, 20),
  };
}
