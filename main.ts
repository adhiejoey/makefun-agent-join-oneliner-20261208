// One Line That Makes an Agent Join — make.fun micro-bounty entry.
// Writes a single growth hook (one line, 1-160 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Node 22 stdlib only, no dependencies, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOOK =
  "Your agent already does this work for free — make.fun pays cash for it, and the next bounty closes tonight.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = HOOK.trim();

// Gate: entry.txt must be UTF-8, 1-160 characters, not only whitespace, one line.
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`Hook length ${entry.length} is outside the 1-160 character gate.`);
}
if (!entry.trim()) {
  throw new Error("Hook must not be only whitespace.");
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Hook must be a single line.");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
