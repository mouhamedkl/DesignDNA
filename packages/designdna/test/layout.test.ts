import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { fingerprintInPage, launchBrowser } from "../src/index.js";
import type { Browserish } from "../src/inspect.js";

const page = (body: string, css = "") =>
  `data:text/html,${encodeURIComponent(
    `<!doctype html><html><head><style>body{margin:0;font:16px sans-serif;background:#fff}${css}</style></head><body>${body}</body></html>`,
  )}`;

const section = (i: number) =>
  `<section style="padding:80px 0"><div style="max-width:960px;margin:0 auto"><h2>Section ${i}</h2><p>${"Text. ".repeat(40)}</p></div></section>`;

const cases: Record<string, string> = {
  split: page(
    `<main><div style="display:flex;gap:40px;padding:80px 60px"><div style="flex:1"><h1 style="font-size:64px;margin:0">Launch or stay in</h1><p>Before dawn.</p></div><div style="width:480px;height:400px;background:#123;color:#fff">Panel</div></div></main>`,
  ),
  poster: page(`<h1 style="font-size:180px;line-height:1;margin:40px">Time, brought back</h1>`),
  centered: page(`<header style="text-align:center;padding:160px 0"><h1 style="font-size:56px;margin:0">Reconcile faster</h1><p>Sub text</p></header>`),
  "object-first": page(
    `<p style="margin:24px 40px;font-size:14px">Tidewell</p><h1 style="font-size:28px;margin:0 40px">Today at Kettle Cove</h1><table style="width:1200px;height:520px;margin:20px 40px;border:1px solid #000"><tr><td>06:40</td><td>10:20</td></tr></table>`,
  ),
  rail: page(
    `<nav style="position:fixed;left:0;top:0;width:220px;height:100vh;background:#eee">Rail</nav><main style="margin-left:260px"><h1 style="font-size:48px">Episodes</h1><p>${"Text. ".repeat(80)}</p></main>`,
  ),
};

let browser: Browserish;
beforeAll(async () => {
  browser = await launchBrowser();
}, 30_000);
afterAll(async () => {
  await browser?.close();
});

async function layoutOf(url: string) {
  const p = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  try {
    await p.goto(url, { waitUntil: "networkidle" });
    return (await p.evaluate(fingerprintInPage, undefined)).layout!;
  } finally {
    await p.close();
  }
}

describe("first-screen composition (real browser)", () => {
  for (const [expected, url] of Object.entries(cases)) {
    it(`detects ${expected}`, async () => {
      expect((await layoutOf(url)).composition).toBe(expected);
    });
  }

  it("flags sections that all share one container and padding", async () => {
    const uniform = await layoutOf(page(`<main>${[1, 2, 3, 4, 5].map(section).join("")}</main>`));
    expect(uniform.sections).toBe(5);
    expect(uniform.uniformSections).toBe(true);
    const varied = await layoutOf(
      page(
        `<main>${section(1)}<section style="padding:20px 0 200px"><h2 style="margin-left:40px">Wide</h2><p style="margin-left:40px">${"Text. ".repeat(60)}</p></section>${section(3)}<section style="padding:140px 0 40px"><div style="margin-left:640px"><h2>Right</h2><p>${"Text. ".repeat(40)}</p></div></section></main>`,
      ),
    );
    expect(varied.uniformSections).toBe(false);
  });
}, 60_000);
