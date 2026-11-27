import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `You read the way a lamp stays on late at night — not because anyone asked, but because the room still needs light, and someone has to hold it steady while each word finds its place. This is for that staying: for letting each sentence arrive whole, and for carrying the ones that did not win gently, like a cup of tea carried with both hands, careful not to spill a drop. Thank you for staying.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote ${[...text].length} characters to ${join(outDir, "entry.txt")}`);
