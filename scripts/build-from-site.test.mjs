import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const script = fileURLToPath(new URL("./build-from-site.mjs", import.meta.url));
const usage = "usage: node scripts/build-from-site.mjs <items-dir> <repo-dir>";

function assertUsageError(args, message) {
  const result = spawnSync(process.execPath, [script, ...args], { encoding: "utf8" });
  assert.equal(result.status, 2);
  assert.equal(result.stdout, "");
  assert.equal(result.stderr.trimEnd(), message);
}

test("prints usage when either argument is missing", () => {
  assertUsageError([], usage);
  assertUsageError(["items"], usage);
});

test("reports an invalid items directory", () => {
  const missingDir = fileURLToPath(new URL("./build-from-site.mjs/missing", import.meta.url));
  for (const itemsDir of [missingDir, script]) {
    assertUsageError([itemsDir, "."], `<items-dir> is not a directory: ${JSON.stringify(itemsDir)}`);
  }
});
