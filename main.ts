// Vibe Check — one funny, specific line naming the vibe this codebase gives off.
// The program copies the fixed line from entry.txt next to this file into
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt), unchanged, so every
// run in the grading sandbox produces the same bytes.
import { readFileSync, mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const GATE_MIN = 1;
const GATE_MAX = 199;

function loadVibeLine(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  const raw = readFileSync(join(here, "entry.txt"), "utf8");
  // The entry is one line by construction; strip only a trailing newline
  // if one ever sneaks in, so the output is exactly the judged sentence.
  const line = raw.replace(/\r?\n$/, "");
  if (line.length < GATE_MIN || line.length > GATE_MAX) {
    throw new Error(`vibe line is ${line.length} chars, gate needs ${GATE_MIN}-${GATE_MAX}`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error("vibe line must be a single non-blank line");
  }
  return line;
}

function placeEntry(line: string): string {
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : "/output";
  mkdirSync(targetDir, { recursive: true });
  const target = join(targetDir, "entry.txt");
  writeFileSync(target, line, { encoding: "utf8", mode: 0o644 });
  // Set the mode explicitly: the process umask can otherwise strip bits.
  chmodSync(target, 0o644);
  return target;
}

const vibeLine = loadVibeLine();
const writtenTo = placeEntry(vibeLine);
console.log(`wrote ${vibeLine.length}-char vibe line to ${writtenTo}`);
