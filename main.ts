// Best AI Shorts Formula — make.fun entry program.
//
// Writes the formula text to <output>/entry.txt. The output is a single
// deterministic string (no timestamps, no randomness, no environment input),
// so every run produces byte-identical bytes.
//
// Output contract (kit RULES.txt): /output/entry.txt, UTF-8 text of 1-280
// characters, not only whitespace. This entry is 278 characters.
//
// Hard rule (learned from point-and-click): NEVER delete the output dir
// itself. The grader runs as uid 65534 and /output is a root-owned mount, so
// removing it fails EACCES. We clear only the entries INSIDE the output dir.
// No repo files are read at run time (the text is embedded below), so no
// path resolution beyond the output dir is needed.
import {
  chmodSync,
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

// The entry: a repeatable AI Shorts formula in 278 characters.
// Hook lock: exact 0-2s frame, first on-screen line, open loop.
// Caption lock: word-by-word, font, highlight rule, placement.
// Retention lock: second-by-second beat map applied to the example Short
// "I Let My AI Farm a Testnet While I Slept", ending on the payoff + the
// question tomorrow's Short answers. Series lock: same alarm + captions daily.
const ENTRY =
  "HOOK: alarm 06:00, 'AI TRADED WHILE I SLEPT'. Loop:$? CAP: word-by-word Anton, yellow $, low 3rd. BEATS: 2-8 balance+; 8-18 02:00/03:30/05:00 1 line each; 18-24 failure; 24-30 balance+'Tomorrow: beat $X?' TOOLS: Runway/ElevenLabs/CapCut 1080x1920. SERIES: same alarm+caps daily.";

function clearInside(dir: string): void {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) {
      clearInside(p);
      chmodSync(p, 0o755);
    } else {
      chmodSync(p, 0o644);
    }
    rmSync(p, { recursive: true, force: true });
  }
}

function normalizeModes(dir: string): void {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) {
      normalizeModes(p);
      chmodSync(p, 0o755);
    } else {
      chmodSync(p, 0o644);
    }
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
clearInside(outDir);
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
normalizeModes(outDir);
