import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My AI remembers every chat ever, yet greets me each morning like a goldfish with a PhD meeting me for the first time.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
