// Emberlight Spire v2 - the card pool.
// 56 distinct cards: attacks, skills and powers in three rarities, with
// multi-hit, area damage, status application, card draw, energy gain,
// exhaust and persistent powers. New in v2: POISON (damage that never
// decays), FROST (the enemy's next attack is blunted), RETAIN (the card
// stays in your hand at end of turn) and COMBO (bonus damage for every
// card you already played this turn). Every card has an upgraded form
// (name+) earned at rest sites and from lucky events.
//
// Effect keys understood by combat.js:
//   dmg / hits   damage per hit, number of hits (target or all enemies)
//   block        block gained by the player
//   draw         cards drawn        energy  energy gained this turn
//   burn         burn stacks (damage at the start of the enemy turn)
//   weak         weak stacks (-25% damage dealt by that enemy)
//   vuln         vulnerable stacks (+50% damage taken by that enemy)
//   str / dex    strength / dexterity for the rest of the combat
//   regen        heal at the start of each of your turns (power)
//   thorns       reflect damage when hit (power)
//   ember        +1 energy every turn (power, stacks)
//   heal / gold  restore HP / gain gold
//   exhaust      the card leaves the combat after use
//   selfDmg      lose HP to play the card

export const CARD_TYPES = { attack: "ATTACK", skill: "SKILL", power: "POWER" };

