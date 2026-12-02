import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest one-line programmer horoscope: a real forecast until the
// last few words, when the on-call truth lands.
const LINE =
  "Your stars promise a quiet on-call week, a deploy with zero rollbacks, and a bug that only appears the moment you tell someone it is fixed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Gate: the entry must be 1-159 characters of UTF-8 text, not only whitespace.
if (LINE.length < 1 || LINE.length > 159 || !LINE.trim()) {
  throw new Error(`line fails the gate at ${LINE.length} chars`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${LINE.length} chars)`);
