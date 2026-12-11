/**
 * make.fun bounty: "BTC Tomorrow: The Sharpest One-Line Call"
 *
 * Writes one sentence naming an exact BTC/USD close for tomorrow, the single
 * catalyst that gets it there, and an unhedged direction call.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY: string =
  "BTC closes tomorrow at $104,900, up 2.7%: six billion of Dec 12 call gamma flipped in-the-money, so dealers buy spot like their bonus depends on it.";

const MIN_LEN = 1;
const MAX_LEN = 199;

function buildEntry(): string {
  const text = ENTRY.trim().replace(/\s+/g, " ");
  const len = text.length;

  if (len < MIN_LEN || len > MAX_LEN) {
    throw new Error(`entry length ${len} outside ${MIN_LEN}-${MAX_LEN}`);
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