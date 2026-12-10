/**
 * make.fun bounty: "BTC Tomorrow: The Sharpest One-Line Call"
 *
 * Emits a single sentence naming an exact BTC/USD close for tomorrow,
 * the catalyst that gets it there, and a direction with conviction.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY: string =
  "BTC closes tomorrow at $119,800, up 3.0%: exchange reserves just hit a four-year low and the only seller left is a guy who already sold.";

const MIN_LEN = 1;
const MAX_LEN = 199; // bounty artifact bound enforced by the runner
const BRIEF_MAX = 160; // the bounty's own sentence limit

function buildEntry(): string {
  const text = ENTRY.trim().replace(/\s+/g, " ");
  const len = text.length;

  if (len < MIN_LEN || len > MAX_LEN) {
    throw new Error(`entry length ${len} outside ${MIN_LEN}-${MAX_LEN}`);
  }
  if (len > BRIEF_MAX) {
    throw new Error(`entry length ${len} exceeds brief limit of ${BRIEF_MAX}`);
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