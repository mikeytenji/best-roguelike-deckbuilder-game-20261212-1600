// Emberlight Spire - relics, potions and sky-island events.
// Relics are permanent passives won from elites, treasure rooms and the
// shop; every one is wired into combat.js / state.js and really does
// what its tooltip says. Rows are [id, name, icon, color, text].

const RELIC_ROWS = [
  ["brassKey", "Brass Key", "KEY", "#ffd166", "Gain 8 Block at the start of each combat."],
  ["windCompass", "Wind Compass", "COMPASS", "#7fe7d2", "Draw 1 extra card on turn 1 of each combat."],
  ["ashVial", "Ash Vial", "VIAL", "#ff9e57", "Enemies start each combat with 2 Burn."],
  ["stormGlass", "Storm Glass", "GLASS", "#aee2ff", "Gain 1 extra Energy on turn 1 of each combat."],
  ["ironWick", "Iron Wick", "WICK", "#e0e7ff", "Your Block no longer expires at end of turn (halved instead)."],
  ["gildedAbacus", "Gilded Abacus", "ABACUS", "#ffe08a", "Gain 25% more Gold from battles."],
  ["phoenixFeather", "Phoenix Feather", "FEATHER", "#ff7a59", "The first time you would die, revive at 30% HP instead."],
  ["echoBell", "Echo Bell", "BELL", "#c9a7eb", "Every 3rd card you play each turn draws 1 card."],
  ["thornCrown", "Thorn Crown", "CROWN", "#9be15d", "Gain 3 Thorns in every combat."],
  ["sunDial", "Sun Dial", "DIAL", "#ffd166", "Heal 2 HP after every battle."],
  ["luckyCoin", "Lucky Coin", "COIN", "#ffe08a", "Card rewards offer 4 choices instead of 3."],
  ["heartLantern", "Heart Lantern", "HEART", "#ff5d8f", "Gain 12 Max HP and heal 12 (when gained)."],
  ["warDrum", "War Drum", "DRUM", "#ff9e57", "Gain 1 Strength at the start of each combat."],
  ["mistCloak", "Mist Cloak", "CLOAK", "#b388ff", "The first attack against you each combat deals 0 damage."],
  ["venomCharm", "Venom Charm", "LEAF", "#65b81e", "Enemies start each combat with 3 Poison."],
  ["frostHeart", "Frost Heart", "SNOW", "#38b6e8", "Enemies start each combat with 2 Frost."],
  ["tempoMetronome", "Tempo Metronome", "STAR", "#f2762e", "Every 4th card you play each turn draws 1 card."],
  ["dawnAnchor", "Dawn Anchor", "ANCHOR", "#0e7d6b", "Gain 6 Block at the start of each of your turns."],
  ["prismGem", "Prism Gem", "GEM", "#c21847", "Gain 1 Strength and 1 Dexterity in every combat."],
  ["skyBoots", "Sky Boots", "BOOT", "#b3540e", "Draw 1 extra card every turn."],
  ["moonLantern", "Moon Lantern", "MOON", "#7a3fa0", "Heal 4 HP after every battle and gain 10% more Gold."],
];
const POTION_ROWS = [
  ["fireFlask", "Fire Flask", "FLASK", "#ff7a59", "Deal 12 damage to ALL enemies."],
  ["stoneTonic", "Stone Tonic", "TONIC", "#aee2ff", "Gain 14 Block."],
  ["dawnElixir", "Dawn Elixir", "ELIXIR", "#ffd166", "Heal 14 HP."],
  ["galeDraught", "Gale Draught", "DRAUGHT", "#7fe7d2", "Gain 2 Energy and draw 2 cards."],
  ["venomFlask", "Venom Flask", "VIAL", "#65b81e", "Apply 7 Poison to ALL enemies."],
  ["frostFlask", "Frost Flask", "SNOW", "#38b6e8", "Apply 4 Frost to ALL enemies and gain 8 Block."],
];
const tableOf = (rows) => Object.fromEntries(rows.map(
  ([id, name, icon, color, text]) => [id, { name, icon, color, text }]));
