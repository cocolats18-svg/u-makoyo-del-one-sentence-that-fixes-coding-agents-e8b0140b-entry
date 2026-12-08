import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One system-prompt line that closes the verification loop: no claim of
// "done" without executed proof, quoted verbatim from the test run.
const sentence =
  "Before you call it done, run the tests, read the output, and quote the result — never describe code you have not executed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
