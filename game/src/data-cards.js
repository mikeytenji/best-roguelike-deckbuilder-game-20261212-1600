// Emberlight Spire - the card pool.
// 39 distinct cards: attacks, skills and powers in three rarities, with
// multi-hit, area damage, status application, card draw, energy gain,
// exhaust and persistent powers. Every card has an upgraded form (name+)
// earned at rest sites and from lucky events.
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
