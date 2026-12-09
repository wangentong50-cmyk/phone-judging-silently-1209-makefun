// The Funniest Thing Your Phone Would Say — make.fun entry.
// Angle: the phone has receipts — a 3:47 a.m. search about sleeping
// better at full brightness — and finally stops judging silently.
// Writes one line (1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `I've watched you Google 'how to sleep better' at 3:47 a.m. with my brightness at 100%, so no, I won't be judging you silently anymore.`;

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-200`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
console.log(`Gate check passed: ${LINE.length} chars.`);
// Structure: phone's own voice, exact time, judging punchline last.
if (!LINE.startsWith("I've watched you") || !LINE.endsWith("anymore.")) {
  throw new Error("phone line lost its voice or its punchline");
}
console.log("Structure check passed: phone speaks, punchline last.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
