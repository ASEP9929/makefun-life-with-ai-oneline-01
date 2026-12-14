import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Paste my AI assistant a 300-page novel: it knows every character. Mention yesterday's file: goldfish with a PhD.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
