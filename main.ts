import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One emoji for your wallet today: a drop of blood.
// Bitcoin crashed ~13% on 3 Dec 2026 (from ~$59,600 to ~$52,500,
// intraday low near $50,700) — the wallet is not mooning, it is bleeding.
// Exactly one emoji plus a trailing newline, nothing else.
// Deterministic: every run writes the same bytes.
const EMOJI = "🩸";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${EMOJI}\n`, { encoding: "utf8" });
