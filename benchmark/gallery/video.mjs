// Renders benchmark/gallery/demo.mp4 and demo.gif: each brief flips from "without" to "with
// Design DNA". Needs Playwright and ffmpeg. Usage: node benchmark/gallery/video.mjs [run-dir] [before] [after]
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const require = createRequire(join(root, "packages", "designdna", "package.json"));
const { chromium } = require("playwright");
const runDir = join(root, process.argv[2] ?? "benchmark/runs/claude-sonnet-5.5");
const before = process.argv[3] ?? "baseline";
const after = process.argv[4] ?? "design-dna-v4.1";
const report = JSON.parse(readFileSync(join(runDir, "report", "report.json"), "utf8"));
const briefs = [...new Set(report.pages.filter((p) => p.condition === after).map((p) => p.brief))].sort();

const frame = (name, label, shot, isAfter, i) => `<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=IBM+Plex+Mono:wght@600&display=swap" rel="stylesheet">
<style>
body{margin:0;width:1200px;height:800px;background:#0f1012;color:#eef0f2;font-family:"IBM Plex Mono",monospace;overflow:hidden}
header{display:flex;justify-content:space-between;align-items:baseline;padding:26px 40px 18px}
h1{font:400 44px/1 "Instrument Serif",Georgia,serif;margin:0}
.tag{font-size:16px;letter-spacing:.12em;text-transform:uppercase;padding:8px 12px;border:2px solid currentColor;color:${isAfter ? "#7be0a6" : "#9aa1aa"}}
img{display:block;margin:0 40px;width:1120px;height:700px;object-fit:cover;object-position:top;border:1px solid #2a2d32}
.n{position:absolute;right:40px;bottom:10px;font-size:13px;color:#5d636b}
</style></head><body><header><h1>${name}</h1><span class="tag">${label}</span></header>
<img src="data:image/png;base64,${readFileSync(shot).toString("base64")}"><span class="n">${String(i + 1).padStart(2, "0")} / ${String(briefs.length).padStart(2, "0")}</span></body></html>`;

const tmp = mkdtempSync(join(tmpdir(), "dna-video-"));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
const list = [];
let n = 0;
for (const [i, brief] of briefs.entries()) {
  const name = /^#\s+(.+)$/m.exec(readFileSync(join(root, "benchmark", "briefs", `${brief}.md`), "utf8"))?.[1] ?? brief;
  for (const [cond, label, isAfter, secs] of [[before, "Without", false, 1.4], [after, "With Design DNA", true, 2.2]]) {
    const p = report.pages.find((x) => x.condition === cond && x.brief === brief);
    await page.setContent(frame(name, label, join(runDir, "report", p.screenshot), isAfter, i), { waitUntil: "networkidle" });
    const file = join(tmp, `f${String(n++).padStart(3, "0")}.png`);
    await page.screenshot({ path: file });
    list.push(`file '${file}'\nduration ${secs}`);
  }
}
await browser.close();
list.push(list.at(-1).split("\n")[0]);
const concat = join(tmp, "list.txt");
(await import("node:fs")).writeFileSync(concat, list.join("\n"));
const ff = (args) => execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...args]);
ff(["-f", "concat", "-safe", "0", "-i", concat, "-vf", "fps=25,format=yuv420p", "-c:v", "libx264", "-crf", "24", "-movflags", "+faststart", join(here, "demo.mp4")]);
ff(["-f", "concat", "-safe", "0", "-i", concat, "-vf", "fps=8,scale=800:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=bayer", join(here, "demo.gif")]);
rmSync(tmp, { recursive: true });
console.log("wrote benchmark/gallery/demo.mp4 and demo.gif");
