// Copies the repo's skills/design-dna into the package so `designdna init` works from npm.
import { cpSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

const from = fileURLToPath(new URL("../../../skills/design-dna", import.meta.url));
const to = fileURLToPath(new URL("../skill", import.meta.url));
rmSync(to, { recursive: true, force: true });
cpSync(from, to, { recursive: true });
