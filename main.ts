import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const ENTRY = "ETH closes tomorrow higher near $1,490: spot ETF inflows resume after the soft CPI print and shorts cover above $1,445; wrong below $1,398.";

function validate(s: string): void {
  if (!s.trim()) throw new Error("empty");
  if (s.length < 1 || s.length > 240) throw new Error("length 1-240");
  if (!/\bETH\b/.test(s)) throw new Error("must name ETH");
  if (!/\bhigher\b|\blower\b/.test(s)) throw new Error("must state direction");
  if (!/ETF inflows/.test(s)) throw new Error("must name catalyst");
  if (!/wrong below \$1,398/.test(s)) throw new Error("must pin exact invalidation");
  const sentences = s.trim().split(/[.!?]+/).filter(Boolean);
  if (sentences.length < 1 || sentences.length > 2) throw new Error("one or two sentences");
  if (/\bmaybe\b|\bpossibly\b|\bcould go either\b/i.test(s)) throw new Error("hedged call");
}

function selfTest(): void {
  const bad = ["", "   ", "x".repeat(241), "BTC goes up maybe.", "ETH higher.", "ETH higher near $1,490 with no invalidation.", "ETH higher: ETF inflows resume; wrong below $1,400."];
  for (const b of bad) {
    let threw = false;
    try { validate(b); } catch { threw = true; }
    if (!threw) throw new Error("selfTest failed: " + JSON.stringify(b));
  }
  validate(ENTRY);
}

selfTest();
validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = outDir + "/entry.txt";
writeFileSync(outPath, ENTRY, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
console.log(ENTRY);
console.log(`chars=${ENTRY.length} bytes=${Buffer.byteLength(ENTRY, "utf8")}`);
