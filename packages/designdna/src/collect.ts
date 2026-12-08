/** Data gathered from a rendered page. Produced in the browser by `collectInPage`. */
export interface TextSample {
  selector: string;
  /** Lowercase tag name, e.g. "h1", "p", "button". */
  tag: string;
  text: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  color: string;
  background: string;
}

export interface ControlSample {
  text: string;
  background: string;
  color: string;
  borderRadius: string;
  fontFamily: string;
}

export interface PageSnapshot {
  url: string;
  width: number;
  scrollWidth: number;
  /** Background color of the page body (first opaque ancestor). */
  pageBackground: string;
  samples: TextSample[];
  /** Buttons and button-like links. */
  controls: ControlSample[];
  /** For each requested font family, whether the browser can render it. */
  fontsAvailable: Record<string, boolean>;
}

/**
 * Runs inside the page (serialized by Playwright), so it must be self-contained.
 * Collects visible elements that directly contain text.
 */
export function collectInPage(args: { families: string[]; limit: number }): Omit<PageSnapshot, "url" | "width"> {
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

  const effectiveBackground = (el: Element): string => {
    let node: Element | null = el;
    while (node) {
      const bg = getComputedStyle(node).backgroundColor;
      if (bg && !/rgba?\(0,\s*0,\s*0,\s*0\)|transparent/.test(bg)) return bg;
      node = node.parentElement;
    }
    return "rgb(255, 255, 255)";
  };

  const samples: TextSample[] = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
  for (let node = walker.nextNode(); node && samples.length < args.limit; node = walker.nextNode()) {
    const el = node as HTMLElement;
    if (["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "SVG"].includes(el.tagName)) continue;
    const ownText = Array.from(el.childNodes)
      .filter((c) => c.nodeType === Node.TEXT_NODE)
      .map((c) => c.textContent ?? "")
      .join("")
      .trim();
    if (!ownText) continue;
    const style = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    if (style.visibility === "hidden" || style.display === "none" || Number(style.opacity) === 0) continue;
    samples.push({
      selector: describe(el),
      tag: el.tagName.toLowerCase(),
      text: ownText.slice(0, 60),
      fontFamily: style.fontFamily,
      fontSize: parseFloat(style.fontSize),
      fontWeight: Number(style.fontWeight) || 400,
      color: style.color,
      background: effectiveBackground(el),
    });
  }

  // A family is available if text rendered in it differs from every generic fallback.
  const ctx = document.createElement("canvas").getContext("2d");
  const probe = "mmmmmmmmmmlli1WQ@#";
  const fontsAvailable: Record<string, boolean> = {};
  for (const family of args.families) {
    if (!ctx) {
      fontsAvailable[family] = true;
      continue;
    }
    fontsAvailable[family] = ["monospace", "serif", "sans-serif"].some((generic) => {
      ctx.font = `72px ${generic}`;
      const base = ctx.measureText(probe).width;
      ctx.font = `72px "${family}", ${generic}`;
      return ctx.measureText(probe).width !== base;
    });
  }

  const controls: ControlSample[] = [];
  const controlSelector = 'button, [role="button"], input[type="submit"], input[type="button"], a[class*="btn"], a[class*="button"]';
  for (const el of Array.from(document.querySelectorAll<HTMLElement>(controlSelector)).slice(0, 200)) {
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    const style = getComputedStyle(el);
    controls.push({
      text: (el.textContent || (el as HTMLInputElement).value || "").trim().slice(0, 40),
      background: effectiveBackground(el),
      color: style.color,
      borderRadius: style.borderTopLeftRadius,
      fontFamily: style.fontFamily,
    });
  }

  return {
    scrollWidth: document.documentElement.scrollWidth,
    pageBackground: effectiveBackground(document.body),
    samples,
    controls,
    fontsAvailable,
  };
}
