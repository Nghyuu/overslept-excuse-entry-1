import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve this module's own directory via import.meta.url so the program
// behaves identically no matter which working directory it is launched from.
const moduleDir = fileURLToPath(new URL(".", import.meta.url));
void moduleDir;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set; refusing to guess an output path");
}

// The entry: one specific, concrete excuse with a twist, kept under the
// competition's 120-character ceiling.
const line =
  "My cat sat on my face at 6; I mistook her for a weighted blanket with a heartbeat and honored the warranty.";

if (line.trim().length === 0 || [...line].length > 120) {
  throw new Error("entry line must be non-blank and at most 120 characters");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Best-effort: some filesystems ignore chmod; content is unaffected.
}
