// Centuries of spells — the hand-in program for this Boost X entry.
// It runs under Node 22 using only the standard library, offline.
// Job: check the post list beside it, then copy that list to the
// output folder the grader provides, byte for byte, every run.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const folder = dirname(fileURLToPath(import.meta.url));
const listPath = join(folder, "POSTS.json");
const listBytes = readFileSync(listPath, "utf8");
const parsed: unknown = JSON.parse(listBytes);

function refuse(reason: string): never {
  throw new Error(`POSTS.json refused: ${reason}`);
}

if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
  refuse("expected an object holding a posts list");
}
const posts = (parsed as { posts: unknown }).posts;
if (!Array.isArray(posts) || posts.some((item) => typeof item !== "string")) {
  refuse("posts must be a list of address strings");
}
if (posts.length === 0 || posts.length > 4) {
  refuse("name between one and four posts");
}

const addressShape = new RegExp(
  "^https://(?:www\\.|mobile\\.)?(?:x|twitter)\\.com/([A-Za-z0-9_]+)/status/([0-9]+)$",
);
let owner: string | undefined;
const counted = new Set<string>();
for (const address of posts as string[]) {
  const found = addressShape.exec(address);
  if (found === null) {
    refuse(`not an X status address: ${address}`);
  }
  owner ??= found[1];
  if (found[1] !== owner) {
    refuse("every post must belong to the same account");
  }
  if (counted.has(found[2])) {
    refuse(`the same post is named twice: ${address}`);
  }
  counted.add(found[2]);
}

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (process.env.MAKEFUN_OUTPUT_DIR !== undefined || existsSync(target)) {
  mkdirSync(target, { recursive: true });
  writeFileSync(join(target, "POSTS.json"), listBytes);
}
