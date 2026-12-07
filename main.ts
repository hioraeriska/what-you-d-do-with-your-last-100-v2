import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inputDir;

const piePart =
  "$19 on my grandma Rosa's favorite peach pie from the ";
const bakeryPart =
  "bakery on 5th, because she turns 90 Friday and still ";
const rememberedPart = "asks if anyone remembered.";
const line = piePart + bakeryPart + rememberedPart;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
