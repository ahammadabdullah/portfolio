// Fails the build if the home page ships more gzipped JavaScript than the budget.
// Run after `npm run build`: node scripts/check-bundle.mjs
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

const BUDGET_KB = 240; // current: 225 KB. Raise it on purpose, in a reviewed commit — never silently.

const html = readFileSync(".next/server/app/index.html", "utf8");
const chunks = [...new Set(html.match(/\/_next\/static\/chunks\/[^"]+\.js/g) ?? [])];
if (chunks.length === 0) throw new Error("No script chunks found — did the build run?");

const kb = (bytes) => Math.round(bytes / 1024);
let total = 0;
for (const src of chunks) {
  const size = gzipSync(readFileSync(".next" + src.slice("/_next".length))).length;
  total += size;
  console.log(`${String(kb(size)).padStart(4)} KB  ${src}`);
}

console.log(`\nHome page JS: ${kb(total)} KB gzipped (budget ${BUDGET_KB} KB)`);
if (kb(total) > BUDGET_KB) {
  console.error(`Over budget by ${kb(total) - BUDGET_KB} KB.`);
  process.exit(1);
}
