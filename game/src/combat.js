// Emberlight Spire v2 - turn-based combat engine.
// Energy, hand, draw/discard/exhaust piles, block, status effects
// (Burn, Poison, Frost, Weak, Vulnerable, Strength, Dexterity, Frail,
// Regen, Thorns), Retain cards, Combo scaling, enemy intents that
// execute exactly as shown, potions and relic hooks.

import { cardFx, CARDS } from "./data-cards.js";
import { ENEMIES, rollEncounter, spawnEnemy, advanceIntent } from "./data-enemies.js";
import { hasRelic } from "./state.js";

export function startCombat(run, kind) {
  const rng = run.rng;
  const combat = {
    kind, turn: 0, energy: 0, maxEnergy: 3,
    hand: [], drawPile: rng.shuffle(run.deck.map((c) => ({ uid: c.uid, id: c.id, up: c.up }))),
    discardPile: [], exhaustPile: [],
    enemies: rollEncounter(rng, run.floor, kind).map((id) => spawnEnemy(rng, id, run.floor, run.ascension)),
    playerBlock: 0, str: 0, dex: 0, regen: 0, thorns: 0,
    emberEnergy: 0, blockPerTurn: 0, burnStays: false,
    tempo: false, tempoDraw: false, poisonPerTurn: 0, comboBest: 0,
    weak: 0, frail: 0, vuln: 0,
    cardsPlayedThisTurn: 0, firstBlockDoubled: false, mistCloakReady: hasRelic(run, "mistCloak"),
    log: [], over: false, won: false, busy: false,
  };
  // Relic and class opening effects.
  if (hasRelic(run, "brassKey")) combat.playerBlock += 8;
  if (hasRelic(run, "thornCrown")) combat.thorns += 3;
  if (hasRelic(run, "warDrum")) combat.str += 1;
  if (hasRelic(run, "prismGem")) { combat.str += 1; combat.dex += 1; }
  if (hasRelic(run, "dawnAnchor")) combat.blockPerTurn += 6;
  const opening = [
    [hasRelic(run, "ashVial") || run.classId === "alchemist", "burn", 2],
    [hasRelic(run, "venomCharm"), "poison", 3],
    [hasRelic(run, "frostHeart"), "frost", 2],
  ];
  for (const [active, status, amount] of opening) {
    if (active) for (const e of combat.enemies) e[status] += amount;
  }
  for (const e of combat.enemies) advanceIntent(e);
  beginPlayerTurn(run, combat, true);
  return combat;
}

export function beginPlayerTurn(run, combat, firstTurn) {
  combat.turn += 1;
  run.turns = (run.turns || 0) + 1;
  combat.cardsPlayedThisTurn = 0;
  if (combat.poisonPerTurn) {
    for (const e of livingEnemies(combat)) e.poison += combat.poisonPerTurn;
    combat.log.push("Venom Heart: Poison spreads to every spirit.");
  }
  if (!firstTurn) {
    combat.playerBlock = hasRelic(run, "ironWick") ? Math.floor(combat.playerBlock / 2) : 0;
  }
  combat.energy = combat.maxEnergy + combat.emberEnergy;
  if (firstTurn && hasRelic(run, "stormGlass")) combat.energy += 1;
  if (combat.blockPerTurn) gainBlock(run, combat, combat.blockPerTurn);
  if (combat.regen) {
    const healed = Math.min(run.maxHp - run.hp, combat.regen);
    run.hp += healed;
    if (healed > 0) combat.log.push("Regenerated " + healed + " HP.");
  }
  let drawCount = 5;
  if (hasRelic(run, "skyBoots")) drawCount += 1;
  if (firstTurn && (run.classId === "cartographer" || hasRelic(run, "windCompass"))) drawCount += 1;
  drawCards(run, combat, drawCount);
  combat.log.push("Turn " + combat.turn + " - your move, keeper.");
}

export function drawCards(run, combat, count) {
  for (let i = 0; i < count; i++) {
    if (combat.hand.length >= 10) return;
    if (!combat.drawPile.length) {
      if (!combat.discardPile.length) return;
      combat.drawPile = run.rng.shuffle(combat.discardPile);
      combat.discardPile = [];
      combat.log.push("Discard pile shuffled into the deck.");
    }
    combat.hand.push(combat.drawPile.pop());
  }
}

export function gainBlock(run, combat, amount) {
  let total = amount + combat.dex;
  if (combat.frail > 0) total = Math.floor(total * 0.75);
  if (run.classId === "keeper" && !combat.firstBlockDoubled && combat.turn <= 1) {
    total *= 2;
    combat.firstBlockDoubled = true;
    combat.log.push("Keeper's passive: first Block doubled!");
  }
  combat.playerBlock += Math.max(0, total);
  return Math.max(0, total);
}

