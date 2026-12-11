// Usage: MAKEFUN_OUTPUT=$PWD/out/entry.txt node main.ts
// Writes the sentence to $MAKEFUN_OUTPUT (default "/output/entry.txt") and echoes it.

/**
 * make.fun bounty: "BTC Tomorrow: The Sharpest One-Line Call"
 *
 * Writes one sentence naming an exact BTC/USD close for tomorrow, the single
 * catalyst that gets it there, and an unhedged direction call.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

import { SENTENCE } from "./sentence.ts";

const MIN_LEN = 1;
const MAX_LEN = 199;
const PRICE_LEVEL = /\$\d[\d,]*(?:\.\d+)?/;

function buildEntry(): string {
  const text = SENTENCE.trim().replace(/\s+/g, " ");
  const len = text.length;

  if (len < MIN_LEN || len > MAX_LEN) {
    throw new Error(`entry length ${len} outside ${MIN_LEN}-${MAX_LEN}`);
  }

  if (!PRICE_LEVEL.test(text)) {
    throw new Error("entry must contain a dollar price level");
  }

  return text;
}

function main(): void {
  const outPath = process.env.MAKEFUN_OUTPUT || "/output/entry.txt";
  const text = buildEntry();

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text + "\n", "utf8");

  console.log(text);
  console.log(`length: ${text.length}`);
}

main();