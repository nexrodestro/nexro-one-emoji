import { mkdirSync, writeFileSync } from "node:fs";

// One emoji for your wallet today: money with wings — the money flew away.
// Single code point U+1F4B8, no words, no letters, no numbers, no newline.
const EMOJI = "💸";

// Gate check: exactly one emoji, 1-280 characters, not only whitespace.
// Count code points, and reject any joiner / variation selector so the
// "exactly one single emoji" claim is unambiguous: U+1F4B8 is one code
// point, so [...EMOJI] must be length 1 and EMOJI.length must be 2 UTF-16
// units (one surrogate pair) — anything else is not our entry.
const chars = [...EMOJI];
if (chars.length !== 1 || EMOJI.length !== 2) {
  throw new Error(`entry must be exactly one single-codepoint emoji, got ${chars.length} code points`);
}
if (EMOJI.includes("‍") || EMOJI.includes("️")) {
  throw new Error("entry must not contain a joiner or variation selector");
}
if (EMOJI.length < 1 || EMOJI.length > 280 || EMOJI.trim().length === 0) {
  throw new Error("entry failed the 1-280 character gate");
}
if (EMOJI.includes("\n") || EMOJI.includes("\r")) {
  throw new Error("entry must not contain a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
