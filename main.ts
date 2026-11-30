import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I formatted the shared drive at 4:38 PM. Recovery starts Monday, 09:00 sharp. Until then I have labelled the empty folder 'team memories'.";

if (entry.length < 1 || entry.length > 160 || entry.trim().length === 0) {
  throw new Error(`entry length ${entry.length} outside gate 1-160`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} chars`);
