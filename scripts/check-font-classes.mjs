// Runs after `next build`. Fails when a prerendered <html> carries a next/font
// __variable_* class that no built stylesheet defines: the page then falls back
// to the browser's default serif.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const files = (dir, ext) =>
  existsSync(dir)
    ? readdirSync(dir, { recursive: true })
        .filter((f) => f.endsWith(ext))
        .map((f) => join(dir, f))
    : [];

const css = files(".next/static/css", ".css")
  .map((f) => readFileSync(f, "utf8"))
  .join("");

const problems = [];
let checked = 0;
for (const page of files(".next/server/app", ".html")) {
  const htmlTag = readFileSync(page, "utf8").match(/<html[^>]*>/)?.[0] ?? "";
  for (const name of htmlTag.match(/__variable_[0-9a-f]+/g) ?? []) {
    checked += 1;
    if (!css.includes(`.${name}{`)) problems.push(`${page}: .${name} is not in the CSS`);
  }
}

if (checked === 0) problems.push("no __variable_* class found: run `next build` first");

if (problems.length > 0) {
  console.error(`Font class check FAILED\n${problems.join("\n")}`);
  process.exit(1);
}
console.log(`Font class check passed (${checked} class uses).`);
