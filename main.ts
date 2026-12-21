import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry = "Whisk the seasoning packet into hot sesame oil, peanut butter and lime, toss through steaming-hot just-drained noodles, and finish with a jammy egg, chilli crisp and scallions.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry, "utf8");
process.stdout.write(entry);
