import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(__dirname, "..");

const sources = ["app", "components", "lib"].flatMap((dir) =>
  readdirSync(join(root, dir), { recursive: true, encoding: "utf8" })
    .filter((f) => /\.(ts|tsx)$/.test(f))
    .map((f) => join(root, dir, f)),
);

// next/font/google puts a hash of Google's live response into the class name,
// and the server and client compiles fetch it separately. The built-output
// check is scripts/check-font-classes.mjs (runs as `postbuild`).
describe("fonts", () => {
  it("are never loaded through next/font/google", () => {
    expect(sources.length).toBeGreaterThan(0);

    const offenders = sources.filter((f) =>
      /["']next\/font\/google["']/.test(readFileSync(f, "utf8")),
    );

    expect(offenders).toEqual([]);
  });
});
