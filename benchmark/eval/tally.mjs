// Sums blind rating files: node benchmark/eval/tally.mjs benchmark/eval/votes/*.json
import { readFileSync } from "node:fs";

const files = process.argv.slice(2);
if (!files.length) {
  console.error("Usage: node benchmark/eval/tally.mjs votes/*.json");
  process.exit(1);
}
const totals = new Map();
const perBrief = new Map();
let conditions = [];
for (const file of files) {
  const data = JSON.parse(readFileSync(file, "utf8"));
  conditions = data.conditions;
  for (const v of data.votes) {
    totals.set(v.choice, (totals.get(v.choice) ?? 0) + 1);
    const b = perBrief.get(v.brief) ?? new Map();
    b.set(v.choice, (b.get(v.choice) ?? 0) + 1);
    perBrief.set(v.brief, b);
  }
}
const all = [...conditions, "equal"];
const n = [...totals.values()].reduce((s, x) => s + x, 0);
console.log(`${files.length} rater(s), ${n} votes\n`);
console.log(`| Brief | ${all.join(" | ")} |\n|---|${all.map(() => "---").join("|")}|`);
for (const [brief, b] of [...perBrief].sort()) console.log(`| ${brief} | ${all.map((c) => b.get(c) ?? 0).join(" | ")} |`);
console.log(`| **All** | ${all.map((c) => `**${totals.get(c) ?? 0}** (${Math.round(((totals.get(c) ?? 0) / n) * 100)}%)`).join(" | ")} |`);
