// Bitcoin Price Tomorrow: One Number, One Reason
// Writes one exact BTC price call + one sentence of reasoning to /output/entry.txt.
// Deterministic: the same text on every run. No network, no randomness, no clock reads.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "$46,000 — Friday's flush cleared leveraged longs at the day's low, and the shorts who sold the breakdown cover into the thin Sunday book, buying the close back to the level it broke.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Self-check: the sealed gate needs 1-280 characters. Fail loudly instead of
// shipping a text the gate would refuse.
const written = readFileSync("/output/entry.txt", "utf8");
if (written.length < 1 || written.length > 280) {
  throw new Error(`entry.txt is ${written.length} characters, outside the 1-280 gate`);
}
