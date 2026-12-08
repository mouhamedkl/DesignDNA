// Builds benchmark/gallery/index.html: a before/after page from a benchmark run.
// Usage: node benchmark/gallery/build.mjs [run-dir] [before-condition] [after-condition] [more-run-dirs...]
// Pages come from the first run; the headline numbers average every run given.
// Needs `pnpm build` first (it reads design-dna.md files with the package's parser).
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { parseFrontmatter } from "../../packages/designdna/dist/index.js";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const runDir = join(root, process.argv[2] ?? "benchmark/runs/claude-sonnet-5.5");
const before = process.argv[3] ?? "baseline";
const after = process.argv[4] ?? "design-dna-v4.1";
const moreRuns = process.argv.length > 5 ? process.argv.slice(5) : ["benchmark/runs/claude-sonnet-5.5-run2", "benchmark/runs/claude-sonnet-5.5-run3"];

const report = JSON.parse(readFileSync(join(runDir, "report", "report.json"), "utf8"));
const reports = [report, ...moreRuns.map((r) => join(root, r, "report", "report.json")).filter(existsSync).map((f) => JSON.parse(readFileSync(f, "utf8")))];
const score = (c) => {
  const all = reports.map((r) => r.scores.find((s) => s.condition === c)).filter(Boolean);
  const mean = (k) => all.reduce((sum, s) => sum + s[k], 0) / all.length;
  return { runs: all.length, genericPerPage: mean("genericPerPage"), layoutDiversity: mean("layoutDiversity"), diversity: mean("diversity") };
};
const page = (c, brief) => report.pages.find((p) => p.condition === c && p.brief === brief);
const rel = (p) => relative(here, p).split("\\").join("/");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const fonts = (p) => p.fingerprint.fonts.filter((f) => f.weight > 0.05).map((f) => f.family).slice(0, 3);
const PATTERN = {
  "centered-hero": "centered hero",
  "gradient-background": "gradient background",
  "card-row": "row of cards",
  "default-font": "default font",
  "purple-blue": "purple-blue palette",
};

const briefs = [...new Set(report.pages.filter((p) => p.condition === after).map((p) => p.brief))].sort();
const rows = briefs.map((brief, i) => {
  const text = readFileSync(join(root, "benchmark", "briefs", `${brief}.md`), "utf8");
  const name = /^#\s+(.+)$/m.exec(text)?.[1] ?? brief;
  const summary = text.split(/\n\s*\n/)[1]?.replace(/\s+/g, " ").split(/(?<=\.)\s/)[0] ?? "";
  const b = page(before, brief);
  const a = page(after, brief);
  const dnaFile = join(runDir, after, brief, "design-dna.md");
  const dna = existsSync(dnaFile) ? parseFrontmatter(readFileSync(dnaFile, "utf8")).data : undefined;
  const shot = (p) => rel(join(runDir, "report", p.screenshot));
  const live = (p) => rel(join(runDir, p.file));
  const tags = (p) =>
    p.patterns.length
      ? p.patterns.map((t) => `<li class="flag">${esc(PATTERN[t] ?? t)}</li>`).join("")
      : `<li class="clean">no generic patterns found</li>`;
  return `
  <article class="pair" id="${esc(brief)}">
    <header class="brief">
      <span class="num">${String(i + 1).padStart(2, "0")}</span>
      <h2>${esc(name)}</h2>
      <p>${esc(summary)}</p>
    </header>
    <figure class="side before">
      <figcaption><span class="label">Without</span><span class="fonts">${esc(fonts(b).join(" + "))}</span></figcaption>
      <a href="${esc(live(b))}"><img src="${esc(shot(b))}" alt="${esc(name)} built without Design DNA" loading="lazy" width="1280" height="800"></a>
      <ul class="tags">${tags(b)}</ul>
    </figure>
    <figure class="side after">
      <figcaption><span class="label">With Design DNA</span><span class="fonts">${esc(fonts(a).join(" + "))}</span></figcaption>
      <a href="${esc(live(a))}"><img src="${esc(shot(a))}" alt="${esc(name)} built with Design DNA" loading="lazy" width="1280" height="800"></a>
      <ul class="tags">${tags(a)}</ul>
      ${dna ? `<p class="direction"><b>${esc(dna.direction?.name ?? "")}</b> ${esc(String(dna.direction?.concept ?? "").trim())}</p>` : ""}
    </figure>
  </article>`;
});

