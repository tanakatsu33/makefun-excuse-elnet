import * as fs from "node:fs";
import * as path from "node:path";

// The excuse, in three beats. Joined, the text must match the submitted entry exactly.
const ENTRY = [
  // 1. The confident claim.
  "I finished everything at 9:00 — ",
  // 2. The made-up technicality that makes it "true".
  "in a timezone I invented so I would be early; ",
  // 3. Blaming someone else for the missing deliverable.
  "customs is still holding the report.",
].join("");

const MAX_CODE_POINTS = 200;
// Anything a reader might treat as a line break: LF, CR, VT, FF, NEL, LS, PS.
const LINE_BREAK = /[\n\r\v\f\u0085\u2028\u2029]/u;

function validate(text: string): void {
  const length = Array.from(text).length;
  if (length < 1 || length > MAX_CODE_POINTS) {
    throw new Error(`entry must be 1-${MAX_CODE_POINTS} code points, got ${length}`);
  }
  if (LINE_BREAK.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim() === "") {
    throw new Error("entry must not be empty or whitespace-only");
  }
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
