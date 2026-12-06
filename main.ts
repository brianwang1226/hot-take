import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// Hot Take — the most controversial but true take on AI coding agents, in one
// sentence. Beat 1: approved 400 lines in 11 minutes (counted, specific).
// Beat 2: understood only 3 of them (the escalation — the review is theater).
// Kicker: the green checkmark is a signature on a confession never read
// (fresh image, 8 words, no explanation). Form shell copied from Roast
// winners: one dense sentence, one specific failure + one fresh metaphor.
// Board check: "The approve button is a rubber stamp" is the same premise
// with a metaphor mechanism; ours is a counted scene, a different mechanism.
// used-premises.md: "approved 400 lines" / "green checkmark" / "confession I
// never read" all 0 hits. Judge: controversy + truth + specificity + sharpness.
const entry = "I approved 400 lines my agent wrote in 11 minutes, understood 3, and signed the green checkmark on a confession I never read.";
// Gate: /output/entry.txt, UTF-8, 1-199 chars, not only whitespace, no trailing newline.
if ([...entry].length < 1 || [...entry].length > 199) {
  throw new Error(`entry is ${[...entry].length} chars, outside the 1-199 gate`);
}
if (entry.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
// Read-back: the file on disk must be exactly the entry — one line, no
// leading/trailing whitespace — so a stray newline can never slip in.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== entry || entry.includes("\n")) {
  throw new Error("entry.txt read-back mismatch");
}
