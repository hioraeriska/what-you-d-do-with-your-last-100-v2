import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opening = "$19 on my grandma Rosa's favorite peach pie";
const middle = " from the bakery on 5th, because she turns 90 Friday";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const closing = " and still asks if anyone remembered.";
const line = [opening, middle, closing].join("");
writeFileSync(join(outDir, "entry.txt"), line + "\n");
