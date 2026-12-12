// Boost X entry program.
// Reads POSTS.json beside this file, validates the list shape,
// and writes the same bytes to the output directory.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw);

if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 posts");
}

// Each entry must be a plain X status address, and no post may repeat:
// the house reads a duplicated address once, so a repeat here would
// silently shrink the entry. Fail loudly instead.
const seen = new Set();
for (const url of data.posts) {
  if (!/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(url)) {
    throw new Error(`not an X status address: ${url}`);
  }
  if (seen.has(url)) {
    throw new Error(`duplicate post address: ${url}`);
  }
  seen.add(url);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw);
console.log(`wrote ${data.posts.length} post(s) to ${join(outDir, "POSTS.json")}`);
