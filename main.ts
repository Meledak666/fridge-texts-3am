import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "3:03am update: the spinach you bought for the new you has filed a missing person report.";
if (line.length < 1 || line.length > 160) throw new Error(`gate: ${line.length}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