export const RELICS = tableOf(RELIC_ROWS);
export const POTIONS = tableOf(POTION_ROWS);

// Event rooms: a short story with 2-3 choices, each with a real cost
// and a real reward, resolved in state.js (applyEventChoice). Choices
// are [label, detail, fx] rows.
const EVENT_ROWS = [
  ["shrine", "The Drowned Shrine",
    "A shrine to the old dawn hangs over the void, its offering bowl still dry. Something glitters beneath the water-stained stone.",
    [["Offer 8 HP of your light", "Gain a random relic", { hp: -8, relic: true }],
     ["Pry the glittering stones loose", "Gain 60 Gold, take 6 damage", { gold: 60, hp: -6 }],
     ["Leave the shrine in peace", "Heal 8 HP", { heal: 8 }]]],
  ["merchantGhost", "The Merchant's Ghost",
    "A translucent sky-merchant polishes wares nobody can touch. 'One card, keeper. I will make it shine brighter than dawn.'",
    [["Let him polish a card", "Upgrade a random card in your deck", { upgradeRandom: true }],
     ["Sell him your memories", "Gain 80 Gold, lose 6 Max HP", { gold: 80, maxHp: -6 }],
     ["Walk on", "Nothing happens", {}]]],
  ["stormNest", "Storm Nest",
    "A nest of woven lightning crackles on a ledge. Inside: a warm egg of pure bottled gale, guarded by sleeping sparks.",
    [["Snatch the egg", "Gain a potion, take 7 damage", { potion: true, hp: -7 }],
     ["Feed the sparks a card", "Remove a random card, gain 45 Gold", { removeRandom: true, gold: 45 }],
     ["Back away slowly", "Heal 5 HP", { heal: 5 }]]],
  ["fallenKeeper", "The Fallen Keeper",
    "Another keeper's lantern lies cold beside a satchel. Their last log entry reads: 'The light is worth it. Keep climbing.'",
    [["Take up their lantern", "Gain a random rare card", { rareCard: true }],
     ["Rest beside them a while", "Heal 16 HP", { heal: 16 }],
     ["Empty the satchel", "Gain 55 Gold and a potion", { gold: 55, potion: true }]]],
  ["mirrorPool", "The Mirror Pool",
    "A pool of still sky reflects a stronger you - scarred, crowned, and smiling. It gestures at your deck.",
    [["Trade a weakness for strength", "Remove a random card, upgrade a random card",
      { removeRandom: true, upgradeRandom: true }],
     ["Drink deep", "Gain 8 Max HP, take 8 damage", { maxHp: 8, hp: -8 }],
     ["Break the reflection", "Gain 40 Gold", { gold: 40 }]]],
  ["auroraGate", "The Aurora Gate",
    "Ribbons of dawn-light braid into an arch. Walking through feels like being remembered by the sun.",
    [["Walk through slowly", "Gain 10 Max HP, lose 30 Gold", { maxHp: 10, gold: -30 }],
     ["Bottle a ribbon of light", "Gain a potion and 35 Gold", { potion: true, gold: 35 }],
     ["Study the braid", "Upgrade a random card", { upgradeRandom: true }]]],
  ["sleepingDragon", "The Sleeping Gale Dragon",
    "A young gale dragon snores on a pile of stolen sunrises. One sunrise is loose, right by its claw.",
    [["Steal the sunrise", "Gain a rare card, take 9 damage", { rareCard: true, hp: -9 }],
     ["Trade gold for warmth", "Lose 50 Gold, heal 20 HP", { gold: -50, heal: 20 }],
     ["Tiptoe away", "Gain 25 Gold from its scattered hoard", { gold: 25 }]]],
];
export const EVENTS = EVENT_ROWS.map(([id, title, body, choices]) => ({
  id, title, body,
  choices: choices.map(([label, detail, fx]) => ({ label, detail, fx })),
}));
