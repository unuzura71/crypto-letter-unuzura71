// Letter to Your Future Self: One Crypto Lesson
// Writes the letter to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// No network, no dependencies — pure Node.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const letter = `Dear future me,

Remember the night you put your last dollar in a coin you'd only just heard of, because strangers in a chat shouted and you were scared to miss out? It became 12,000 tokens and a week checking the price hourly. The money was tiny; the lesson wasn't: you were buying the feeling, not the coin. Next time the crowd shouts, ask what you actually know. If the answer is nothing, walk away. You don't need every wave — just still be standing when the tide goes out.

— Me, December 2026`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 500 characters.
if (letter.length < 1 || letter.length > 500) {
  throw new Error(`Letter is ${letter.length} characters; the gate needs 1-500.`);
}
if (letter.trim().length === 0) {
  throw new Error("Letter must not be only whitespace.");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), letter, "utf8");
console.log(`Wrote ${letter.length} characters to ${join(outDir, "entry.txt")}`);
