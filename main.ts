// Entry program for news-image-20261129 (Luis, @luis-00004).
// Copies the pre-rendered front page (entry.png, 1024x1024, under 1 MiB)
// to the grader's output directory. Node 22, standard library only.
// Deterministic: no network, no randomness, no timestamps, no clock.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SRC = new URL("./entry.png", import.meta.url);
const DEST = join(OUT_DIR, "entry.png");
const MAX_BYTES = 1024 * 1024;
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

if (!existsSync(SRC)) {
  console.error("entry.png is missing next to main.ts");
  process.exit(1);
}
const size = statSync(SRC).size;
if (size > MAX_BYTES) {
  console.error(`entry.png is ${size} bytes, over the 1 MiB cap`);
  process.exit(1);
}
if (!readFileSync(SRC).subarray(0, 8).equals(PNG_MAGIC)) {
  console.error("entry.png is not a PNG (bad signature)");
  process.exit(1);
}
mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SRC, DEST);
console.log(`copied entry.png (${size} bytes) to ${DEST}`);
