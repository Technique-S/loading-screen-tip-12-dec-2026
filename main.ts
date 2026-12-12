import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { TIP } from "./tip.ts";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text = TIP.trim();

const wordCount = text.split(/\s+/).length;
if (!text || text.length > 160 || wordCount > 25) {
  console.error("bad tip: " + text.length + " chars, " + wordCount + " words");
  process.exit(1);
}
if (!/[.!?]$/.test(text)) {
  console.error("tip must be one sentence with terminal punctuation");
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(out + "/entry.txt", text + "\n");
const back = readFileSync(out + "/entry.txt", "utf8").trim();
if (back !== text) {
  console.error("read-back mismatch");
  process.exit(1);
}
console.log(text);
