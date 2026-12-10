// One Line: The Moon's Review of Earth
// Writes a single line, in the voice of the Moon reviewing Earth after
// watching it for four billion years, to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Four billion years of tides, and my one-star review: you invented telescopes just to stare back, then lit the night so I could never sleep.";

const OUT = "/output/entry.txt";

function main(): void {
  // Gate: 1-140 characters (UTF-8 characters), single line, non-blank.
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`line must be 1-140 characters, got ${chars.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (/[\x00-\x1f\x7f]/.test(LINE)) {
    throw new Error("line must not contain control characters");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT, LINE, "utf8");

  // Read-back check: re-read the file and verify it matches exactly.
  const back = readFileSync(OUT, "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: /output/entry.txt does not match the line");
  }
  const backChars = [...back];
  if (backChars.length < 1 || backChars.length > 140 || back.trim().length === 0) {
    throw new Error("read-back gate failed");
  }
  if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
    throw new Error("read-back byte length mismatch");
  }
}

main();
