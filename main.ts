// Emberlight Spire v2 (DAWN edition) - hand-in program (Node 22,
// standard library only). The game is a 56-card roguelike deckbuilder:
// 3 keepers, 15-floor lane map, Poison/Frost/Retain/Combo combat,
// 21 relics, Ascension difficulty and a graded victory screen.
// Copies the static game (game/) and its four screenshots
// (01-title, 02-combat, 03-map, 04-victory) into the output directory
// and writes dossier.json there with the vendored make.fun library,
// exactly as the competition requires. MAKEFUN_OUTPUT_DIR stands in
// for /output when running locally:  MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";
import type { DossierCaps } from "./vendor/makefun-game.ts";

const repoDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoDir, "game"), join(outputDir, "game"), { recursive: true });
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
if (existsSync(join(repoDir, "screenshots"))) {
  cpSync(join(repoDir, "screenshots"), join(outputDir, "screenshots"), { recursive: true });
}

// The scorer's caps: 160 KiB of source text in the dossier, at most 4
// screenshots of 256 KiB, and the game tree limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(outputDir, "dossier.json"), buildDossier(outputDir, caps));
console.log("Emberlight Spire v2: game, 4 screenshots and dossier.json written to " + outputDir);
