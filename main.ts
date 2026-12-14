import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My AI summarizes 300-page novels, yet ask where yesterday's file went and it's a goldfish with a PhD.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
