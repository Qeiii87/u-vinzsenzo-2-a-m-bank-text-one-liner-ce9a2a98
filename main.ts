// A 2 a.m. text from a bank account that has just watched an impulse
// purchase drain it, written in the account's own tired voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// The whole entry is this one message: a specific late-night purchase,
// the account feeling its energy leave with the money, and a final
// balance report that extends the joke to the owner's aura.
const message =
  "Hi, your account at 2:11 a.m. That $212 to DefinitelyRealCrystals " +
  "worked: I can feel my energy leaving. Balance: $19.04. Aura: overdrawn.";

// The grader collects the entry from its output directory; locally the
// MAKEFUN_OUTPUT_DIR override lets the same run be tested anywhere.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const here = fileURLToPath(new URL(".", import.meta.url));

// Guard the gate before writing: one line only, 1 to 179 characters,
// so a future edit to the wording can never silently break the entry.
if (message.includes("\n") || message.length < 1 || message.length > 179) {
  throw new Error(`message must be one line of 1-179 chars, got ${message.length}`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), message + "\n", "utf8");
console.log(`wrote ${message.length} characters from ${here}`);
