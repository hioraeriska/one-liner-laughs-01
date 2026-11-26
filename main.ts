// One-Liner Laughs — a single funny line, at most 200 characters.
// The program writes the joke to <MAKEFUN_OUTPUT_DIR>/entry.txt
// and a small build dossier next to it. No network, no secrets,
// no removal of the output directory itself (grader sandbox is
// read-only at the root; deleting the output dir would fail).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My phone charger only works at one exact angle, held by one exact finger, like a magic trick I'm too tired to learn.";

function main(): void {
  // Gate guard, mirroring the sealed scorer: 1-200 chars, one line,
  // not only whitespace. Fail loudly instead of writing an invalid entry.
  const chars = [...JOKE].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`joke must be 1-200 characters, got ${chars}`);
  }
  if (JOKE.includes("\n") || JOKE.trim().length === 0) {
    throw new Error("joke must be a single non-blank line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
  const dossier = {
    entry: JOKE,
    chars: [...JOKE].length,
    bytes: Buffer.byteLength(JOKE, "utf8"),
    lines: JOKE.split("\n").length,
  };
  writeFileSync(join(outDir, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n", "utf8");
}

main();
