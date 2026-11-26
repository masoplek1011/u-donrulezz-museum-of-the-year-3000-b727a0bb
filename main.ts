// Museum of the Year 3000 — make.fun entry.
// Writes one museum-label line, exactly as below, to entry.txt.
// Deterministic: same input, same output, every run. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "Elevator door-close button, c. 2025. Passengers pressed it 4.3 times per ride, certain it hurried the doors. It did not.";

function fail(message: string): never {
  process.stderr.write(`error: ${message}\n`);
  process.exit(1);
}

if (LABEL.length < 1 || LABEL.length > 200) {
  fail(`label must be 1-200 characters, got ${LABEL.length}`);
}
if (LABEL.trim().length === 0) {
  fail("label must not be blank");
}
if (LABEL.includes("\n") || LABEL.includes("\r")) {
  fail("label must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LABEL, "utf8");
