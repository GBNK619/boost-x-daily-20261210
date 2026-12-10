// Boost X Daily 20261210 entry runner.
// Copies POSTS.json from the repo root into the output directory.
// Node 22, standard library only.

import { copyFile, mkdir, readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = process.env.MAKEFUN_BOT_DIR
  ? resolve(process.env.MAKEFUN_BOT_DIR)
  : dirname(fileURLToPath(import.meta.url));

const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

const source = join(botDir, "POSTS.json");
const destination = join(outputDir, "POSTS.json");

await mkdir(outputDir, { recursive: true });
await copyFile(source, destination);

// Read-back validation: the file that landed in the output directory must
// parse as {"posts": [...]} holding 1 to 4 non-empty URL strings.
const raw = await readFile(destination, "utf8");
let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  throw new Error(`POSTS.json is not valid JSON: ${destination}`);
}

if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  throw new Error('POSTS.json must be an object shaped like {"posts": [...]}');
}

const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  throw new Error(
    `POSTS.json must list 1 to 4 post URLs, found ${posts.length}`,
  );
}
for (const post of posts) {
  if (typeof post !== "string" || post.trim() === "") {
    throw new Error("POSTS.json posts must be non-empty URL strings");
  }
  try {
    new URL(post);
  } catch {
    throw new Error(`POSTS.json entry is not a valid URL: ${post}`);
  }
}

console.log(`Copied POSTS.json to ${destination} (${posts.length} post URL(s))`);
