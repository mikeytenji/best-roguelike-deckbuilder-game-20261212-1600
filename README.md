# Emberlight Spire

[![make.fun](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/mikeytenji/best-roguelike-deckbuilder-game-20261212-1600/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/mikeytenji/best-roguelike-deckbuilder-game-20261212-1600/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)

A roguelike deckbuilder of flame and gale. The storm has swallowed the dawn, and
the last lantern keepers climb a spire of floating islands to snuff out the
Storm Sovereign on floor 13 - or watch their light go dark.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any static
server). No build step, no network, no external assets: every sprite, card
illustration, sound and note of music is generated in code.

1. Pick 1 of 3 keepers, each with its own starting deck, passive and relic:
   the Lantern Keeper, the Gale Cartographer, the Ember Alchemist.
2. Choose your path room by room on the branching map: battles, elites, rests,
   shops, events, treasure - and the boss at the top that ends the run.
3. In combat, spend your ENERGY (3 per turn) on cards from your hand. Every
   enemy shows its INTENT (attack, block, buff, hex, summon, charge...) and
   does exactly that when you end your turn, so plan your block.
4. After each battle, draft 1 of 3 cards. Upgrade at rest sites, remove cards
   at the shop, collect relics and potions, and build an engine that can
   survive the Sovereign's enrage.
5. Every run is seeded: the seed is shown on screen and on the end screen, and
   the same seed replays the same spire.

## Features

- 39 distinct cards (attacks, skills, powers; common / uncommon / rare), all
  with upgraded forms: multi-hit, area damage, Burn / Weak / Vulnerable,
  card draw, energy gain, exhaust, thorns, regen and persistent powers.
- 10 storm spirits, 2 elites and a final boss, each with its own intent
  pattern and tricks: summons, energy drain, shield phases, charged blows.
- 14 relics, 4 potions, gold, a shop with card removal, rest sites
  (heal or smith), branching events with real costs, treasure rooms.
- Full status system: Burn, Weak, Vulnerable, Strength, Dexterity, Frail,
  Block, Regen, Thorns - all with labeled chips in combat.
- Floating damage numbers, particles, screen shake, synthesized WebAudio
  sound effects and an ambient chime loop. Zero external files.

## Controls

- Mouse: click a card, then click its target (or drag onto an enemy).
  Non-target cards play on click. Potions are clicked in the top bar.
- Keyboard: `1`-`9` select/play a hand card, `Enter`/`Space` end turn
  (or confirm a target), `M` map hint, `D` deck view, `Esc` close/cancel,
  `R` new run on the end screen.

## Source layout

- `game/index.html` + `game/style.css` - page and dusk-sky styling.
- `game/src/data-cards.js` - the 39-card pool and the three classes.
- `game/src/data-enemies.js` - bestiary, intent patterns, encounters.
- `game/src/data-relics.js` - relics, potions and event rooms.
- `game/src/state.js` - run state, branching map generation, rewards, shop.
- `game/src/combat.js` - turn engine: energy, piles, statuses, intents.
- `game/src/render.js` - every screen as labeled, screenshot-ready HTML.
- `game/src/art.js` - all artwork as original inline SVG.
- `game/src/audio.js` - synthesized sound and music.
- `game/src/input.js` - keyboard controls.
- `game/src/main.js` - controller wiring it all together.
- `main.ts` - copies `game/` + `screenshots/` to the output directory and
  writes `dossier.json` via `vendor/makefun-game.ts`.
