// Builds benchmark/eval/index.html: a blind A/B rating page for people.
// Usage: node benchmark/eval/build.mjs [run-dir] [condition-a] [condition-b]
// Each rater sees every brief once, with the two pages in random order and unlabelled,
// picks the one that fits the product better, then downloads their votes as JSON.
// Sum several raters' files with: node benchmark/eval/tally.mjs votes/*.json
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const runDir = join(root, process.argv[2] ?? "benchmark/runs/claude-sonnet-5.5");
const a = process.argv[3] ?? "baseline";
const b = process.argv[4] ?? "design-dna-v4.1";
const report = JSON.parse(readFileSync(join(runDir, "report", "report.json"), "utf8"));
const rel = (p) => relative(here, p).split("\\").join("/");

const items = [...new Set(report.pages.map((p) => p.brief))].sort().flatMap((brief) => {
  const pa = report.pages.find((p) => p.condition === a && p.brief === brief);
  const pb = report.pages.find((p) => p.condition === b && p.brief === brief);
  if (!pa || !pb) return [];
  const text = readFileSync(join(root, "benchmark", "briefs", `${brief}.md`), "utf8");
  return [{
    brief,
    name: /^#\s+(.+)$/m.exec(text)?.[1] ?? brief,
    summary: text.split(/\n\s*\n/)[1]?.replace(/\s+/g, " ").trim() ?? "",
    pages: { [a]: rel(join(runDir, "report", pa.screenshot)), [b]: rel(join(runDir, "report", pb.screenshot)) },
  }];
});

const data = JSON.stringify({ run: relative(root, runDir), conditions: [a, b], items });
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Which fits the product? Blind design rating</title>
<style>
  :root { --ink: #16181b; --paper: #f4f5f6; --line: #d5d8dc; --dim: #5d636b; --pick: #1d5cff; }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.5 system-ui, sans-serif; }
  main { max-width: 1400px; margin: 0 auto; padding: 24px; }
  .bar { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; font-size: 14px; color: var(--dim); }
  h1 { font-size: 28px; line-height: 1.2; margin: 12px 0 4px; }
  .brief { margin: 0 0 20px; max-width: 70ch; color: var(--dim); }
  .q { font-weight: 600; margin: 0 0 12px; }
  .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  button.option { all: unset; cursor: pointer; display: block; background: #fff; border: 2px solid var(--line); padding: 10px; }
  button.option:hover { border-color: var(--dim); }
  button.option:focus-visible { outline: 3px solid var(--pick); outline-offset: 3px; }
  button.option img { display: block; width: 100%; height: auto; }
  button.option span { display: block; font-weight: 600; margin-top: 8px; }
  .row { display: flex; gap: 12px; margin-top: 16px; flex-wrap: wrap; }
  .row button { font: inherit; padding: 10px 16px; border: 1px solid var(--ink); background: #fff; cursor: pointer; }
  .row button.primary { background: var(--ink); color: #fff; }
  .done { max-width: 60ch; }
  @media (max-width: 760px) { .pair { grid-template-columns: 1fr; } }
</style>
</head>
<body>
<main id="app"></main>
<script>
const DATA = ${data};
const KEY = "designdna-eval:" + DATA.run + ":" + DATA.conditions.join("|");
const state = JSON.parse(localStorage.getItem(KEY) || "null") || {
  rater: Math.random().toString(36).slice(2, 10),
  order: DATA.items.map((_, i) => i).sort(() => Math.random() - 0.5),
  sides: DATA.items.map(() => Math.random() < 0.5),
  votes: [],
};
const save = () => localStorage.setItem(KEY, JSON.stringify(state));
const app = document.getElementById("app");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function vote(item, choice) {
  state.votes.push({ brief: item.brief, choice, at: new Date().toISOString() });
  save();
  render();
}

function render() {
  const step = state.votes.length;
  if (step >= DATA.items.length) return renderDone();
  const item = DATA.items[state.order[step]];
  const [left, right] = state.sides[state.order[step]] ? DATA.conditions : [...DATA.conditions].reverse();
  app.innerHTML = \`
    <div class="bar"><span>Blind design rating</span><span>\${step + 1} of \${DATA.items.length}</span></div>
    <h1>\${esc(item.name)}</h1>
    <p class="brief">\${esc(item.summary)}</p>
    <p class="q">Which design fits this product better?</p>
    <div class="pair">
      <button class="option" data-c="\${left}"><img src="\${item.pages[left]}" alt="Design A"><span>A</span></button>
      <button class="option" data-c="\${right}"><img src="\${item.pages[right]}" alt="Design B"><span>B</span></button>
    </div>
    <div class="row"><button data-c="equal">About the same</button></div>\`;
  app.querySelectorAll("[data-c]").forEach((el) => el.addEventListener("click", () => vote(item, el.dataset.c)));
}

function renderDone() {
  const counts = Object.fromEntries([...DATA.conditions, "equal"].map((c) => [c, state.votes.filter((v) => v.choice === c).length]));
  app.innerHTML = \`
    <div class="done">
      <h1>Thank you</h1>
      <p>You rated \${state.votes.length} pairs. Your picks: \${DATA.conditions.map((c) => esc(c) + " " + counts[c]).join(", ")}, about the same \${counts.equal}.</p>
      <p>Download your votes and send the file to the project (or open a pull request adding it to <code>benchmark/eval/votes/</code>).</p>
      <div class="row"><button class="primary" id="dl">Download votes</button><button id="again">Start over</button></div>
    </div>\`;
  document.getElementById("dl").onclick = () => {
    const blob = new Blob([JSON.stringify({ run: DATA.run, conditions: DATA.conditions, rater: state.rater, votes: state.votes }, null, 2)], { type: "application/json" });
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: "votes-" + state.rater + ".json" });
    a.click();
  };
  document.getElementById("again").onclick = () => { localStorage.removeItem(KEY); location.reload(); };
}
render();
</script>
</body>
</html>
`;
writeFileSync(join(here, "index.html"), html);
console.log(`wrote ${relative(root, join(here, "index.html"))} (${items.length} pairs, ${a} vs ${b})`);
