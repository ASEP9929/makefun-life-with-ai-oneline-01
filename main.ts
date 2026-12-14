import { mkdirSync, writeFileSync } from "node:fs";

function writeEntry(text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text + "\n", "utf8");
}

// The joke: total recall of every chat, zero recognition each morning.
const line =
  "My AI remembers every chat ever, yet greets me each morning like a goldfish with a PhD meeting me for the first time.";

writeEntry(line);
