// Emberlight Spire v2 - storm-spirit bestiary: thirteen regular
// spirits, three elites and the final boss. Each enemy follows an
// intent pattern: the intent shown above it is exactly what it will
// do when you end your turn, so every turn is a planning puzzle.
//
// Rows are [id, name, hpLo, hpHi, shape, hue, scale, flag, blurb,
// pattern]; flag is "elite", "boss" or null. Pattern codes: a5 attack
// 5, a3x2 attack 3 twice, b8 block 8, s2 strength +2, w1/f2/v2 apply
// Weak/Frail/Vulnerable, h8 heal 8, t1 steal 1 energy, u summon,
// c charge a huge attack next turn.

const ENEMY_ROWS = [
  ["gustImp", "Gust Imp", 20, 26, "imp", "#7fe7d2", 0.85, null,
    "A giggling knot of wind that steals hats and lantern oil.", ["a5", "a3x2", "w1"]],
  ["sootMoth", "Soot Moth", 22, 29, "moth", "#c9a7eb", 0.9, null,
    "Its wings shed ash that dims every flame it touches.", ["a6", "b8", "a4x2"]],
  ["cinderHound", "Cinder Hound", 27, 34, "hound", "#ff9e57", 1, null,
    "It hunts by the smell of warm light.", ["a7", "s2", "a9"]],
  ["rainWraith", "Rain Wraith", 26, 32, "wraith", "#6fb7ff", 1, null,
    "A drowned bell-ringer who still tolls for ships that never came.", ["f2", "a8", "a5x2"]],
  ["bellGolem", "Bell Golem", 39, 48, "golem", "#ffd166", 1.15, null,
    "Cast from a fallen tower bell. Every step is a toll.", ["b12", "a11", "c", "a18"]],
  ["staticJelly", "Static Jelly", 24, 31, "jelly", "#f6e27a", 0.95, null,
    "It drinks lightning and giggles in sparks.", ["t1", "a6", "a2x3"]],
  ["thornSeraph", "Thorn Seraph", 32, 39, "seraph", "#9be15d", 1.05, null,
    "A garden spirit grown wild in the storm, all wing and briar.", ["a6", "h8", "a5x2", "s2"]],
  ["voidLantern", "Void Lantern", 29, 36, "voidlamp", "#b388ff", 1, null,
    "A lantern that burns darkness instead of oil.", ["v2", "a10", "b10", "a6x2"]],
  ["hailKnight", "Hail Knight", 37, 46, "knight", "#aee2ff", 1.1, null,
    "Armor of packed hail, honor of a winter that never ended.", ["a8", "b14", "a6x2"]],
  ["emberWitch", "Ember Witch", 31, 37, "witch", "#ff7a59", 1, null,
    "She reads fortunes in ash and always collects.", ["u", "a7", "w2", "a11"]],
  ["dawnSerpent", "Dawn Serpent", 30, 38, "serpent", "#65b81e", 1.05, null,
    "It coils around sunbeams and squeezes the light out of them.", ["a8", "w1", "a5x2", "s2"]],
  ["prismOwl", "Prism Owl", 28, 35, "owl", "#38b6e8", 1, null,
    "Its eyes split dawn into seven colors, none of them kind.", ["v1", "a9", "b10", "a4x3"]],
  ["tideCrab", "Tide Crab", 40, 49, "crab", "#ff7a59", 1.1, null,
    "It pinches islands loose from the sky, one claw at a time.", ["b13", "a10", "a6x2", "h7"]],
  ["galeDragon", "Gale Dragon", 78, 88, "dragon", "#2ec4a6", 1.4, "elite",
    "A winged river of wind that hoards other people's mornings.",
    ["a11", "c", "a24", "f2", "a6x3"]],
  ["tempestAbbot", "Tempest Abbot", 71, 80, "abbot", "#ffd166", 1.35, "elite",
    "He preaches the storm's gospel with a censer of lightning.",
    ["s3", "a12", "a5x3", "b18", "a16"]],
  ["mirrorMarauder", "Mirror Marauder", 65, 73, "marauder", "#e0e7ff", 1.3, "elite",
    "A sky-pirate whose mirror shield throws your own light back.",
    ["b16", "a10", "t1", "a6x2", "c", "a22"]],
  ["stormSovereign", "THE STORM SOVEREIGN", 150, 150, "sovereign", "#ff5d8f", 1.65, "boss",
    "The crown of the storm. Snuff it out and dawn returns to the islands.",
    ["a13", "u", "v2", "a6x3", "b24", "c", "a30", "s3"]],
];

