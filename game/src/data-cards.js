// Emberlight Spire v2 - the card pool: 56 distinct cards, attacks,
// skills and powers in three rarities, with multi-hit, area damage,
// status application, draw, energy gain, exhaust and persistent powers.
// POISON never decays, FROST blunts the enemy's next attack, RETAIN
// keeps the card in hand, COMBO scales with cards already played this
// turn. Every card has an upgraded form (name+) from rest sites/events.
//
// Rows are [id, name, cost, type, rarity, target, art, class, text, fx,
// upText, upFx]; type a/s/p = attack/skill/power, rarity c/u/r =
// common/uncommon/rare, target e/n/l = enemy/none/all, class null =
// every keeper. Effect keys read by combat.js: dmg/hits, block, draw,
// energy, burn, poison, frost, weak (-25% dealt), vuln (+50% taken),
// str/dex, regen, thorns, ember (+energy/turn), heal, gold, exhaust,
// retain, comboPer, selfDmg and the power flags named in the rows.

export const CARD_TYPES = { attack: "ATTACK", skill: "SKILL", power: "POWER" };

const CARD_ROWS = [
  // shared starter staples
  ["lanternStrike", "Lantern Strike", 1, "a", "c", "e", "lantern", null,
    "Deal 6 damage.", { dmg: 6 }, "Deal 9 damage.", { dmg: 9 }],
  ["wardingFlame", "Warding Flame", 1, "s", "c", "n", "shield", null,
    "Gain 5 Block.", { block: 5 }, "Gain 8 Block.", { block: 8 }],
  ["galeSlash", "Gale Slash", 1, "a", "c", "e", "wind", null,
    "Deal 4 damage twice.", { dmg: 4, hits: 2 }, "Deal 5 damage twice.", { dmg: 5 }],
  ["emberToss", "Ember Toss", 0, "a", "c", "e", "ember", null,
    "Deal 3 damage. Apply 2 Burn.", { dmg: 3, burn: 2 }, "Deal 4 damage. Apply 3 Burn.", { dmg: 4, burn: 3 }],
  ["mistVeil", "Mist Veil", 1, "s", "c", "n", "mist", null,
    "Gain 4 Block. Draw 1 card.", { block: 4, draw: 1 }, "Gain 7 Block. Draw 1 card.", { block: 7 }],
  ["sparkKindle", "Spark Kindle", 0, "s", "c", "n", "spark", null,
    "Gain 1 Energy. Exhaust.", { energy: 1, exhaust: true }, "Gain 2 Energy. Exhaust.", { energy: 2 }],
  ["heavyBell", "Heavy Bell", 2, "a", "c", "e", "bell", null,
    "Deal 14 damage.", { dmg: 14 }, "Deal 19 damage.", { dmg: 19 }],
  ["sootScreen", "Soot Screen", 1, "s", "c", "e", "soot", null,
    "Apply 2 Weak.", { weak: 2 }, "Apply 3 Weak.", { weak: 3 }],
  ["crackLight", "Crack the Light", 1, "s", "c", "e", "crack", null,
    "Apply 2 Vulnerable.", { vuln: 2 }, "Apply 3 Vulnerable.", { vuln: 3 }],
  ["warmHands", "Warm Hands", 1, "s", "c", "n", "hands", null,
    "Heal 4 HP. Exhaust.", { heal: 4, exhaust: true }, "Heal 7 HP. Exhaust.", { heal: 7 }],
  // uncommon: the engine pieces
  ["twinComets", "Twin Comets", 2, "a", "u", "e", "comet", null,
    "Deal 7 damage twice.", { dmg: 7, hits: 2 }, "Deal 9 damage twice.", { dmg: 9 }],
  ["firestormFan", "Firestorm Fan", 2, "a", "u", "l", "fan", null,
    "Deal 8 damage to ALL enemies.", { dmg: 8 }, "Deal 11 damage to ALL enemies.", { dmg: 11 }],
  ["oilAndWick", "Oil and Wick", 1, "s", "u", "e", "oil", null,
    "Apply 5 Burn.", { burn: 5 }, "Apply 8 Burn.", { burn: 8 }],
  ["stokeTheCore", "Stoke the Core", 1, "p", "u", "n", "core", null,
    "Gain 2 Strength.", { str: 2 }, "Gain 3 Strength.", { str: 3 }],
  ["glassArmor", "Glass Armor", 1, "p", "u", "n", "glass", null,
    "Gain 2 Dexterity.", { dex: 2 }, "Gain 3 Dexterity.", { dex: 3 }],
  ["deepBreath", "Deep Breath", 1, "s", "u", "n", "breath", null,
    "Draw 3 cards.", { draw: 3 }, "Draw 4 cards.", { draw: 4 }],
  ["secondDawn", "Second Dawn", 2, "s", "u", "n", "dawn", null,
    "Gain 2 Energy. Draw 2 cards. Exhaust.", { energy: 2, draw: 2, exhaust: true },
    "Gain 3 Energy. Draw 2 cards. Exhaust.", { energy: 3 }],
  ["thornLantern", "Thorn Lantern", 1, "p", "u", "n", "thorn", null,
    "Gain 4 Thorns.", { thorns: 4 }, "Gain 6 Thorns.", { thorns: 6 }],
  ["slowMending", "Slow Mending", 1, "p", "u", "n", "mend", null,
    "Regenerate 2 HP each turn.", { regen: 2 }, "Regenerate 3 HP each turn.", { regen: 3 }],
  ["skyhook", "Skyhook", 1, "a", "u", "e", "hook", null,
    "Deal 5 damage. Draw 2 cards.", { dmg: 5, draw: 2 }, "Deal 8 damage. Draw 2 cards.", { dmg: 8 }],
  ["bellowsGuard", "Bellows Guard", 2, "s", "u", "n", "bellows", null,
    "Gain 12 Block.", { block: 12 }, "Gain 16 Block.", { block: 16 }],
  ["ashCascade", "Ash Cascade", 1, "a", "u", "l", "ash", null,
    "Deal 4 damage and apply 2 Burn to ALL enemies.", { dmg: 4, burn: 2 },
    "Deal 6 damage and apply 3 Burn to ALL enemies.", { dmg: 6, burn: 3 }],
  ["recklessFlare", "Reckless Flare", 0, "a", "u", "e", "flare", null,
    "Lose 3 HP. Deal 12 damage.", { dmg: 12, selfDmg: 3 }, "Lose 3 HP. Deal 17 damage.", { dmg: 17 }],
  ["cartographersEye", "Cartographer's Eye", 1, "s", "u", "n", "eye", null,
    "Draw 2 cards. Gain 6 Block.", { draw: 2, block: 6 }, "Draw 3 cards. Gain 8 Block.", { draw: 3, block: 8 }],
  // rare: run-defining
  ["heartOfEmber", "Heart of Ember", 2, "p", "r", "n", "heart", null,
    "Gain 1 Energy at the start of each turn.", { ember: 1 },
    "Gain 1 Energy each turn and 6 Block now.", { block: 6 }],
  ["supernova", "Supernova", 3, "a", "r", "l", "nova", null,
    "Deal 18 damage to ALL enemies. Exhaust.", { dmg: 18, exhaust: true },
    "Deal 26 damage to ALL enemies. Exhaust.", { dmg: 26 }],
  ["meteorLedger", "Meteor Ledger", 3, "a", "r", "e", "meteor", null,
    "Deal 9 damage three times.", { dmg: 9, hits: 3 }, "Deal 12 damage three times.", { dmg: 12 }],
  ["phoenixPact", "Phoenix Pact", 2, "p", "r", "n", "phoenix", null,
    "Regenerate 3 HP and gain 2 Strength.", { regen: 3, str: 2 },
    "Regenerate 4 HP and gain 3 Strength.", { regen: 4, str: 3 }],
  ["stormHarvest", "Storm Harvest", 2, "a", "r", "e", "storm", null,
    "Deal 10 damage. Gain 25 Gold if this kills.", { dmg: 10, goldOnKill: 25 },
    "Deal 14 damage. Gain 40 Gold if this kills.", { dmg: 14, goldOnKill: 40 }],
  ["aegisOfDawn", "Aegis of Dawn", 2, "s", "r", "n", "aegis", null,
    "Gain 16 Block and 1 Dexterity.", { block: 16, dex: 1 },
    "Gain 22 Block and 2 Dexterity.", { block: 22, dex: 2 }],
  ["infiniteWick", "Infinite Wick", 1, "p", "r", "n", "wick", null,
    "Your Burn no longer decreases.", { burnStays: true },
    "Burn never decreases. Apply 3 Burn to ALL.", { burnAll: 3 }],
  ["grandIllumination", "Grand Illumination", 3, "s", "r", "n", "grand", null,
    "Draw 4 cards. Gain 2 Energy. Exhaust.", { draw: 4, energy: 2, exhaust: true },
    "Draw 5 cards. Gain 3 Energy. Exhaust.", { draw: 5, energy: 3 }],
  // v2: Poison / Frost / Retain / Combo
  ["venomDart", "Venom Dart", 1, "a", "c", "e", "poison", null,
    "Deal 4 damage. Apply 3 Poison.", { dmg: 4, poison: 3 },
    "Deal 6 damage. Apply 4 Poison.", { dmg: 6, poison: 4 }],
  ["frostShard", "Frost Shard", 1, "a", "c", "e", "frost", null,
    "Deal 5 damage. Apply 2 Frost.", { dmg: 5, frost: 2 },
    "Deal 7 damage. Apply 3 Frost.", { dmg: 7, frost: 3 }],
  ["patientFlame", "Patient Flame", 1, "s", "c", "n", "retain", null,
    "Gain 7 Block. Retain.", { block: 7, retain: true }, "Gain 10 Block. Retain.", { block: 10 }],
  ["quickJab", "Quick Jab", 0, "a", "c", "e", "combo", null,
    "Deal 3 damage. Combo: +2 per card played before it.", { dmg: 3, comboPer: 2 },
    "Deal 4 damage. Combo: +3 per card played before it.", { dmg: 4, comboPer: 3 }],
  ["dawnWard", "Dawn Ward", 1, "s", "c", "n", "sun", null,
    "Gain 6 Block. Heal 2 HP.", { block: 6, heal: 2 },
    "Gain 9 Block. Heal 3 HP.", { block: 9, heal: 3 }],
  ["toxicBloom", "Toxic Bloom", 1, "s", "u", "e", "venom", null,
    "Apply 6 Poison.", { poison: 6 }, "Apply 9 Poison.", { poison: 9 }],
  ["shatterIce", "Shatter Ice", 2, "a", "u", "e", "glacier", null,
    "Deal 8 damage. +8 more if the enemy is Frosted.", { dmg: 8, frostBonus: 8 },
    "Deal 11 damage. +11 more if Frosted.", { dmg: 11, frostBonus: 11 }],
  ["comboRush", "Combo Rush", 1, "a", "u", "e", "combo", null,
    "Deal 3 damage twice. Combo: +1 per card played before it.", { dmg: 3, hits: 2, comboPer: 1 },
    "Deal 4 damage twice. Combo: +2 per card before it.", { dmg: 4, comboPer: 2 }],
  ["heldLight", "Held Light", 0, "s", "u", "n", "retain", null,
    "Gain 1 Energy. Draw 1 card. Retain.", { energy: 1, draw: 1, retain: true },
    "Gain 2 Energy. Draw 1 card. Retain.", { energy: 2 }],
  ["blizzardVeil", "Blizzard Veil", 2, "a", "u", "l", "frost", null,
    "Deal 6 damage and apply 2 Frost to ALL enemies.", { dmg: 6, frost: 2 },
    "Deal 9 damage and apply 3 Frost to ALL.", { dmg: 9, frost: 3 }],
  ["plagueWind", "Plague Wind", 2, "s", "u", "l", "venom", null,
    "Apply 4 Poison and 1 Weak to ALL enemies.", { poison: 4, weak: 1 },
    "Apply 6 Poison and 2 Weak to ALL.", { poison: 6, weak: 2 }],
  ["risingTempo", "Rising Tempo", 1, "p", "u", "n", "combo", null,
    "Every 3rd card you play each turn gains 1 Energy.", { tempo: true },
    "Every 3rd card gains 1 Energy and draws 1.", { tempoDraw: true }],
  ["venomHeart", "Venom Heart", 2, "p", "r", "n", "poison", null,
    "At the start of your turn, apply 3 Poison to ALL enemies.", { poisonPerTurn: 3 },
    "Apply 5 Poison to ALL each turn.", { poisonPerTurn: 5 }],
  ["absoluteZero", "Absolute Zero", 2, "s", "r", "l", "glacier", null,
    "Apply 4 Frost to ALL enemies. Gain 10 Block.", { frost: 4, block: 10 },
    "Apply 6 Frost to ALL. Gain 14 Block.", { frost: 6, block: 14 }],
  ["grandCombo", "Grand Combo", 2, "a", "r", "e", "aurora", null,
    "Deal 6 damage. Combo: +4 per card played before it.", { dmg: 6, comboPer: 4 },
    "Deal 9 damage. Combo: +5 per card before it.", { dmg: 9, comboPer: 5 }],
  ["dawnSovereignty", "Dawn Sovereignty", 2, "p", "r", "n", "sun", null,
    "Gain 2 Strength, 2 Dexterity and 4 Block each turn.", { str: 2, dex: 2, blockPerTurn: 4 },
    "Gain 3 Strength, 3 Dexterity, 6 Block each turn.", { str: 3, dex: 3, blockPerTurn: 6 }],
  ["acidRain", "Acid Rain", 2, "a", "u", "l", "tide", "alchemist",
    "Deal 5 damage and apply 3 Poison to ALL enemies.", { dmg: 5, poison: 3 },
    "Deal 7 damage and apply 5 Poison to ALL.", { dmg: 7, poison: 5 }],
  ["auroraChart", "Aurora Chart", 1, "s", "u", "l", "aurora", "cartographer",
    "Apply 2 Frost to ALL enemies. Draw 2 cards.", { frost: 2, draw: 2 },
    "Apply 3 Frost to ALL. Draw 3 cards.", { frost: 3, draw: 3 }],
  // class signatures
  ["keeperOath", "Keeper's Oath", 1, "p", "u", "n", "oath", "keeper",
    "Gain 5 Block each turn.", { blockPerTurn: 5 }, "Gain 8 Block each turn.", { blockPerTurn: 8 }],
  ["beaconSmash", "Beacon Smash", 2, "a", "u", "e", "beacon", "keeper",
    "Deal 11 damage. Gain 6 Block.", { dmg: 11, block: 6 },
    "Deal 15 damage. Gain 9 Block.", { dmg: 15, block: 9 }],
  ["chartTheGale", "Chart the Gale", 0, "s", "u", "n", "chart", "cartographer",
    "Draw 2 cards. Exhaust.", { draw: 2, exhaust: true }, "Draw 3 cards. Exhaust.", { draw: 3 }],
  ["razorCurrents", "Razor Currents", 1, "a", "u", "l", "razor", "cartographer",
    "Deal 3 damage twice to ALL enemies.", { dmg: 3, hits: 2 },
    "Deal 4 damage twice to ALL enemies.", { dmg: 4 }],
  ["volatileMixture", "Volatile Mixture", 1, "a", "u", "e", "volatile", "alchemist",
    "Deal 6 damage. Apply 4 Burn.", { dmg: 6, burn: 4 },
    "Deal 8 damage. Apply 6 Burn.", { dmg: 8, burn: 6 }],
  ["transmutation", "Transmutation", 1, "s", "r", "n", "transmute", "alchemist",
    "Gain 30 Gold. Draw 1 card. Exhaust.", { gold: 30, draw: 1, exhaust: true },
    "Gain 50 Gold. Draw 2 cards. Exhaust.", { gold: 50, draw: 2 }],
];

