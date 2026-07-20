import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const entryPath = new URL("../index.html", import.meta.url);

test("the Vercel root has a complete HTML entry point", async () => {
  const html = await readFile(entryPath, "utf8");

  assert.match(html, /^<!DOCTYPE html>/i);
  assert.match(html, /<meta name="viewport"/i);
  assert.match(html, /<main id="main">/i);
  assert.match(html, /<\/html>\s*$/i);
});
