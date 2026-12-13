// Emberlight Spire v2 - storm-spirit bestiary.
// Thirteen regular spirits, three elites and the final boss. Each enemy follows
// an intent pattern: the intent shown above it is exactly what it will do
// when you end your turn, so every turn is a planning puzzle.
//
// Intent kinds: attack (dmg x hits), block, buff (strength), debuff
// (weak / frail / vulnerable on the player), summon, steal (energy),
// charge (a huge attack next turn), heal.

export const ENEMIES = {
  gustImp: { name: "Gust Imp", hp: [20, 26], shape: "imp", hue: "#7fe7d2", scale: 0.85,
    blurb: "A giggling knot of wind that steals hats and lantern oil.",
    pattern: [{ kind: "attack", dmg: 5 }, { kind: "attack", dmg: 3, hits: 2 }, { kind: "debuff", weak: 1 }] },
  sootMoth: { name: "Soot Moth", hp: [22, 29], shape: "moth", hue: "#c9a7eb", scale: 0.9,
    blurb: "Its wings shed ash that dims every flame it touches.",
    pattern: [{ kind: "attack", dmg: 6 }, { kind: "block", amount: 8 }, { kind: "attack", dmg: 4, hits: 2 }] },
  cinderHound: { name: "Cinder Hound", hp: [27, 34], shape: "hound", hue: "#ff9e57", scale: 1.0,
    blurb: "It hunts by the smell of warm light.",
    pattern: [{ kind: "attack", dmg: 7 }, { kind: "buff", str: 2 }, { kind: "attack", dmg: 9 }] },
  rainWraith: { name: "Rain Wraith", hp: [26, 32], shape: "wraith", hue: "#6fb7ff", scale: 1.0,
    blurb: "A drowned bell-ringer who still tolls for ships that never came.",
    pattern: [{ kind: "debuff", frail: 2 }, { kind: "attack", dmg: 8 }, { kind: "attack", dmg: 5, hits: 2 }] },
  bellGolem: { name: "Bell Golem", hp: [39, 48], shape: "golem", hue: "#ffd166", scale: 1.15,
    blurb: "Cast from a fallen tower bell. Every step is a toll.",
    pattern: [{ kind: "block", amount: 12 }, { kind: "attack", dmg: 11 }, { kind: "charge" }, { kind: "attack", dmg: 18 }] },
  staticJelly: { name: "Static Jelly", hp: [24, 31], shape: "jelly", hue: "#f6e27a", scale: 0.95,
    blurb: "It drinks lightning and giggles in sparks.",
    pattern: [{ kind: "steal", energy: 1 }, { kind: "attack", dmg: 6 }, { kind: "attack", dmg: 2, hits: 3 }] },
  thornSeraph: { name: "Thorn Seraph", hp: [32, 39], shape: "seraph", hue: "#9be15d", scale: 1.05,
    blurb: "A garden spirit grown wild in the storm, all wing and briar.",
    pattern: [{ kind: "attack", dmg: 6 }, { kind: "heal", amount: 8 }, { kind: "attack", dmg: 5, hits: 2 }, { kind: "buff", str: 2 }] },
  voidLantern: { name: "Void Lantern", hp: [29, 36], shape: "voidlamp", hue: "#b388ff", scale: 1.0,
    blurb: "A lantern that burns darkness instead of oil.",
    pattern: [{ kind: "debuff", vuln: 2 }, { kind: "attack", dmg: 10 }, { kind: "block", amount: 10 }, { kind: "attack", dmg: 6, hits: 2 }] },
  hailKnight: { name: "Hail Knight", hp: [37, 46], shape: "knight", hue: "#aee2ff", scale: 1.1,
    blurb: "Armor of packed hail, honor of a winter that never ended.",
    pattern: [{ kind: "attack", dmg: 8 }, { kind: "block", amount: 14 }, { kind: "attack", dmg: 6, hits: 2 }] },
  emberWitch: { name: "Ember Witch", hp: [31, 37], shape: "witch", hue: "#ff7a59", scale: 1.0,
    blurb: "She reads fortunes in ash and always collects.",
    pattern: [{ kind: "summon" }, { kind: "attack", dmg: 7 }, { kind: "debuff", weak: 2 }, { kind: "attack", dmg: 11 }] },

  dawnSerpent: { name: "Dawn Serpent", hp: [30, 38], shape: "serpent", hue: "#65b81e", scale: 1.05,
    blurb: "It coils around sunbeams and squeezes the light out of them.",
    pattern: [{ kind: "attack", dmg: 8 }, { kind: "debuff", weak: 1 }, { kind: "attack", dmg: 5, hits: 2 }, { kind: "buff", str: 2 }] },
  prismOwl: { name: "Prism Owl", hp: [28, 35], shape: "owl", hue: "#38b6e8", scale: 1.0,
    blurb: "Its eyes split dawn into seven colors, none of them kind.",
    pattern: [{ kind: "debuff", vuln: 1 }, { kind: "attack", dmg: 9 }, { kind: "block", amount: 10 }, { kind: "attack", dmg: 4, hits: 3 }] },
  tideCrab: { name: "Tide Crab", hp: [40, 49], shape: "crab", hue: "#ff7a59", scale: 1.1,
    blurb: "It pinches islands loose from the sky, one claw at a time.",
    pattern: [{ kind: "block", amount: 13 }, { kind: "attack", dmg: 10 }, { kind: "attack", dmg: 6, hits: 2 }, { kind: "heal", amount: 7 }] },

  // ---- elites -------------------------------------------------------------
  galeDragon: { name: "Gale Dragon", hp: [78, 88], shape: "dragon", hue: "#2ec4a6", scale: 1.4, elite: true,
    blurb: "A winged river of wind that hoards other people's mornings.",
    pattern: [{ kind: "attack", dmg: 11 }, { kind: "charge" }, { kind: "attack", dmg: 24 },
      { kind: "debuff", frail: 2 }, { kind: "attack", dmg: 6, hits: 3 }] },
  tempestAbbot: { name: "Tempest Abbot", hp: [71, 80], shape: "abbot", hue: "#ffd166", scale: 1.35, elite: true,
    blurb: "He preaches the storm's gospel with a censer of lightning.",
    pattern: [{ kind: "buff", str: 3 }, { kind: "attack", dmg: 12 }, { kind: "attack", dmg: 5, hits: 3 },
      { kind: "block", amount: 18 }, { kind: "attack", dmg: 16 }] },
  mirrorMarauder: { name: "Mirror Marauder", hp: [65, 73], shape: "marauder", hue: "#e0e7ff", scale: 1.3, elite: true,
    blurb: "A sky-pirate whose mirror shield throws your own light back.",
    pattern: [{ kind: "block", amount: 16 }, { kind: "attack", dmg: 10 }, { kind: "steal", energy: 1 },
      { kind: "attack", dmg: 6, hits: 2 }, { kind: "charge" }, { kind: "attack", dmg: 22 }] },

  // ---- the boss at the top of the spire -----------------------------------
  stormSovereign: { name: "THE STORM SOVEREIGN", hp: [150, 150], shape: "sovereign", hue: "#ff5d8f", scale: 1.65, boss: true,
    blurb: "The crown of the storm. Snuff it out and dawn returns to the islands.",
    pattern: [{ kind: "attack", dmg: 13 }, { kind: "summon" }, { kind: "debuff", vuln: 2 },
      { kind: "attack", dmg: 6, hits: 3 }, { kind: "block", amount: 24 }, { kind: "charge" },
      { kind: "attack", dmg: 30 }, { kind: "buff", str: 3 }] },
};

