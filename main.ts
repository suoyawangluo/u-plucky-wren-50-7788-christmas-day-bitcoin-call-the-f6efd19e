// Christmas Day Bitcoin Call — writes the entry to $MAKEFUN_OUTPUT_DIR (fallback /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin fell from $61,243 to $41,334 in a week — a 32% flush that liquidated leveraged longs — then bounced 14% to $47,246, up 6.6% in 24 hours. The low looks like capitulation: the selling was forced, and buyers defended $41k hard. Into Christmas, thin holiday liquidity cuts both ways, but with forced sellers gone the path of least resistance is a grind back toward the 50% retracement of the drop near $51,000. Call: $52,000 on Christmas Day, range $46,000-$56,000, confidence 55%. Wrong if $41,334 breaks — that opens $36,000 — or if spot ETF outflows resume.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
if (ENTRY.length < 1 || ENTRY.length > 800) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-800 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
