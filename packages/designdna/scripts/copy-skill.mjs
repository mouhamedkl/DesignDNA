// Copies the repo's skill, LICENSE and package README into the package before publishing,
// so `designdna init` works from npm.
import { copyFileSync, cpSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

const repo = (p) => fileURLToPath(new URL(`../../../${p}`, import.meta.url));
const pkg = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));

rmSync(pkg("skill"), { recursive: true, force: true });
cpSync(repo("skills/design-dna"), pkg("skill"), { recursive: true });
copyFileSync(repo("LICENSE"), pkg("LICENSE"));