const sb = score(before);
const sa = score(after);
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Design DNA: before and after</title>
<meta name="description" content="The same eight product briefs built by an AI coding agent, without and with Design DNA.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=IBM+Plex+Mono:wght@400;600&family=Hanken+Grotesk:wght@400;600&display=swap" rel="stylesheet">
<style>
  :root {
    --ink: #0f1012; --panel: #17191c; --line: #2a2d32; --paper: #eef0f2; --dim: #9aa1aa;
    --flag: #ff6a3d; --ok: #7be0a6;
    --display: "Instrument Serif", Georgia, serif;
    --mono: "IBM Plex Mono", ui-monospace, monospace;
    --body: "Hanken Grotesk", system-ui, sans-serif;
  }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--ink); color: var(--paper); font: 17px/1.5 var(--body); }
  a { color: inherit; }
  a:focus-visible { outline: 2px solid var(--paper); outline-offset: 3px; }
  .wrap { max-width: 1400px; margin: 0 auto; padding: 0 24px; }
  .masthead { padding: 72px 0 40px; border-bottom: 1px solid var(--line); }
  .kicker { font: 600 13px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; color: var(--dim); }
  h1 { font: 400 clamp(44px, 8vw, 112px)/.95 var(--display); margin: 18px 0 24px; letter-spacing: -.01em; }
  h1 em { color: var(--flag); }
  .lede { max-width: 46rem; color: var(--dim); margin: 0; }
  .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1px; background: var(--line); margin: 40px 0 0; border: 1px solid var(--line); }
  .stat { background: var(--ink); padding: 20px; }
  .stat b { display: block; font: 400 52px/1 var(--display); }
  .stat span { font: 13px/1.4 var(--mono); color: var(--dim); }
  .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 24px 32px; padding: 56px 0; border-bottom: 1px solid var(--line); }
  .brief { grid-column: 1 / -1; display: grid; grid-template-columns: auto 1fr; column-gap: 20px; align-items: baseline; }
  .num { font: 600 14px var(--mono); color: var(--dim); grid-row: span 2; }
  .brief h2 { font: 400 40px/1.05 var(--display); margin: 0; }
  .brief p { margin: 6px 0 0; color: var(--dim); max-width: 60rem; }
  figure { margin: 0; }
  figcaption { display: flex; justify-content: space-between; gap: 12px; font: 13px var(--mono); margin-bottom: 10px; }
  .label { text-transform: uppercase; letter-spacing: .1em; font-weight: 600; }
  .before .label { color: var(--dim); }
  .after .label { color: var(--ok); }
  .fonts { color: var(--dim); text-align: right; }
  img { display: block; width: 100%; height: auto; border: 1px solid var(--line); background: var(--panel); }
  .before img { filter: saturate(.85); }
  .tags { list-style: none; padding: 0; margin: 12px 0 0; display: flex; flex-wrap: wrap; gap: 8px; font: 12px var(--mono); }
  .tags li { padding: 4px 8px; border: 1px solid currentColor; }
  .flag { color: var(--flag); }
  .clean { color: var(--ok); }
  .direction { margin: 14px 0 0; font-size: 15px; color: var(--dim); }
  .direction b { color: var(--paper); font-weight: 600; }
  footer { padding: 48px 0 80px; color: var(--dim); font-size: 15px; }
  footer code { font: 14px var(--mono); color: var(--paper); }
  @media (max-width: 760px) {
    .pair { grid-template-columns: 1fr; }
    .brief h2 { font-size: 32px; }
  }
  @media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }
</style>
</head>
<body>
<header class="masthead"><div class="wrap">
  <div class="kicker">Design DNA benchmark · ${esc(runDir.split("/").pop())}</div>
  <h1>Same agent. Same briefs.<br><em>Different products.</em></h1>
  <p class="lede">Eight product briefs, each built twice by the same AI coding agent: once with a plain prompt, once with the Design DNA skill. Screenshots at 1280px. Click any image to open the page.${sa.runs > 1 ? ` Numbers are the mean of ${sa.runs} runs of each brief; the pages shown are from the first.` : ""}</p>
  <div class="stats">
    <div class="stat"><b>${sb.genericPerPage.toFixed(2)} → ${sa.genericPerPage.toFixed(2)}</b><span>generic patterns per page (centered hero, card rows, default fonts…)</span></div>
    <div class="stat"><b>${sb.layoutDiversity.toFixed(2)} → ${sa.layoutDiversity.toFixed(2)}</b><span>layout diversity across the eight pages (0 = identical, 1 = all different)</span></div>
    <div class="stat"><b>${sb.diversity.toFixed(2)} → ${sa.diversity.toFixed(2)}</b><span>overall visual diversity (fonts, colors, layout)</span></div>
  </div>
</div></header>
<main class="wrap">${rows.join("")}
</main>
<footer class="wrap">
  Pages, prompts and scoring: <a href="../README.md">benchmark/README.md</a>. Try it on your project: <code>npx @medkl/designdna init</code>
</footer>
</body>
</html>
`;
writeFileSync(join(here, "index.html"), html);
console.log(`wrote ${relative(root, join(here, "index.html"))} (${briefs.length} briefs, ${before} vs ${after})`);
