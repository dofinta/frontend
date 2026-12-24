import { cpSync, rmSync, existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const out = resolve(root, ".output/public");
const dist = resolve(root, "dist");

if (!existsSync(out)) {
  console.error("Missing .output/public. Run the build first.");
  process.exit(1);
}

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(out, dist, { recursive: true });
console.log("dist/ updated from .output/public");
