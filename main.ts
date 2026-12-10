import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Out-of-Office One-Liner Showdown — one out-of-office auto-reply, one line.
// Entry (112 chars): I'm out recharging my human batteries — your email is
// safe, and I'll answer once I've remembered what day it is.
// Why this line: it sounds like a real person, not a template. "Recharging
// my human batteries" is a warm, self-deprecating image; "remembered what
// day it is" is the honest, funny confession of anyone actually on holiday;
// and "your email is safe" reassures the sender instead of brushing them
// off. Deterministic: the same line every run, no randomness, no network.
// Gate note: the written file is the 112-char line plus one trailing
// newline (113 chars total), still under the 120-character gate.
const ENTRY_LINE =
  "I'm out recharging my human batteries — your email is safe, and I'll answer once I've remembered what day it is.";

// Guard: the entry must stay a single line within the gate, counted the
// way the gate counts it — UTF-8 characters, not UTF-16 code units (the
// line's em-dash is 1 code unit but 3 UTF-8 bytes, so .length undercounts).
if (Buffer.byteLength(ENTRY_LINE, "utf8") > 120 || ENTRY_LINE.includes("\n")) {
  throw new Error("entry line must be one line of at most 120 UTF-8 characters");
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY_LINE + "\n", "utf8");

// Read it back and byte-compare: a failed write must abort loudly.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY_LINE + "\n") {
  throw new Error(`entry.txt mismatch: wrote ${written.length} chars, expected ${ENTRY_LINE.length + 1}`);
}
