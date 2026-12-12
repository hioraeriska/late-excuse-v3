const excuse =
  "My sprinkler Dennis flooded Mrs. Park's roses at 6:12, testified I ordered it, and the HOA made me his parole officer.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function checkGate(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`entry must be 1-120 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (Buffer.byteLength(line, "utf8") !== line.length) {
    throw new Error("entry must be plain ASCII so chars equal bytes");
  }
}

function main(): void {
  checkGate(excuse);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
}

main();
