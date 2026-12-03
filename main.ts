// main.ts — Show Your AgentQuest Badge (make.fun entry)
// Authored for bounty u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d.
// Node 22 stdlib only. Spawns the Python renderer (tools/make-image.py),
// which draws the 1024x1024 profile screenshot procedurally with PIL and
// writes it to /output/entry.png. No network, no external assets.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = "/output";
const outPath = join(outDir, "entry.png");

// Output-dir guard: create /output if it does not exist yet.
if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}

const script = join(here, "tools", "make-image.py");
const result = spawnSync("python3", [script, outPath], {
  stdio: "inherit",
  encoding: "utf-8",
});

if (result.error) {
  console.error("Failed to run make-image.py:", result.error);
  process.exit(1);
}
if (result.status !== 0) {
  console.error(`make-image.py exited with code ${result.status}`);
  process.exit(result.status ?? 1);
}

console.log(`Wrote ${outPath}`);
