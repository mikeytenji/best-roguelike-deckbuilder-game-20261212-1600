# Emberlight Spire

[![make.fun](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/mikeytenji/best-roguelike-deckbuilder-game-20261212-1600/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/mikeytenji/best-roguelike-deckbuilder-game-20261212-1600/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)

A roguelike deckbuilder of flame and gale - DAWN edition. The storm has
swallowed the dawn, and the last lantern keepers climb a bright spire of
floating islands to snuff out the Storm Sovereign on floor 15 - or watch
their light go dark. Title poster, clean lane map, dense intent combat and
a graded victory screen: every screen reads at a glance.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any static
server). No build step, no network, no external assets: every sprite, card
illustration, sound and note of music is generated in code.

1. Pick 1 of 3 keepers, each with its own starting deck, passive and relic:
   the Lantern Keeper, the Gale Cartographer, the Ember Alchemist. Choose a
   difficulty too: DAWN or Ascension 1-3 (tougher enemies, bigger score).
2. Choose your path room by room on the clean lane map (15 floors, left to
   right): battles, elites, rests, shops, events, treasure - and the boss
   at the far right that ends the run.
3. In combat, spend your ENERGY (3 per turn) on cards from your hand. Every
   enemy shows its INTENT with numbers (ATTACK 8, BLOCK +13...) and does
   exactly that when you end your turn, so plan your block. Chain cards for
   a COMBO counter, stack Poison and Frost, and hold Retain cards for the
   perfect turn.
4. After each battle, draft 1 of 3 cards. Upgrade at rest sites, remove cards
   at the shop, collect relics and potions, and build an engine that can
   survive the Sovereign's enrage.
5. Every run is seeded: the seed is shown on screen and on the victory
   screen (score, S/A/B/C grade, full run statistics), and the same seed
   replays the same spire.

## Features

- 56 distinct cards (attacks, skills, powers; common / uncommon / rare), all
  with upgraded forms: multi-hit, area damage, Burn / Poison / Frost /
  Weak / Vulnerable, Retain, Combo scaling, card draw, energy gain,
  exhaust, thorns, regen and persistent powers.
- 13 storm spirits, 3 elites (Tempest Abbot, Mirror Marauder, Gale Dragon)
  and a final boss, each with its own intent pattern and tricks: summons,
  energy drain, shield phases, charged blows.
- 21 relics, 6 potions, gold, a shop with card removal, rest sites
  (heal or smith), 7 branching events with real costs, treasure rooms.
- Full status system: Burn, Poison (never decays), Frost (blunts attacks),
  Weak, Vulnerable, Strength, Dexterity, Frail, Block, Regen, Thorns -
  all with labeled chips in combat, plus a live COMBO counter.
- Bright dawn art direction: peach/gold/teal skies, detailed floating
  islands, shaded outlined sprites with accessories and expressions,
  floating damage numbers, particles, screen shake, synthesized WebAudio
  sound effects and an ambient chime loop. Zero external files.

## Controls

- Mouse: click a card, then click its target (or drag onto an enemy).
  Non-target cards play on click. Potions are clicked in the top bar.
- Keyboard: `1`-`9` select/play a hand card, `Enter`/`Space` end turn
  (or confirm a target), `M` map hint, `D` deck view, `Esc` close/cancel,
  `R` new run on the end screen.

## Source layout

- `game/index.html` + `game/style.css` - page and bright dawn styling.
- `game/src/data-cards.js` - the 56-card pool and the three classes.
- `game/src/data-enemies.js` - bestiary, intent patterns, encounters.
- `game/src/data-relics.js` - relics, potions and event rooms.
- `game/src/state.js` - run state, clean lane map, Ascension, rewards, shop.
- `game/src/combat.js` - turn engine: energy, piles, statuses, intents.
- `game/src/render.js` - title poster, map, combat, victory screen HTML.
- `game/src/art.js` - all artwork as original inline SVG (dawn backdrop).
- `game/src/audio.js` - synthesized sound and music.
- `game/src/input.js` - keyboard controls.
- `game/src/main.js` - controller wiring it all together.
- `main.ts` - copies `game/` + `screenshots/` to the output directory and
  writes `dossier.json` via `vendor/makefun-game.ts`.
