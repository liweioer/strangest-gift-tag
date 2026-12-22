// Strangest gift tag entry for make.fun.
// Writes one fictional Christmas gift tag to the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The tag reframes an ordinary gift: the sender is the smoke alarm
// Dad disabled years ago, and the present is its revenge.
const tag =
  "To: Dad. From: the smoke alarm you 'fixed' in 2019. It's a fire extinguisher. Merry Christmas, arsonist.";

if (tag.length < 1 || tag.length > 120 || tag.includes("\n")) {
  throw new Error("gift tag must be one line of 1 to 120 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), tag + "\n", "utf8");