function killEnemy(run, combat, enemy, events) {
  enemy.dead = true;
  run.kills += 1;
  events.push({ type: "enemyDie", uid: enemy.uid, name: enemy.name });
}
function damageEnemy(run, combat, enemy, raw, events) {
  let dmg = enemy.vuln > 0 ? Math.floor(raw * 1.5) : raw;
  const blocked = Math.min(enemy.block, dmg);
  enemy.block -= blocked;
  dmg -= blocked;
  enemy.hp -= dmg;
  run.damageDealt += dmg;
  events.push({ type: "enemyHit", uid: enemy.uid, amount: dmg, blocked });
  if (enemy.hp <= 0 && !enemy.dead) {
    killEnemy(run, combat, enemy, events);
    combat.log.push(enemy.name + " dissolves into sparks!");
  }
  return dmg;
}

export const livingEnemies = (combat) => combat.enemies.filter((e) => !e.dead && e.hp > 0);
export const enemyDef = (enemy) => ENEMIES[enemy.id];

// Play a hand card. Returns {ok, events} - events drive floating
// damage numbers, shakes and sounds in the renderer.
export function playCard(run, combat, handIndex, targetUid) {
  const card = combat.hand[handIndex];
  if (!card || combat.over || combat.busy) return { ok: false, events: [] };
  const def = CARDS[card.id];
  if (def.cost > combat.energy) return { ok: false, reason: "energy", events: [] };
  const fx = cardFx(card), events = [];
  const comboBefore = combat.cardsPlayedThisTurn; // COMBO counts cards before this one
  combat.energy -= def.cost;
  combat.hand.splice(handIndex, 1);
  combat.cardsPlayedThisTurn += 1;
  combat.comboBest = Math.max(combat.comboBest, combat.cardsPlayedThisTurn);
  run.cardsPlayed += 1;
  combat.log.push("Played " + def.name + (card.up ? "+" : "") +
    (comboBefore >= 2 ? " (COMBO x" + (comboBefore + 1) + "!)" : "") + ".");

  if (fx.selfDmg) {
    run.hp -= fx.selfDmg;
    events.push({ type: "playerHit", amount: fx.selfDmg, self: true });
  }
  if (fx.block) events.push({ type: "playerBlock", amount: gainBlock(run, combat, fx.block) });
  for (const key of ["str", "dex", "regen", "thorns", "blockPerTurn", "poisonPerTurn"]) {
    if (fx[key]) combat[key] += fx[key];
  }
  if (fx.ember) combat.emberEnergy += fx.ember;
  if (fx.burnStays) combat.burnStays = true;
  if (fx.tempo || fx.tempoDraw) combat.tempo = true;
  if (fx.tempoDraw) combat.tempoDraw = true;
  if (fx.energy) combat.energy += fx.energy;
  if (fx.heal) {
    const healed = Math.min(run.maxHp - run.hp, fx.heal);
    run.hp += healed;
    events.push({ type: "playerHeal", amount: healed });
  }
  if (fx.gold) {
    run.gold += fx.gold;
    events.push({ type: "gold", amount: fx.gold });
  }

  const targets = def.target === "all" ? livingEnemies(combat)
    : def.target === "enemy" ? livingEnemies(combat).filter((e) => e.uid === targetUid) : [];
  if (def.target === "enemy" && !targets.length && livingEnemies(combat).length) {
    targets.push(livingEnemies(combat)[0]);
  }
  let killedAny = false;
  for (const enemy of targets) {
    if (fx.dmg) {
      for (let h = 0; h < (fx.hits || 1) && !enemy.dead; h++) {
        let dmg = fx.dmg + combat.str;
        if (fx.comboPer) dmg += fx.comboPer * comboBefore;
        if (fx.frostBonus && enemy.frost > 0 && h === 0) dmg += fx.frostBonus;
        if (combat.weak > 0) dmg = Math.floor(dmg * 0.75);
        damageEnemy(run, combat, enemy, Math.max(0, dmg), events);
      }
    }
    for (const key of ["burn", "poison", "frost", "weak", "vuln"]) {
      if (fx[key]) enemy[key] += fx[key];
    }
    if (enemy.dead) killedAny = true;
  }
  if (fx.burnAll) for (const e of livingEnemies(combat)) e.burn += fx.burnAll;
  if (fx.goldOnKill && killedAny) {
    run.gold += fx.goldOnKill;
    events.push({ type: "gold", amount: fx.goldOnKill });
    combat.log.push("Storm Harvest: +" + fx.goldOnKill + " Gold.");
  }
  if (fx.draw) drawCards(run, combat, fx.draw);
  const nth = (n) => combat.cardsPlayedThisTurn % n === 0;
  if (hasRelic(run, "echoBell") && nth(3)) {
    drawCards(run, combat, 1);
    combat.log.push("Echo Bell rings: draw 1.");
  }
  if (combat.tempo && nth(3)) {
    combat.energy += 1;
    if (combat.tempoDraw) drawCards(run, combat, 1);
    combat.log.push("Rising Tempo: +1 Energy" + (combat.tempoDraw ? ", draw 1." : "."));
  }
  if (hasRelic(run, "tempoMetronome") && nth(4)) {
    drawCards(run, combat, 1);
    combat.log.push("Tempo Metronome ticks: draw 1.");
  }
  (def.type === "power" || fx.exhaust ? combat.exhaustPile : combat.discardPile).push(card);
  checkCombatEnd(run, combat, events);
  return { ok: true, events };
}

