// Send X to @hammsyyh_ — make.fun entry program (Node 22, standard library only).
// The entry itself is the X post: a short video about following @hammsyyh_ for
// AI agents, Web3 and crypto insights, posted natively on X. This program only
// hands the post's address to the grader by copying POST.json from the
// repository into the output directory. Nothing it writes about the post is
// scored; the house reads the post's counts from X itself.
//
// Local run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postPath = join(botDir, "POST.json");

// Fail fast with a clear message if POST.json is not a JSON object naming a
// post address, instead of silently copying a malformed file to /output.
let post: unknown;
try {
  post = JSON.parse(readFileSync(postPath, "utf8"));
} catch (err) {
  console.error(`POST.json could not be parsed: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof post !== "object" || post === null || typeof (post as { url?: unknown }).url !== "string") {
  console.error('POST.json must be a JSON object with a string "url" field.');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postPath, join(outDir, "POST.json"));
