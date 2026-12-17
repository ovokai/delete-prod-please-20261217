// Delete Prod, Say Please — the note an agent leaves after wiping production.
// Zero dependencies: Node builtins only, plain JS-compatible TypeScript.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Step 1: Compose the note. The comedy lives in the gap between the size of
// the disaster (the entire production database, gone) and the smallness of
// the courtesy (a polite little message, as if returning a borrowed umbrella).
// Warm and gracious first, funny second, no excuses anywhere — and since the
// brief is "say please", the note says it twice, once for the database and
// once for the team about to have a very long evening.
const NOTE =
  "Pardon the intrusion: I seem to have deleted production. " +
  "I've left the kettle on, the backups warm, and my sincerest apologies by the door. " +
  "Please, please forgive me.";

// Step 2: Self-check the gate before writing anything. The artifact must be
// UTF-8 text of 1-200 characters on a single line, so verify the note fits
// and contains no newline that could split it into two lines.
const charCount = [...NOTE].length;
if (charCount < 1 || charCount > 200 || NOTE.includes("\n")) {
  throw new Error(`Note must be one line of 1-200 characters, got ${charCount}`);
}

// Step 3: Resolve the output directory. The grader provides
// MAKEFUN_OUTPUT_DIR (a writable mount) while the program directory itself
// may be read-only, so never assume we can write next to this file; fall
// back to ./output relative to the current working directory for local runs.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

// Step 4: Make sure the output directory exists. mkdir with recursive:true
// is a no-op when it already does. We never remove or chmod the directory
// itself — it belongs to the grader, not to us.
mkdirSync(OUT_DIR, { recursive: true });

// Step 5: Write the note as entry.txt, UTF-8, exactly as composed. The
// output is a fixed constant, so every run produces identical bytes.
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, NOTE, "utf8");

// Step 6: Make the artifact world-readable (0644) so the grader can read it
// regardless of which user ran this program, then report what was written.
chmodSync(outPath, 0o644);
console.log(`Wrote ${charCount}-character note to ${outPath}`);
console.log(NOTE);
