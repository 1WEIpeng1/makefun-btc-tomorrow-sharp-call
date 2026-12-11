// BTC Tomorrow: The Sharpest One-Line Call
// Writes one sentence to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
// The call: BTC is pinned near $46,800 after Friday's flush to $45,620,
// with the $45,000 shelf as the last defended level and the $51,419
// realized price capping every bounce. Tomorrow is Sunday's weekly
// close, and December options dealers hedging downside into it break
// that shelf instead of defending it. No bounce, one number, one reason.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "BTC closes tomorrow at $44,860, no bounce, the $45,000 shelf Friday defended at $45,620 cracks as December options dealers hedge into Sunday's weekly close.";

// Gate guard: one sentence, 1-160 chars (this line: 156), 18-28 words
// (this line: 24), not only whitespace, no links, no doubled spaces,
// no hedge words.
const line = LINE.trim().replace(/\s+/g, " ");
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length ${line.length} outside gate 1-160`);
}
if (/\r|\n/.test(line)) {
  throw new Error("entry must be a single line");
}
if (!/\S/.test(line)) {
  throw new Error("entry must not be only whitespace");
}
if (/https?:\/\//.test(line)) {
  throw new Error("entry must not contain a link");
}
if (/  /.test(line)) {
  throw new Error("entry must not contain doubled spaces");
}
// One sentence only: a single full stop, at the very end. The dollar
// figures carry commas, never decimals, so no stray period can hide.
if ((line.match(/\./g) ?? []).length !== 1 || !line.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}
// Conviction, no hedging: the strategist brief punishes a call that
// covers both outcomes, so hedge words fail the build.
if (/\b(maybe|might|could|possibly|perhaps|if)\b/i.test(line)) {
  throw new Error("entry must not hedge");
}
const words = line.split(" ").filter(Boolean);
if (words.length < 18 || words.length > 28) {
  throw new Error(`entry word count ${words.length} outside 18-28`);
}
// The call has to stay specific: the exact close, the broken shelf,
// Friday's defended low, and the options-hedging catalyst into
// Sunday's weekly close must all survive.
for (const detail of [
  "closes tomorrow at $44,860",
  "no bounce",
  "$45,000 shelf",
  "$45,620",
  "December options dealers hedge",
  "Sunday's weekly close",
]) {
  if (!line.includes(detail)) {
    throw new Error(`entry lost its specific detail: ${detail}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
