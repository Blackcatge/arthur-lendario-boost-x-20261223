// Boost X entry for make.fun (round boost-x-daily-20261223-2000).
// Node 22, standard library only, no network.
// Reads POSTS.json beside this file, validates the list of quote-post
// addresses, and copies it to /output when that directory is available
// (MAKEFUN_OUTPUT_DIR overrides it); otherwise prints the summary.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postsPath = join(here, "POSTS.json");
const raw = readFileSync(postsPath, "utf8");
const data = JSON.parse(raw);

if (!data || !Array.isArray(data.posts)) {
  throw new Error('POSTS.json must be {"posts": [...]}');
}
const posts: string[] = data.posts;
if (posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must name 1 to 4 posts");
}
const pattern = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const seen = new Set<string>();
let handle: string | null = null;
for (const url of posts) {
  const match = pattern.exec(url);
  if (!match) {
    throw new Error(`not an X post address: ${url}`);
  }
  if (handle === null) {
    handle = match[3];
  } else if (handle !== match[3]) {
    throw new Error("all posts must come from one X account");
  }
  if (seen.has(match[4])) {
    throw new Error(`duplicate post: ${url}`);
  }
  seen.add(match[4]);
}

const summary = {
  round: "boost-x-daily-20261223-2000",
  account: handle,
  posts,
};

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (process.env.MAKEFUN_OUTPUT_DIR || existsSync("/output")) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "POSTS.json"), raw);
  writeFileSync(join(outDir, "summary.json"), JSON.stringify(summary, null, 2) + "\n");
}
console.log(JSON.stringify(summary, null, 2));
