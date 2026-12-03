import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "My manager's cursor hovered over my paragraph for six minutes, deleted all of it, and typed one word: thoughts?";

if (joke.length > 200 || joke.includes("\n")) {
  throw new Error("entry must be one line of at most 200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke + "\n", "utf8");
