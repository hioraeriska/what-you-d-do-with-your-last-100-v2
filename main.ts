import * as fs from "node:fs";
import * as path from "node:path";

const shards = [
  "$19 on my grandma ",
  "Rosa's favorite peach ",
  "pie from the bakery ",
  "on 5th, because she ",
  "turns 90 Friday and ",
  "still asks if anyone ",
  "remembered.",
];

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(targetDir, { recursive: true });

const assembled = shards.join("");
fs.writeFileSync(path.join(targetDir, "entry.txt"), assembled + "\n");
