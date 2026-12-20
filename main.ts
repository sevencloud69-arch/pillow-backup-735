// PILLOW BACKUP AT 7:35 — the alarm clock texts for help after snooze five.
// Mock-judge winner of 5 original candidates (drafts-mockjudge-20261220b.md):
// fifth snooze stated up front, a concrete 7:35, and the pillow as the only
// authority the owner still obeys. 123 of 139 gate characters, one line.
// Writes to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally). No trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Fifth snooze at 7:35, and I've started texting your pillow for backup, " +
  "since it's the only one here you actually listen to.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to entry.txt`);
