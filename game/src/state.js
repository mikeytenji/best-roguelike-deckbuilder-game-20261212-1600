// Emberlight Spire v2 - run state and the branching room map.
// A run climbs 15 floors of floating islands to the Storm Sovereign.
// The map is a clean column graph: rooms sit in four fixed lanes and
// paths only step to the same or a neighbouring lane, so the route up
// reads at a glance - no crossing spaghetti. Ascension levels make
// enemies tougher for a bigger score.

import { makeRng } from "./rng.js";
import { CLASSES, CARDS, makeCard, rollRewardCards, rewardPool } from "./data-cards.js";
import { RELICS, POTIONS, EVENTS } from "./data-relics.js";

export const MAP_FLOORS = 15; // floor 15 is the boss
export const ASCENSION_LEVELS = [
  { level: 0, name: "DAWN", text: "The classic climb" },
  { level: 1, name: "ASC 1", text: "Enemies +12% HP" },
  { level: 2, name: "ASC 2", text: "+12% HP, enemies +1 STR" },
  { level: 3, name: "ASC 3", text: "+36% HP, +1 STR, less healing" },
];
export const ROOM_LABELS = {
  battle: "BATTLE", elite: "ELITE", rest: "REST", shop: "SHOP",
  event: "EVENT", treasure: "TREASURE", boss: "BOSS",
};

export function newRun(classId, seedText, ascension) {
  const cls = CLASSES[classId];
  const asc = Math.max(0, Math.min(3, ascension || 0));
  const rng = makeRng(seedText + ":" + classId + ":asc" + asc);
  const run = {
    classId, seed: seedText, rng, ascension: asc,
    hp: cls.hp, maxHp: cls.hp, gold: 99,
    deck: cls.deck.map((id) => makeCard(id)),
    relics: [cls.relic], potions: ["fireFlask", "venomFlask", null],
    floor: 0, nodeId: null, map: null,
    kills: 0, cardsPlayed: 0, damageDealt: 0, turns: 0, startedAt: Date.now(),
    removeCost: 75, phoenixUsed: false, score: 0,
  };
  run.map = generateMap(rng);
  return run;
}

// Clean lane graph: four fixed lanes (x = 0.16 / 0.39 / 0.62 / 0.85).
// Each floor fills 3-4 lanes; a room links only upward to the same or
// a neighbouring lane, so paths braid gently and never cross the map.
export const MAP_LANES = [0.16, 0.39, 0.62, 0.85];
export function generateMap(rng) {
  const floors = [];
  let nextId = 0;
  for (let floor = 1; floor <= MAP_FLOORS; floor++) {
    const isBoss = floor === MAP_FLOORS;
    let lanes;
    if (isBoss) lanes = [1.5]; // boss sits centre-top, lane 1.5 = x 0.505
    else if (floor === 1) lanes = [0, 1, 2, 3];
    else {
      lanes = [0, 1, 2, 3].filter(() => rng.chance(0.86));
      if (lanes.length < 3) lanes = [0, 1, 2, 3].filter((l) => l !== rng.range(0, 3));
    }
    const row = lanes.map((lane, i) => ({
      id: nextId++, floor, lane,
      x: isBoss ? 0.505 : MAP_LANES[lane],
      type: roomTypeForFloor(rng, floor, i, lanes.length),
      next: [], visited: false,
    }));
    floors.push(row);
  }
  for (let f = 0; f < floors.length - 1; f++) {
    const row = floors[f];
    const above = floors[f + 1];
    for (const node of row) {
      const near = above
        .filter((t) => Math.abs(t.lane - node.lane) <= 1)
        .sort((a, b) => Math.abs(a.lane - node.lane) - Math.abs(b.lane - node.lane));
      const pool = near.length ? near : above;
      node.next.push(pool[0].id);
      if (pool[1] && rng.chance(0.55)) node.next.push(pool[1].id);
    }
    // Guarantee every room above is reachable from a neighbouring lane.
    for (const target of above) {
      const linked = row.some((n) => n.next.includes(target.id));
      if (!linked) {
        const nearest = row.slice()
          .sort((a, b) => Math.abs(a.lane - target.lane) - Math.abs(b.lane - target.lane))[0];
        if (!nearest.next.includes(target.id)) nearest.next.push(target.id);
      }
    }
    for (const node of row) node.next = Array.from(new Set(node.next));
  }
  const byId = {};
  for (const row of floors) for (const node of row) byId[node.id] = node;
  return { floors, byId };
}

function roomTypeForFloor(rng, floor, index, count) {
  if (floor === MAP_FLOORS) return "boss";
  if (floor === 1) return "battle";
  if (floor === MAP_FLOORS - 1) return index === Math.floor(count / 2) ? "rest" : rng.weighted([["rest", 2], ["shop", 1], ["battle", 1]]);
  if (floor === 7 && index === 1) return "treasure";
  if (floor === 11 && index === count - 1) return "elite";
  const weights = [
    ["battle", 44], ["elite", floor >= 4 ? 13 : 0], ["rest", 13],
    ["shop", 11], ["event", 14], ["treasure", 5],
  ];
  return rng.weighted(weights);
}

export function reachableNodes(run) {
  if (run.nodeId === null) return run.map.floors[0].map((n) => n.id);
  const current = run.map.byId[run.nodeId];
  return current ? current.next.slice() : [];
}

export function enterNode(run, nodeId) {
  const node = run.map.byId[nodeId];
  node.visited = true;
  run.nodeId = nodeId;
  run.floor = node.floor;
  return node;
}

export function hasRelic(run, id) {
  return run.relics.includes(id);
}