export function usePotion(run, combat, slot) {
  const id = run.potions[slot];
  if (!id || combat.over) return { ok: false, events: [] };
  const events = [];
  run.potions[slot] = null;
  const heal = (amount) => {
    const healed = Math.min(run.maxHp - run.hp, amount);
    run.hp += healed;
    events.push({ type: "playerHeal", amount: healed });
  };
  const block = (amount) => events.push({ type: "playerBlock", amount: gainBlock(run, combat, amount) });
  if (id === "fireFlask") {
    for (const e of livingEnemies(combat)) damageEnemy(run, combat, e, 12, events);
    combat.log.push("Fire Flask shatters over the storm spirits!");
  } else if (id === "stoneTonic") block(14);
  else if (id === "dawnElixir") heal(14);
  else if (id === "galeDraught") { combat.energy += 2; drawCards(run, combat, 2); }
  else if (id === "venomFlask") {
    for (const e of livingEnemies(combat)) e.poison += 7;
    combat.log.push("Venom Flask coats every spirit in poison!");
  } else if (id === "frostFlask") {
    for (const e of livingEnemies(combat)) e.frost += 4;
    block(8);
    combat.log.push("Frost Flask freezes the battlefield!");
  }
  checkCombatEnd(run, combat, events);
  return { ok: true, events };
}

function hurtPlayer(run, combat, raw, events, sourceName) {
  if (combat.mistCloakReady && raw > 0) {
    combat.mistCloakReady = false;
    combat.log.push("Mist Cloak swallows the first attack whole!");
    events.push({ type: "playerBlock", amount: 0, note: "MISS" });
    return 0;
  }
  let dmg = combat.vuln > 0 ? Math.floor(raw * 1.5) : raw;
  const blocked = Math.min(combat.playerBlock, dmg);
  combat.playerBlock -= blocked;
  dmg -= blocked;
  run.hp -= dmg;
  events.push({ type: "playerHit", amount: dmg, blocked });
  combat.log.push(dmg > 0 ? sourceName + " hits you for " + dmg + "."
    : sourceName + "'s attack breaks on your Block.");
  if (combat.thorns > 0 && raw > 0) events.push({ type: "thorns", amount: combat.thorns });
  return dmg;
}

// One damage-over-time tick (Burn decays, Poison never does). Returns
// true when the tick killed the enemy.
function tickDot(run, combat, enemy, key, events, logLine) {
  if (enemy[key] <= 0) return false;
  const amount = enemy[key];
  enemy.hp -= amount;
  events.push({ type: "enemyBurn", uid: enemy.uid, amount });
  combat.log.push(logLine(amount));
  if (key === "burn" && !combat.burnStays) enemy.burn = Math.max(0, enemy.burn - 1);
  if (enemy.hp <= 0) { killEnemy(run, combat, enemy, events); return true; }
  return false;
}