function intentOf(code) {
  const n = Number(code.slice(1).split("x")[0]);
  switch (code[0]) {
    case "a": {
      const hits = Number(code.split("x")[1] || 1);
      return hits > 1 ? { kind: "attack", dmg: n, hits } : { kind: "attack", dmg: n };
    }
    case "b": return { kind: "block", amount: n };
    case "s": return { kind: "buff", str: n };
    case "w": return { kind: "debuff", weak: n };
    case "f": return { kind: "debuff", frail: n };
    case "v": return { kind: "debuff", vuln: n };
    case "h": return { kind: "heal", amount: n };
    case "t": return { kind: "steal", energy: n };
    case "u": return { kind: "summon" };
    default: return { kind: "charge" };
  }
}

export const ENEMIES = {};
for (const [id, name, lo, hi, shape, hue, scale, flag, blurb, pattern] of ENEMY_ROWS) {
  ENEMIES[id] = { name, hp: [lo, hi], shape, hue, scale, blurb, pattern: pattern.map(intentOf) };
  if (flag) ENEMIES[id][flag] = true;
}
export const REGULAR_ENEMIES = Object.keys(ENEMIES).filter((id) => !ENEMIES[id].elite && !ENEMIES[id].boss);
export const ELITE_ENEMIES = Object.keys(ENEMIES).filter((id) => ENEMIES[id].elite);

export function intentLabel(intent, enemy) {
  if (!intent) return "";
  const str = enemy ? enemy.str || 0 : 0;
  switch (intent.kind) {
    case "attack": {
      const per = intent.dmg + str;
      return "INTENT: ATTACK " + per + (intent.hits > 1 ? " x" + intent.hits : "");
    }
    case "block": return "INTENT: BLOCK +" + intent.amount;
    case "buff": return "INTENT: STRENGTH +" + intent.str;
    case "debuff":
      return "INTENT: " + (intent.weak ? "WEAKEN YOU" : intent.frail ? "FRAIL YOU" : "VULNERABLE YOU");
    case "summon": return "INTENT: SUMMON";
    case "steal": return "INTENT: STEAL ENERGY";
    case "charge": return "INTENT: CHARGING...";
    case "heal": return "INTENT: HEAL " + intent.amount;
    default: return "INTENT: ???";
  }
}

const INTENT_ICONS = { attack: "SWORD", block: "SHIELD", buff: "UP", debuff: "HEX",
  summon: "CALL", steal: "DRAIN", charge: "CHARGE", heal: "MEND" };
export const intentIcon = (intent) => (intent && INTENT_ICONS[intent.kind]) || "?";

// Pick the encounter for a room; later floors are tougher and more crowded.
export function rollEncounter(rng, floor, kind) {
  if (kind === "boss") return ["stormSovereign"];
  if (kind === "elite") return [rng.pick(ELITE_ENEMIES)];
  const count = floor < 2 ? rng.weighted([[1, 55], [2, 45]])
    : floor < 6 ? rng.weighted([[2, 65], [3, 35]]) : rng.weighted([[2, 40], [3, 60]]);
  // Early floors meet the gentler spirits; the whole bestiary opens up later.
  const pool = floor < 3 ? ["gustImp", "sootMoth", "cinderHound", "staticJelly"] : REGULAR_ENEMIES;
  return Array.from({ length: count }, () => rng.pick(pool));
}

export function spawnEnemy(rng, id, floor, ascension) {
  const def = ENEMIES[id], asc = ascension || 0;
  const scaleRate = def.boss ? 0 : def.elite ? 0.015 : 0.03;
  // Ascension really bites: +12% enemy HP per level, boss included.
  const scaled = Math.round(rng.range(def.hp[0], def.hp[1]) *
    (1 + Math.max(0, floor - 1) * scaleRate) * (1 + asc * 0.12));
  return {
    uid: Math.random().toString(36).slice(2, 9),
    id, name: def.name, hp: scaled, maxHp: scaled, block: 0,
    burn: 0, poison: 0, frost: 0, weak: 0, vuln: 0, str: asc >= 2 ? 1 : 0,
    intentIndex: rng.range(0, def.pattern.length - 1),
    intent: null, enraged: false, flash: 0,
  };
}

export function advanceIntent(enemy) {
  const def = ENEMIES[enemy.id];
  enemy.intent = def.pattern[enemy.intentIndex % def.pattern.length];
  enemy.intentIndex += 1;
  // The Sovereign enrages below half health.
  if (def.boss && !enemy.enraged && enemy.hp <= enemy.maxHp / 2) {
    enemy.enraged = true;
    enemy.str += 3;
  }
  return enemy.intent;
}