const TYPE = { a: "attack", s: "skill", p: "power" };
const RARITY = { c: "common", u: "uncommon", r: "rare" };
const TARGET = { e: "enemy", n: "none", l: "all" };
export const CARDS = {};
for (const [id, name, cost, type, rarity, target, art, cls, text, fx, upText, up] of CARD_ROWS) {
  CARDS[id] = { name, cost, type: TYPE[type], rarity: RARITY[rarity], target: TARGET[target],
    art, text, fx, upText, up };
  if (cls) CARDS[id].cls = cls;
}

// Starting decks are [cardId, copies] pairs, expanded in order.
const deckOf = (pairs) => pairs.flatMap(([id, n]) => Array(n).fill(id));
export const CLASSES = {
  keeper: {
    id: "keeper", name: "The Lantern Keeper", title: "Guardian of the last light",
    hp: 84, color: "#ffb347", passive: "First Block each combat is doubled. Starts with the Brass Key relic.",
    deck: deckOf([["lanternStrike", 4], ["wardingFlame", 3], ["heavyBell", 1], ["mistVeil", 1], ["beaconSmash", 1]]),
    relic: "brassKey",
  },
  cartographer: {
    id: "cartographer", name: "The Gale Cartographer", title: "Maps the winds between islands",
    hp: 74, color: "#7fe7d2", passive: "Draws 1 extra card on the first turn of each combat.",
    deck: deckOf([["galeSlash", 3], ["lanternStrike", 2], ["mistVeil", 2], ["wardingFlame", 1],
      ["chartTheGale", 1], ["sootScreen", 1]]),
    relic: "windCompass",
  },
  alchemist: {
    id: "alchemist", name: "The Ember Alchemist", title: "Burns the storm, bottles the ash",
    hp: 78, color: "#ff7a59", passive: "Enemies start each combat with 2 Burn.",
    deck: deckOf([["emberToss", 3], ["lanternStrike", 2], ["wardingFlame", 2], ["oilAndWick", 1],
      ["volatileMixture", 1], ["sparkKindle", 1]]),
    relic: "ashVial",
  },
};

export const cardDef = (id) => CARDS[id];
export function cardFx(card) {
  const def = CARDS[card.id];
  return card.up ? Object.assign({}, def.fx, def.up || {}) : def.fx;
}
export function cardText(card) {
  const def = CARDS[card.id];
  return card.up && def.upText ? def.upText : def.text;
}
export const cardName = (card) => CARDS[card.id].name + (card.up ? "+" : "");
export const makeCard = (id, up) => ({ uid: Math.random().toString(36).slice(2, 9), id, up: !!up });

export function rewardPool(classId) {
  return Object.keys(CARDS).filter((id) => !CARDS[id].cls || CARDS[id].cls === classId);
}
export function rollRewardCards(rng, classId, count) {
  const pool = rewardPool(classId), chosen = [];
  let guard = 0;
  while (chosen.length < count && guard++ < 200) {
    const rarity = rng.weighted([["common", 58], ["uncommon", 32], ["rare", 10]]);
    const ofRarity = pool.filter((id) => CARDS[id].rarity === rarity && !chosen.includes(id));
    if (ofRarity.length) chosen.push(rng.pick(ofRarity));
  }
  return chosen;
}