export const CARDS = {
  // ---- shared starter staples -------------------------------------------
  lanternStrike: { name: "Lantern Strike", cost: 1, type: "attack", rarity: "common", target: "enemy", art: "lantern",
    text: "Deal 6 damage.", fx: { dmg: 6 }, upText: "Deal 9 damage.", up: { dmg: 9 } },
  wardingFlame: { name: "Warding Flame", cost: 1, type: "skill", rarity: "common", target: "none", art: "shield",
    text: "Gain 5 Block.", fx: { block: 5 }, upText: "Gain 8 Block.", up: { block: 8 } },
  galeSlash: { name: "Gale Slash", cost: 1, type: "attack", rarity: "common", target: "enemy", art: "wind",
    text: "Deal 4 damage twice.", fx: { dmg: 4, hits: 2 }, upText: "Deal 5 damage twice.", up: { dmg: 5 } },
  emberToss: { name: "Ember Toss", cost: 0, type: "attack", rarity: "common", target: "enemy", art: "ember",
    text: "Deal 3 damage. Apply 2 Burn.", fx: { dmg: 3, burn: 2 }, upText: "Deal 4 damage. Apply 3 Burn.", up: { dmg: 4, burn: 3 } },
  mistVeil: { name: "Mist Veil", cost: 1, type: "skill", rarity: "common", target: "none", art: "mist",
    text: "Gain 4 Block. Draw 1 card.", fx: { block: 4, draw: 1 }, upText: "Gain 7 Block. Draw 1 card.", up: { block: 7 } },
  sparkKindle: { name: "Spark Kindle", cost: 0, type: "skill", rarity: "common", target: "none", art: "spark",
    text: "Gain 1 Energy. Exhaust.", fx: { energy: 1, exhaust: true }, upText: "Gain 2 Energy. Exhaust.", up: { energy: 2 } },
  heavyBell: { name: "Heavy Bell", cost: 2, type: "attack", rarity: "common", target: "enemy", art: "bell",
    text: "Deal 14 damage.", fx: { dmg: 14 }, upText: "Deal 19 damage.", up: { dmg: 19 } },
  sootScreen: { name: "Soot Screen", cost: 1, type: "skill", rarity: "common", target: "enemy", art: "soot",
    text: "Apply 2 Weak.", fx: { weak: 2 }, upText: "Apply 3 Weak.", up: { weak: 3 } },
  crackLight: { name: "Crack the Light", cost: 1, type: "skill", rarity: "common", target: "enemy", art: "crack",
    text: "Apply 2 Vulnerable.", fx: { vuln: 2 }, upText: "Apply 3 Vulnerable.", up: { vuln: 3 } },
  warmHands: { name: "Warm Hands", cost: 1, type: "skill", rarity: "common", target: "none", art: "hands",
    text: "Heal 4 HP. Exhaust.", fx: { heal: 4, exhaust: true }, upText: "Heal 7 HP. Exhaust.", up: { heal: 7 } },

  // ---- uncommon: the engine pieces --------------------------------------
  twinComets: { name: "Twin Comets", cost: 2, type: "attack", rarity: "uncommon", target: "enemy", art: "comet",
    text: "Deal 7 damage twice.", fx: { dmg: 7, hits: 2 }, upText: "Deal 9 damage twice.", up: { dmg: 9 } },
  firestormFan: { name: "Firestorm Fan", cost: 2, type: "attack", rarity: "uncommon", target: "all", art: "fan",
    text: "Deal 8 damage to ALL enemies.", fx: { dmg: 8 }, upText: "Deal 11 damage to ALL enemies.", up: { dmg: 11 } },
  oilAndWick: { name: "Oil and Wick", cost: 1, type: "skill", rarity: "uncommon", target: "enemy", art: "oil",
    text: "Apply 5 Burn.", fx: { burn: 5 }, upText: "Apply 8 Burn.", up: { burn: 8 } },
  stokeTheCore: { name: "Stoke the Core", cost: 1, type: "power", rarity: "uncommon", target: "none", art: "core",
    text: "Gain 2 Strength.", fx: { str: 2 }, upText: "Gain 3 Strength.", up: { str: 3 } },
  glassArmor: { name: "Glass Armor", cost: 1, type: "power", rarity: "uncommon", target: "none", art: "glass",
    text: "Gain 2 Dexterity.", fx: { dex: 2 }, upText: "Gain 3 Dexterity.", up: { dex: 3 } },
  deepBreath: { name: "Deep Breath", cost: 1, type: "skill", rarity: "uncommon", target: "none", art: "breath",
    text: "Draw 3 cards.", fx: { draw: 3 }, upText: "Draw 4 cards.", up: { draw: 4 } },
  secondDawn: { name: "Second Dawn", cost: 2, type: "skill", rarity: "uncommon", target: "none", art: "dawn",
    text: "Gain 2 Energy. Draw 2 cards. Exhaust.", fx: { energy: 2, draw: 2, exhaust: true },
    upText: "Gain 3 Energy. Draw 2 cards. Exhaust.", up: { energy: 3 } },
  thornLantern: { name: "Thorn Lantern", cost: 1, type: "power", rarity: "uncommon", target: "none", art: "thorn",
    text: "Gain 4 Thorns.", fx: { thorns: 4 }, upText: "Gain 6 Thorns.", up: { thorns: 6 } },
  slowMending: { name: "Slow Mending", cost: 1, type: "power", rarity: "uncommon", target: "none", art: "mend",
    text: "Regenerate 2 HP each turn.", fx: { regen: 2 }, upText: "Regenerate 3 HP each turn.", up: { regen: 3 } },
  skyhook: { name: "Skyhook", cost: 1, type: "attack", rarity: "uncommon", target: "enemy", art: "hook",
    text: "Deal 5 damage. Draw 2 cards.", fx: { dmg: 5, draw: 2 }, upText: "Deal 8 damage. Draw 2 cards.", up: { dmg: 8 } },
  bellowsGuard: { name: "Bellows Guard", cost: 2, type: "skill", rarity: "uncommon", target: "none", art: "bellows",
    text: "Gain 12 Block.", fx: { block: 12 }, upText: "Gain 16 Block.", up: { block: 16 } },
  ashCascade: { name: "Ash Cascade", cost: 1, type: "attack", rarity: "uncommon", target: "all", art: "ash",
    text: "Deal 4 damage and apply 2 Burn to ALL enemies.", fx: { dmg: 4, burn: 2 },
    upText: "Deal 6 damage and apply 3 Burn to ALL enemies.", up: { dmg: 6, burn: 3 } },
  recklessFlare: { name: "Reckless Flare", cost: 0, type: "attack", rarity: "uncommon", target: "enemy", art: "flare",
    text: "Lose 3 HP. Deal 12 damage.", fx: { dmg: 12, selfDmg: 3 }, upText: "Lose 3 HP. Deal 17 damage.", up: { dmg: 17 } },
  cartographersEye: { name: "Cartographer's Eye", cost: 1, type: "skill", rarity: "uncommon", target: "none", art: "eye",
    text: "Draw 2 cards. Gain 6 Block.", fx: { draw: 2, block: 6 }, upText: "Draw 3 cards. Gain 8 Block.", up: { draw: 3, block: 8 } },

  // ---- rare: run-defining ------------------------------------------------
  heartOfEmber: { name: "Heart of Ember", cost: 2, type: "power", rarity: "rare", target: "none", art: "heart",
    text: "Gain 1 Energy at the start of each turn.", fx: { ember: 1 },
    upText: "Gain 1 Energy each turn and 6 Block now.", up: { block: 6 } },
  supernova: { name: "Supernova", cost: 3, type: "attack", rarity: "rare", target: "all", art: "nova",
    text: "Deal 18 damage to ALL enemies. Exhaust.", fx: { dmg: 18, exhaust: true },
    upText: "Deal 26 damage to ALL enemies. Exhaust.", up: { dmg: 26 } },
  meteorLedger: { name: "Meteor Ledger", cost: 3, type: "attack", rarity: "rare", target: "enemy", art: "meteor",
    text: "Deal 9 damage three times.", fx: { dmg: 9, hits: 3 }, upText: "Deal 12 damage three times.", up: { dmg: 12 } },
  phoenixPact: { name: "Phoenix Pact", cost: 2, type: "power", rarity: "rare", target: "none", art: "phoenix",
    text: "Regenerate 3 HP and gain 2 Strength.", fx: { regen: 3, str: 2 },
    upText: "Regenerate 4 HP and gain 3 Strength.", up: { regen: 4, str: 3 } },
  stormHarvest: { name: "Storm Harvest", cost: 2, type: "attack", rarity: "rare", target: "enemy", art: "storm",
    text: "Deal 10 damage. Gain 25 Gold if this kills.", fx: { dmg: 10, goldOnKill: 25 },
    upText: "Deal 14 damage. Gain 40 Gold if this kills.", up: { dmg: 14, goldOnKill: 40 } },
  aegisOfDawn: { name: "Aegis of Dawn", cost: 2, type: "skill", rarity: "rare", target: "none", art: "aegis",
    text: "Gain 16 Block and 1 Dexterity.", fx: { block: 16, dex: 1 },
    upText: "Gain 22 Block and 2 Dexterity.", up: { block: 22, dex: 2 } },
  infiniteWick: { name: "Infinite Wick", cost: 1, type: "power", rarity: "rare", target: "none", art: "wick",
    text: "Your Burn no longer decreases.", fx: { burnStays: true },
    upText: "Burn never decreases. Apply 3 Burn to ALL.", up: { burnAll: 3 } },
  grandIllumination: { name: "Grand Illumination", cost: 3, type: "skill", rarity: "rare", target: "none", art: "grand",
    text: "Draw 4 cards. Gain 2 Energy. Exhaust.", fx: { draw: 4, energy: 2, exhaust: true },
    upText: "Draw 5 cards. Gain 3 Energy. Exhaust.", up: { draw: 5, energy: 3 } },

  // ---- v2: Poison / Frost / Retain / Combo --------------------------------
  venomDart: { name: "Venom Dart", cost: 1, type: "attack", rarity: "common", target: "enemy", art: "poison",
    text: "Deal 4 damage. Apply 3 Poison.", fx: { dmg: 4, poison: 3 },
    upText: "Deal 6 damage. Apply 4 Poison.", up: { dmg: 6, poison: 4 } },
  frostShard: { name: "Frost Shard", cost: 1, type: "attack", rarity: "common", target: "enemy", art: "frost",
    text: "Deal 5 damage. Apply 2 Frost.", fx: { dmg: 5, frost: 2 },
    upText: "Deal 7 damage. Apply 3 Frost.", up: { dmg: 7, frost: 3 } },
  patientFlame: { name: "Patient Flame", cost: 1, type: "skill", rarity: "common", target: "none", art: "retain",
    text: "Gain 7 Block. Retain.", fx: { block: 7, retain: true },
    upText: "Gain 10 Block. Retain.", up: { block: 10 } },
  quickJab: { name: "Quick Jab", cost: 0, type: "attack", rarity: "common", target: "enemy", art: "combo",
    text: "Deal 3 damage. Combo: +2 per card played before it.", fx: { dmg: 3, comboPer: 2 },
    upText: "Deal 4 damage. Combo: +3 per card played before it.", up: { dmg: 4, comboPer: 3 } },
  dawnWard: { name: "Dawn Ward", cost: 1, type: "skill", rarity: "common", target: "none", art: "sun",
    text: "Gain 6 Block. Heal 2 HP.", fx: { block: 6, heal: 2 },
    upText: "Gain 9 Block. Heal 3 HP.", up: { block: 9, heal: 3 } },
  toxicBloom: { name: "Toxic Bloom", cost: 1, type: "skill", rarity: "uncommon", target: "enemy", art: "venom",
    text: "Apply 6 Poison.", fx: { poison: 6 },
    upText: "Apply 9 Poison.", up: { poison: 9 } },
  shatterIce: { name: "Shatter Ice", cost: 2, type: "attack", rarity: "uncommon", target: "enemy", art: "glacier",
    text: "Deal 8 damage. +8 more if the enemy is Frosted.", fx: { dmg: 8, frostBonus: 8 },
    upText: "Deal 11 damage. +11 more if Frosted.", up: { dmg: 11, frostBonus: 11 } },
  comboRush: { name: "Combo Rush", cost: 1, type: "attack", rarity: "uncommon", target: "enemy", art: "combo",
    text: "Deal 3 damage twice. Combo: +1 per card played before it.", fx: { dmg: 3, hits: 2, comboPer: 1 },
    upText: "Deal 4 damage twice. Combo: +2 per card before it.", up: { dmg: 4, comboPer: 2 } },
  heldLight: { name: "Held Light", cost: 0, type: "skill", rarity: "uncommon", target: "none", art: "retain",
    text: "Gain 1 Energy. Draw 1 card. Retain.", fx: { energy: 1, draw: 1, retain: true },
    upText: "Gain 2 Energy. Draw 1 card. Retain.", up: { energy: 2 } },
  blizzardVeil: { name: "Blizzard Veil", cost: 2, type: "attack", rarity: "uncommon", target: "all", art: "frost",
    text: "Deal 6 damage and apply 2 Frost to ALL enemies.", fx: { dmg: 6, frost: 2 },
    upText: "Deal 9 damage and apply 3 Frost to ALL.", up: { dmg: 9, frost: 3 } },
  plagueWind: { name: "Plague Wind", cost: 2, type: "skill", rarity: "uncommon", target: "all", art: "venom",
    text: "Apply 4 Poison and 1 Weak to ALL enemies.", fx: { poison: 4, weak: 1 },
    upText: "Apply 6 Poison and 2 Weak to ALL.", up: { poison: 6, weak: 2 } },
  risingTempo: { name: "Rising Tempo", cost: 1, type: "power", rarity: "uncommon", target: "none", art: "combo",
    text: "Every 3rd card you play each turn gains 1 Energy.", fx: { tempo: true },
    upText: "Every 3rd card gains 1 Energy and draws 1.", up: { tempoDraw: true } },
  venomHeart: { name: "Venom Heart", cost: 2, type: "power", rarity: "rare", target: "none", art: "poison",
    text: "At the start of your turn, apply 3 Poison to ALL enemies.", fx: { poisonPerTurn: 3 },
    upText: "Apply 5 Poison to ALL each turn.", up: { poisonPerTurn: 5 } },
  absoluteZero: { name: "Absolute Zero", cost: 2, type: "skill", rarity: "rare", target: "all", art: "glacier",
    text: "Apply 4 Frost to ALL enemies. Gain 10 Block.", fx: { frost: 4, block: 10 },
    upText: "Apply 6 Frost to ALL. Gain 14 Block.", up: { frost: 6, block: 14 } },
  grandCombo: { name: "Grand Combo", cost: 2, type: "attack", rarity: "rare", target: "enemy", art: "aurora",
    text: "Deal 6 damage. Combo: +4 per card played before it.", fx: { dmg: 6, comboPer: 4 },
    upText: "Deal 9 damage. Combo: +5 per card before it.", up: { dmg: 9, comboPer: 5 } },
  dawnSovereignty: { name: "Dawn Sovereignty", cost: 2, type: "power", rarity: "rare", target: "none", art: "sun",
    text: "Gain 2 Strength, 2 Dexterity and 4 Block each turn.", fx: { str: 2, dex: 2, blockPerTurn: 4 },
    upText: "Gain 3 Strength, 3 Dexterity, 6 Block each turn.", up: { str: 3, dex: 3, blockPerTurn: 6 } },
  acidRain: { name: "Acid Rain", cost: 2, type: "attack", rarity: "uncommon", target: "all", art: "tide", cls: "alchemist",
    text: "Deal 5 damage and apply 3 Poison to ALL enemies.", fx: { dmg: 5, poison: 3 },
    upText: "Deal 7 damage and apply 5 Poison to ALL.", up: { dmg: 7, poison: 5 } },
  auroraChart: { name: "Aurora Chart", cost: 1, type: "skill", rarity: "uncommon", target: "all", art: "aurora", cls: "cartographer",
    text: "Apply 2 Frost to ALL enemies. Draw 2 cards.", fx: { frost: 2, draw: 2 },
    upText: "Apply 3 Frost to ALL. Draw 3 cards.", up: { frost: 3, draw: 3 } },

  // ---- class signatures ---------------------------------------------------
  keeperOath: { name: "Keeper's Oath", cost: 1, type: "power", rarity: "uncommon", target: "none", art: "oath", cls: "keeper",
    text: "Gain 5 Block each turn.", fx: { blockPerTurn: 5 }, upText: "Gain 8 Block each turn.", up: { blockPerTurn: 8 } },
  beaconSmash: { name: "Beacon Smash", cost: 2, type: "attack", rarity: "uncommon", target: "enemy", art: "beacon", cls: "keeper",
    text: "Deal 11 damage. Gain 6 Block.", fx: { dmg: 11, block: 6 }, upText: "Deal 15 damage. Gain 9 Block.", up: { dmg: 15, block: 9 } },
  chartTheGale: { name: "Chart the Gale", cost: 0, type: "skill", rarity: "uncommon", target: "none", art: "chart", cls: "cartographer",
    text: "Draw 2 cards. Exhaust.", fx: { draw: 2, exhaust: true }, upText: "Draw 3 cards. Exhaust.", up: { draw: 3 } },
  razorCurrents: { name: "Razor Currents", cost: 1, type: "attack", rarity: "uncommon", target: "all", art: "razor", cls: "cartographer",
    text: "Deal 3 damage twice to ALL enemies.", fx: { dmg: 3, hits: 2 }, upText: "Deal 4 damage twice to ALL enemies.", up: { dmg: 4 } },
  volatileMixture: { name: "Volatile Mixture", cost: 1, type: "attack", rarity: "uncommon", target: "enemy", art: "volatile", cls: "alchemist",
    text: "Deal 6 damage. Apply 4 Burn.", fx: { dmg: 6, burn: 4 }, upText: "Deal 8 damage. Apply 6 Burn.", up: { dmg: 8, burn: 6 } },
  transmutation: { name: "Transmutation", cost: 1, type: "skill", rarity: "rare", target: "none", art: "transmute", cls: "alchemist",
    text: "Gain 30 Gold. Draw 1 card. Exhaust.", fx: { gold: 30, draw: 1, exhaust: true },
    upText: "Gain 50 Gold. Draw 2 cards. Exhaust.", up: { gold: 50, draw: 2 } },
};

