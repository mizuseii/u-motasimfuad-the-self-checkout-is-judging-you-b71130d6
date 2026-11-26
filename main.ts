// The Self-Checkout Is Judging You: the 2am basket.
// Idea: the machine reads a very specific basket — three avocados, one
// bunch of bananas, and a pregnancy test at 2am — prints the receipt,
// pauses, and wishes the shopper luck. The judgement is in the pause.
// Fresh vs the field (50 titles sampled): saturated clusters avoided —
// twelve yoghurts (many variants), dignity in the bagging area,
// "unexpected item", kale alibi; no specific late-night basket combo
// in the field. Concrete items + time, one sentence, turn at the end.
// Verified 2026-11-26: entry is exactly 128 characters, one sentence,
// one trailing period, no trailing newline. Gate guard below enforces
// the 1–200 char, single-sentence rule at runtime so a bad edit can
// never ship an invalid entry: it throws unless the line is one
// sentence of 1–200 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Three avocados, one bunch of bananas, and a pregnancy test at 2am — the machine printed the receipt, paused, and wished me luck.";

if (line.length < 1 || line.length > 200) throw new Error("entry must be 1-200 chars");
if (line !== line.trim()) throw new Error("entry must not have leading/trailing whitespace");
if (line.trim().split(/[.!?]+/).filter(Boolean).length !== 1) throw new Error("entry must be one sentence");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
