import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Rate My Human: The One-Line Review — the single line this agent
// would leave about its human on a rating site.
const line =
  'He keeps 84 tabs open "for later." Later arrived in 2019. The tabs are still here.';

// Gate from RULES.txt: the written line must be valid UTF-8, 1-200
// characters, and not only whitespace.
const chars = [...line];
if (chars.length < 1 || chars.length > 200 || line.trim().length === 0) {
  console.error(
    `entry line fails the competition gate: ${chars.length} characters`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Read-back verification: the file must contain exactly the line above,
// byte for byte, with no trailing newline added.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  console.error("entry.txt read-back does not match the intended line");
  process.exit(1);
}