// End the player turn: discard the hand (Retain cards stay), then every
// enemy executes the intent it was showing, in order.
export function endPlayerTurn(run, combat) {
  const events = [];
  if (combat.over) return events;
  const retained = combat.hand.filter((c) => cardFx(c).retain);
  combat.discardPile.push(...combat.hand.filter((c) => !cardFx(c).retain));
  combat.hand = retained;
  if (retained.length) combat.log.push("Retain: " + retained.length + " card(s) stay in hand.");

  for (const enemy of livingEnemies(combat)) {
    if (tickDot(run, combat, enemy, "burn", events, (n) => enemy.name + " burns for " + n + ".")) continue;
    if (tickDot(run, combat, enemy, "poison", events,
      (n) => enemy.name + " suffers " + n + " Poison.")) continue;
    const intent = enemy.intent;
    if (!intent) continue;
    enemy.block = 0; // enemy block expires as it acts, like yours
    if (intent.kind === "attack") {
      for (let h = 0; h < (intent.hits || 1); h++) {
        let dmg = intent.dmg + enemy.str;
        if (enemy.weak > 0) dmg = Math.floor(dmg * 0.75);
        if (enemy.frost > 0) dmg = Math.max(0, dmg - enemy.frost); // FROST blunts every hit
        hurtPlayer(run, combat, Math.max(0, dmg), events, enemy.name);
        if (combat.thorns > 0) damageEnemy(run, combat, enemy, combat.thorns, events);
        if (run.hp <= 0) break;
      }
    } else if (intent.kind === "block") {
      enemy.block += intent.amount;
      combat.log.push(enemy.name + " gains " + intent.amount + " Block.");
      events.push({ type: "enemyBlock", uid: enemy.uid, amount: intent.amount });
    } else if (intent.kind === "buff") {
      enemy.str += intent.str;
      combat.log.push(enemy.name + " grows stronger (+" + intent.str + " Strength).");
      events.push({ type: "enemyBuff", uid: enemy.uid });
    } else if (intent.kind === "debuff") {
      for (const key of ["weak", "frail", "vuln"]) if (intent[key]) combat[key] += intent[key];
      combat.log.push(enemy.name + " hexes you!");
      events.push({ type: "playerDebuff" });
    } else if (intent.kind === "summon") {
      if (livingEnemies(combat).length < 3) {
        const minion = spawnEnemy(run.rng, run.rng.pick(["gustImp", "staticJelly", "sootMoth"]),
          run.floor, run.ascension);
        advanceIntent(minion);
        combat.enemies.push(minion);
        combat.log.push(enemy.name + " summons a " + minion.name + "!");
        events.push({ type: "summon", uid: minion.uid });
      } else {
        enemy.str += 2;
        combat.log.push(enemy.name + " howls for reinforcements that cannot come (+2 Strength).");
      }
    } else if (intent.kind === "steal") {
      combat.energy = Math.max(0, combat.energy - intent.energy);
      combat.log.push(enemy.name + " drains your lantern light!");
      events.push({ type: "steal" });
    } else if (intent.kind === "charge") {
      combat.log.push(enemy.name + " is CHARGING a devastating blow - block or burn it down!");
      events.push({ type: "charge", uid: enemy.uid });
    } else if (intent.kind === "heal") {
      const healed = Math.min(enemy.maxHp - enemy.hp, intent.amount);
      enemy.hp += healed;
      combat.log.push(enemy.name + " mends " + healed + " HP.");
      events.push({ type: "enemyHeal", uid: enemy.uid, amount: healed });
    }
    for (const key of ["weak", "vuln", "frost"]) if (enemy[key] > 0) enemy[key] -= 1;
    advanceIntent(enemy);
    if (run.hp <= 0) break;
  }
  for (const key of ["weak", "frail", "vuln"]) if (combat[key] > 0) combat[key] -= 1;
  reviveIfPhoenix(run, combat, events);
  checkCombatEnd(run, combat, events);
  if (!combat.over) beginPlayerTurn(run, combat, false);
  return events;
}

function reviveIfPhoenix(run, combat, events) {
  if (run.hp > 0 || !hasRelic(run, "phoenixFeather") || run.phoenixUsed) return false;
  run.phoenixUsed = true;
  run.hp = Math.max(1, Math.round(run.maxHp * 0.3));
  combat.log.push("The Phoenix Feather ignites - you rise from your own ashes!");
  if (events) events.push({ type: "revive" });
  return true;
}

export function checkCombatEnd(run, combat, events) {
  if (combat.over) return;
  if (run.hp <= 0) {
    if (reviveIfPhoenix(run, combat, events)) return;
    combat.over = true;
    combat.won = false;
    combat.log.push("The lantern goes dark...");
  } else if (livingEnemies(combat).length === 0) {
    combat.over = true;
    combat.won = true;
    combat.log.push("The storm breaks. The way up is clear.");
    const mend = Math.max(0, 5 + (hasRelic(run, "sunDial") ? 3 : 0) +
      (hasRelic(run, "moonLantern") ? 4 : 0) - ((run.ascension || 0) >= 3 ? 3 : 0));
    run.hp = Math.min(run.maxHp, run.hp + mend);
    combat.log.push("Your lantern mends you for " + mend + " HP after battle.");
  }
}