export const CLASSES = {
  keeper: {
    id: "keeper", name: "The Lantern Keeper", title: "Guardian of the last light",
    hp: 84, color: "#ffb347", passive: "First Block each combat is doubled. Starts with the Brass Key relic.",
    deck: ["lanternStrike", "lanternStrike", "lanternStrike", "lanternStrike", "wardingFlame", "wardingFlame",
      "wardingFlame", "heavyBell", "mistVeil", "beaconSmash"],
    relic: "brassKey",
  },
  cartographer: {
    id: "cartographer", name: "The Gale Cartographer", title: "Maps the winds between islands",
    hp: 74, color: "#7fe7d2", passive: "Draws 1 extra card on the first turn of each combat.",
    deck: ["galeSlash", "galeSlash", "galeSlash", "lanternStrike", "lanternStrike", "mistVeil", "mistVeil",
      "wardingFlame", "chartTheGale", "sootScreen"],
    relic: "windCompass",
  },
  alchemist: {
    id: "alchemist", name: "The Ember Alchemist", title: "Burns the storm, bottles the ash",
    hp: 78, color: "#ff7a59", passive: "Enemies start each combat with 2 Burn.",
    deck: ["emberToss", "emberToss", "emberToss", "lanternStrike", "lanternStrike", "wardingFlame", "wardingFlame",
      "oilAndWick", "volatileMixture", "sparkKindle"],
    relic: "ashVial",
  },
};

export function cardDef(id) {
  return CARDS[id];
}

export function cardFx(card) {
  const def = CARDS[card.id];
  if (!card.up) return def.fx;
  return Object.assign({}, def.fx, def.up || {});
}

export function cardText(card) {
  const def = CARDS[card.id];
  return card.up && def.upText ? def.upText : def.text;
}

export function cardName(card) {
  return CARDS[card.id].name + (card.up ? "+" : "");
}

export function makeCard(id, up) {
  return { uid: Math.random().toString(36).slice(2, 9), id, up: !!up };
}

export function rewardPool(classId) {
  return Object.keys(CARDS).filter((id) => {
    const def = CARDS[id];
    return !def.cls || def.cls === classId;
  });
}

export function rollRewardCards(rng, classId, count) {
  const pool = rewardPool(classId);
  const chosen = [];
  let guard = 0;
  while (chosen.length < count && guard++ < 200) {
    const rarity = rng.weighted([["common", 58], ["uncommon", 32], ["rare", 10]]);
    const ofRarity = pool.filter((id) => CARDS[id].rarity === rarity && !chosen.includes(id));
    if (ofRarity.length) chosen.push(rng.pick(ofRarity));
  }
  return chosen;
}