export const REGULAR_ENEMIES = Object.keys(ENEMIES).filter((id) => !ENEMIES[id].elite && !ENEMIES[id].boss);
export const ELITE_ENEMIES = Object.keys(ENEMIES).filter((id) => ENEMIES[id].elite);

export function intentLabel(intent, enemy) {
  if (!intent) return "";
  const str = enemy ? enemy.str || 0 : 0;
  switch (intent.kind) {
    case "attack": {
      const per = intent.dmg + str;
      return intent.hits && intent.hits > 1
        ? "INTENT: ATTACK " + per + " x" + intent.hits
        : "INTENT: ATTACK " + per;
    }
    case "block": return "INTENT: BLOCK +" + intent.amount;
    case "buff": return "INTENT: STRENGTH +" + intent.str;
    case "debuff":
      if (intent.weak) return "INTENT: WEAKEN YOU";
      if (intent.frail) return "INTENT: FRAIL YOU";
      return "INTENT: VULNERABLE YOU";
    case "summon": return "INTENT: SUMMON";
    case "steal": return "INTENT: STEAL ENERGY";
    case "charge": return "INTENT: CHARGING...";
    case "heal": return "INTENT: HEAL " + intent.amount;
    default: return "INTENT: ???";
  }
}

export function intentIcon(intent) {
  if (!intent) return "?";
  switch (intent.kind) {
    case "attack": return "SWORD";
    case "block": return "SHIELD";
    case "buff": return "UP";
    case "debuff": return "HEX";
    case "summon": return "CALL";
    case "steal": return "DRAIN";
    case "charge": return "CHARGE";
    case "heal": return "MEND";
    default: return "?";
  }
}

// Pick the encounter for a room. Later floors are tougher and more crowded.
export function rollEncounter(rng, floor, kind) {
  if (kind === "boss") return ["stormSovereign"];
  if (kind === "elite") return [rng.pick(ELITE_ENEMIES)];
  const count = floor < 2 ? rng.weighted([[1, 55], [2, 45]])
    : floor < 6 ? rng.weighted([[2, 65], [3, 35]])
    : rng.weighted([[2, 40], [3, 60]]);
  const squad = [];
  for (let i = 0; i < count; i++) {
    // Early floors meet the gentler spirits; the whole bestiary opens up later.
    const pool = floor < 3
      ? ["gustImp", "sootMoth", "cinderHound", "staticJelly"]
      : REGULAR_ENEMIES;
    squad.push(rng.pick(pool));
  }
  return squad;
}

export function spawnEnemy(rng, id, floor, ascension) {
  const def = ENEMIES[id];
  const asc = ascension || 0;
  const baseHp = rng.range(def.hp[0], def.hp[1]);
  const scaleRate = def.boss ? 0 : def.elite ? 0.015 : 0.03;
  // Ascension really bites: +12% enemy HP per level, boss included.
  const scaled = Math.round(baseHp * (1 + Math.max(0, floor - 1) * scaleRate) * (1 + asc * 0.12));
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
  // The Sovereign enrages below half health: its pattern speeds up.
  if (def.boss && !enemy.enraged && enemy.hp <= enemy.maxHp / 2) {
    enemy.enraged = true;
    enemy.str += 3;
  }
  return enemy.intent;
}