export function gainRelic(run, id) {
  if (run.relics.includes(id)) {
    run.gold += 40;
    return "Already owned - sold for 40 Gold.";
  }
  run.relics.push(id);
  if (id === "heartLantern") {
    run.maxHp += 12;
    run.hp = Math.min(run.maxHp, run.hp + 12);
  }
  return "Relic gained: " + RELICS[id].name;
}

export function rollRelic(run) {
  const unowned = Object.keys(RELICS).filter((id) => !run.relics.includes(id));
  if (!unowned.length) return null;
  return run.rng.pick(unowned);
}

export function gainPotion(run, id) {
  const slot = run.potions.indexOf(null);
  if (slot === -1) {
    run.gold += 20;
    return "Potion belt full - sold for 20 Gold.";
  }
  run.potions[slot] = id;
  return "Potion gained: " + POTIONS[id].name;
}

export function rollPotion(run) {
  return run.rng.pick(Object.keys(POTIONS));
}

export function battleRewards(run, kind) {
  const rng = run.rng;
  let gold = kind === "boss" ? 120 : kind === "elite" ? rng.range(38, 55) : rng.range(14, 26);
  if (hasRelic(run, "gildedAbacus")) gold = Math.round(gold * 1.25);
  if (hasRelic(run, "moonLantern")) gold = Math.round(gold * 1.1);
  const choices = hasRelic(run, "luckyCoin") ? 4 : 3;
  return {
    gold,
    cards: rollRewardCards(rng, run.classId, choices),
    relic: kind === "elite" || kind === "boss" ? rollRelic(run) : null,
    potion: rng.chance(0.35) ? rollPotion(run) : null,
  };
}

export function shopStock(run) {
  const rng = run.rng;
  const cards = rollRewardCards(rng, run.classId, 3).map((id) => ({
    id, price: cardPrice(rng, CARDS[id].rarity),
  }));
  const relicId = rollRelic(run);
  return {
    cards,
    relic: relicId ? { id: relicId, price: rng.range(140, 180) } : null,
    potion: { id: rollPotion(run), price: rng.range(45, 60) },
    removePrice: run.removeCost,
  };
}

function cardPrice(rng, rarity) {
  if (rarity === "rare") return rng.range(140, 175);
  if (rarity === "uncommon") return rng.range(75, 100);
  return rng.range(45, 65);
}

export function rollEvent(run) {
  return run.rng.pick(EVENTS);
}

// Resolve an event choice; returns a human-readable outcome line.
export function applyEventChoice(run, choice) {
  const fx = choice.fx || {};
  const notes = [];
  if (fx.hp) {
    run.hp += fx.hp;
    notes.push((fx.hp > 0 ? "Healed " : "Lost ") + Math.abs(fx.hp) + " HP.");
  }
  if (fx.heal) {
    const healed = Math.min(run.maxHp - run.hp, fx.heal);
    run.hp += healed;
    notes.push("Healed " + healed + " HP.");
  }
  if (fx.maxHp) {
    run.maxHp = Math.max(10, run.maxHp + fx.maxHp);
    run.hp = Math.min(run.hp, run.maxHp);
    notes.push((fx.maxHp > 0 ? "Gained " : "Lost ") + Math.abs(fx.maxHp) + " Max HP.");
  }
  if (fx.gold) {
    run.gold = Math.max(0, run.gold + fx.gold);
    notes.push((fx.gold > 0 ? "Gained " : "Paid ") + Math.abs(fx.gold) + " Gold.");
  }
  if (fx.relic) {
    const id = rollRelic(run);
    notes.push(id ? gainRelic(run, id) : "The bowl holds only echoes.");
  }
  if (fx.potion) notes.push(gainPotion(run, rollPotion(run)));
  if (fx.rareCard) {
    const rares = rewardPool(run.classId).filter((id) => CARDS[id].rarity === "rare");
    const id = run.rng.pick(rares);
    run.deck.push(makeCard(id));
    notes.push("Added " + CARDS[id].name + " to your deck.");
  }
  if (fx.upgradeRandom) {
    const plain = run.deck.filter((c) => !c.up);
    if (plain.length) {
      const card = run.rng.pick(plain);
      card.up = true;
      notes.push("Upgraded " + CARDS[card.id].name + "+.");
    } else notes.push("Every card already shines.");
  }
  if (fx.removeRandom && run.deck.length > 5) {
    const idx = run.rng.range(0, run.deck.length - 1);
    const removed = run.deck.splice(idx, 1)[0];
    notes.push("Removed " + CARDS[removed.id].name + " from your deck.");
  }
  if (run.hp <= 0) run.hp = 1; // events wound, they never kill outright
  return notes.join(" ") || "Nothing happens.";
}

export function runScore(run, won) {
  const minutes = Math.max(1, Math.round((Date.now() - run.startedAt) / 60000));
  let score = run.floor * 120 + run.kills * 45 + run.deck.length * 12 + run.relics.length * 90;
  score += Math.max(0, 400 - minutes * 8);
  score += (run.ascension || 0) * 600;
  if (won) score += 1500 + run.hp * 10;
  return score;
}

export function runGrade(run, won, score) {
  if (!won) return run.floor >= 11 ? "C" : run.floor >= 7 ? "D" : "E";
  if (score >= 5200) return "S";
  if (score >= 4400) return "A";
  if (score >= 3600) return "B";
  return "C";
}

export function formatRunTime(run) {
  const secs = Math.floor((Date.now() - run.startedAt) / 1000);
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return m + ":" + String(s).padStart(2, "0");
}
