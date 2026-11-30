import { mkdirSync, writeFileSync } from "node:fs";

// One line of terrible advice from a microwave to its owner.
// The microwave honestly believes the bang is a doneness signal.
const TEXT =
  "I'm your microwave: cook the egg in its shell \u2014 the bang means it's done.";

// Gate (competition.yaml): /output/entry.txt must be UTF-8 text of
// 1 to 280 characters, not only white space. The entry must also be a
// single line: any newline would break the one-liner the judge reads.
if (TEXT.length < 1 || TEXT.length > 280 || TEXT.trim().length === 0) {
  throw new Error("entry fails the 1-280 character gate");
}
if (TEXT.includes("\n") || TEXT.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
