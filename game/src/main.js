// Emberlight Spire v2 - game controller (DAWN edition).
// Wires the title poster, map, combat, reward, shop, rest, event,
// treasure and victory screens together; resolves card plays and
// enemy turns with floating damage numbers, particles, shakes and
// synthesized sound. Ascension difficulty is chosen on the title.
//
// A ?scene=title|combat|map|victory&seed=... URL opens a staged moment
// of a real run (used for the entry screenshots); normal play needs
// no parameters at all.

import { CARDS, CLASSES, makeCard } from "./data-cards.js";
import { RELICS, POTIONS } from "./data-relics.js";
import { newRun, enterNode, battleRewards, shopStock, rollEvent, applyEventChoice,
  gainRelic, rollRelic, gainPotion, runScore, runGrade, formatRunTime, hasRelic } from "./state.js";
import { startCombat, playCard, usePotion, endPlayerTurn, livingEnemies } from "./combat.js";
import { spawnEnemy, advanceIntent } from "./data-enemies.js";
import { titleHtml, mapHtml, combatHtml, rewardHtml, shopHtml, restHtml,
  eventHtml, treasureHtml, deckOverlayHtml, endHtml, esc } from "./render.js";
import { bindKeyboard } from "./input.js";
import { sfx, startMusic, stopMusic, setMuted, isMuted } from "./audio.js";
import { randomSeedText } from "./rng.js";

const stage = document.getElementById("stage");

const app = {
  screen: "title",
  selectedClass: "keeper",
  ascension: 0,
  seedText: randomSeedText(),
  run: null,
  combat: null,
  selectedIndex: null,
  reward: null,
  shop: null,
  event: null,
  treasure: null,
  overlay: null, // {title, action, filter}
  toast: null,
  toastTimer: null,
};

function fitStage() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  stage.style.transform = "scale(" + scale + ")";
}
window.addEventListener("resize", fitStage);
fitStage();

function toast(message) {
  app.toast = message;
  clearTimeout(app.toastTimer);
  app.toastTimer = setTimeout(() => { app.toast = null; render(); }, 3400);
}

function render() {
  let html = "";
  if (app.screen === "title") html = titleHtml(app.selectedClass, app.seedText, app.ascension);
  else if (app.screen === "map") html = mapHtml(app.run);
  else if (app.screen === "combat") html = combatHtml(app.run, app.combat, app.selectedIndex);
  else if (app.screen === "reward") html = rewardHtml(app.run, app.reward);
  else if (app.screen === "shop") html = shopHtml(app.run, app.shop);
  else if (app.screen === "rest") html = restHtml(app.run);
  else if (app.screen === "event") html = eventHtml(app.run, app.event);
  else if (app.screen === "treasure") html = treasureHtml(app.run, app.treasure.relic, app.treasure.gold);
  else if (app.screen === "end") {
    const score = runScore(app.run, app.won);
    html = endHtml(app.run, app.won, score, formatRunTime(app.run), runGrade(app.run, app.won, score));
  }
  if (app.overlay && app.run) {
    html += deckOverlayHtml(app.run, app.overlay.title, app.overlay.action, app.overlay.filter);
  }
  if (app.toast) html += '<div class="toast">' + esc(app.toast) + "</div>";
  stage.innerHTML = html;
}

// ---------- floating numbers, particles, shakes ----------
function fighterCenter(uid) {
  const el = document.getElementById(uid === "player" ? "fighter-player" : "fighter-" + uid);
  if (!el) return { x: 640, y: 300 };
  const stageRect = stage.getBoundingClientRect();
  const rect = el.getBoundingClientRect();
  const scale = stageRect.width / 1280;
  return {
    x: (rect.left + rect.width / 2 - stageRect.left) / scale,
    y: (rect.top + rect.height / 3 - stageRect.top) / scale,
  };
}

function floater(uid, text, color, size) {
  const pos = fighterCenter(uid);
  const el = document.createElement("div");
  el.className = "floater";
  el.textContent = text;
  el.style.left = (pos.x + (Math.random() * 50 - 25)) + "px";
  el.style.top = pos.y + "px";
  el.style.color = color;
  if (size) el.style.fontSize = size + "px";
  stage.appendChild(el);
  setTimeout(() => el.remove(), 1100);
}

function burst(uid, color, count) {
  const pos = fighterCenter(uid);
  for (let i = 0; i < (count || 12); i++) {
    const el = document.createElement("div");
    el.className = "particle";
    el.style.left = pos.x + "px";
    el.style.top = pos.y + "px";
    el.style.background = color;
    el.style.setProperty("--dx", Math.round(Math.random() * 190 - 95) + "px");
    el.style.setProperty("--dy", Math.round(Math.random() * 150 - 105) + "px");
    stage.appendChild(el);
    setTimeout(() => el.remove(), 850);
  }
}

function shake() {
  stage.classList.remove("shake");
  void stage.offsetWidth;
  stage.classList.add("shake");
}

function flashFighter(uid) {
  const el = document.getElementById(uid === "player" ? "fighter-player" : "fighter-" + uid);
  if (!el) return;
  el.classList.add("hit-flash");
  setTimeout(() => el.classList.remove("hit-flash"), 260);
}

function playEvents(events) {
  let delay = 0;
  for (const ev of events) {
    const at = delay;
    delay += 130;
    setTimeout(() => {
      if (ev.type === "enemyHit") {
        flashFighter(ev.uid);
        floater(ev.uid, ev.amount > 0 ? "-" + ev.amount : "BLOCKED", ev.amount > 0 ? "#ffe08a" : "#aee2ff", ev.amount >= 14 ? 48 : 38);
        burst(ev.uid, "#ffb347", ev.amount >= 14 ? 18 : 10);
        if (ev.amount >= 14) { sfx.heavyHit(); shake(); } else sfx.hit();
      } else if (ev.type === "enemyBurn") {
        floater(ev.uid, "BURN -" + ev.amount, "#ff7a59", 30);
        burst(ev.uid, "#ff7a59", 10);
        sfx.burn();
      } else if (ev.type === "enemyDie") {
        burst(ev.uid, "#ffe9a8", 26);
        floater(ev.uid, "SNUFFED!", "#ffe9a8", 34);
        sfx.enemyDie();
      } else if (ev.type === "playerHit") {
        flashFighter("player");
        floater("player", ev.amount > 0 ? "-" + ev.amount : "BLOCKED", ev.amount > 0 ? "#ff8fa3" : "#aee2ff", 40);
        if (ev.amount > 0) { sfx.hurt(); shake(); } else sfx.block();
      } else if (ev.type === "playerBlock") {
        floater("player", ev.note || ("BLOCK +" + ev.amount), "#aee2ff", 30);
        sfx.block();
      } else if (ev.type === "playerHeal") {
        floater("player", "+" + ev.amount + " HP", "#7fe7d2", 32);
        sfx.heal();
      } else if (ev.type === "gold") {
        floater("player", "+" + ev.amount + " GOLD", "#ffe08a", 30);
        sfx.gold();
      } else if (ev.type === "enemyBlock") {
        floater(ev.uid, "BLOCK +" + ev.amount, "#aee2ff", 28);
      } else if (ev.type === "enemyBuff") {
        floater(ev.uid, "STR UP!", "#ff8fa3", 30);
      } else if (ev.type === "enemyHeal") {
        floater(ev.uid, "+" + ev.amount + " HP", "#7fe7d2", 30);
      } else if (ev.type === "playerDebuff") {
        floater("player", "HEXED!", "#c9a7eb", 32);
      } else if (ev.type === "summon") {
        floater(ev.uid, "SUMMONED!", "#c9a7eb", 30);
        burst(ev.uid, "#c9a7eb", 16);
      } else if (ev.type === "charge") {
        floater(ev.uid, "CHARGING!", "#ff5d8f", 36);
      } else if (ev.type === "steal") {
        floater("player", "ENERGY DRAINED", "#f6e27a", 28);
      } else if (ev.type === "revive") {
        floater("player", "PHOENIX RISES!", "#ffb347", 42);
        burst("player", "#ffb347", 30);
        sfx.power();
      }
    }, at);
  }
  return delay;
}

// ---------- run flow ----------
function beginRun(classId, seedText, ascension) {
  app.run = newRun(classId, seedText, ascension === undefined ? app.ascension : ascension);
  app.combat = null;
  app.selectedIndex = null;
  app.overlay = null;
  app.screen = "map";
  sfx.power();
  render();
  toast("Floor 1: pick an orange room. The Storm Sovereign waits on floor 15.");
}

function enterRoom(nodeId) {
  const run = app.run;
  const node = enterNode(run, nodeId);
  sfx.click();
  if (node.type === "battle" || node.type === "elite" || node.type === "boss") {
    app.combat = startCombat(run, node.type);
    app.selectedIndex = null;
    app.screen = "combat";
    render();
    if (node.type === "boss") toast("THE STORM SOVEREIGN - snuff it out and dawn returns!");
    else if (node.type === "elite") toast("ELITE! Win for a relic.");
  } else if (node.type === "rest") {
    app.screen = "rest";
    render();
  } else if (node.type === "shop") {
    app.shop = shopStock(run);
    app.screen = "shop";
    render();
  } else if (node.type === "event") {
    app.event = rollEvent(run);
    app.screen = "event";
    render();
  } else if (node.type === "treasure") {
    const relic = rollRelic(run);
    const gold = run.rng.range(35, 60);
    run.gold += gold;
    if (relic) gainRelic(run, relic);
    app.treasure = { relic, gold };
    app.screen = "treasure";
    sfx.gold();
    render();
  }
}

function afterCombat() {
  const run = app.run;
  const combat = app.combat;
  if (!combat.won) {
    app.won = false;
    app.screen = "end";
    stopMusic();
    sfx.defeat();
    render();
    return;
  }
  if (combat.kind === "boss") {
    app.won = true;
    app.screen = "end";
    stopMusic();
    sfx.victory();
    render();
    return;
  }
  app.reward = battleRewards(run, combat.kind);
  run.gold += app.reward.gold;
  if (app.reward.relic) gainRelic(run, app.reward.relic);
  if (app.reward.potion) gainPotion(run, app.reward.potion);
  app.screen = "reward";
  sfx.victory();
  render();
}

function tryPlayCard(index, targetUid) {
  const combat = app.combat;
  const card = combat.hand[index];
  if (!card) return;
  const def = CARDS[card.id];
  if (def.cost > combat.energy) {
    toast("Not enough ENERGY for " + def.name + " (costs " + def.cost + ", you have " + combat.energy + ").");
    return;
  }
  if (def.target === "enemy" && !targetUid && livingEnemies(combat).length > 1) {
    app.selectedIndex = index;
    sfx.cardPick();
    render();
    return;
  }
  const result = playCard(app.run, combat, index, targetUid);
  app.selectedIndex = null;
  sfx.cardPlay();
  if (def.type === "power") sfx.power();
  render();
  playEvents(result.events);
  if (combat.over) setTimeout(afterCombat, 950);
}

function doEndTurn() {
  const combat = app.combat;
  if (!combat || combat.busy || combat.over) return;
  combat.busy = true;
  app.selectedIndex = null;
  render();
  const events = endPlayerTurn(app.run, combat);
  const wait = playEvents(events);
  setTimeout(() => {
    combat.busy = false;
    if (combat.over) afterCombat();
    else {
      sfx.turnStart();
      render();
    }
  }, Math.max(650, wait + 350));
}

// ---------- actions ----------
const actions = {
  "pick-class": (el) => { app.selectedClass = el.dataset.class; sfx.click(); render(); },
  "pick-asc": (el) => { app.ascension = Number(el.dataset.asc); sfx.click(); render(); },
  "start-run": () => {
    const input = document.getElementById("seed-input");
    const seed = input && input.value.trim() ? input.value.trim() : randomSeedText();
    app.seedText = seed;
    beginRun(app.selectedClass, seed);
  },
  "enter-node": (el) => enterRoom(Number(el.dataset.node)),
  "hand-card": (el) => tryPlayCard(Number(el.dataset.index), null),
  "target-enemy": (el) => {
    if (app.selectedIndex !== null) tryPlayCard(app.selectedIndex, el.dataset.uid);
  },
  "end-turn": () => doEndTurn(),
  "potion": (el) => {
    if (app.screen !== "combat" || !app.combat || app.combat.busy) {
      toast("Potions are used in combat - click one during a battle.");
      return;
    }
    const result = usePotion(app.run, app.combat, Number(el.dataset.slot));
    if (result.ok) {
      sfx.cardPlay();
      render();
      playEvents(result.events);
      if (app.combat.over) setTimeout(afterCombat, 950);
    }
  },
  "take-reward-card": (el) => {
    const id = app.reward.cards[Number(el.dataset.index)];
    app.run.deck.push(makeCard(id));
    toast(CARDS[id].name + " added to your deck (" + app.run.deck.length + " cards).");
    app.screen = "map";
    sfx.cardPick();
    render();
  },
  "skip-reward": () => { app.screen = "map"; render(); },
  "leave-room": () => { app.screen = "map"; sfx.click(); render(); },
  "buy-card": (el) => {
    const item = app.shop.cards[Number(el.dataset.index)];
    if (app.run.gold < item.price) { toast("Not enough gold."); return; }
    app.run.gold -= item.price;
    item.sold = true;
    app.run.deck.push(makeCard(item.id));
    sfx.gold();
    toast("Bought " + CARDS[item.id].name + ".");
    render();
  },
  "buy-relic": () => {
    if (!app.shop.relic || app.run.gold < app.shop.relic.price) { toast("Not enough gold."); return; }
    app.run.gold -= app.shop.relic.price;
    toast(gainRelic(app.run, app.shop.relic.id));
    app.shop.relic = null;
    sfx.power();
    render();
  },
  "buy-potion": () => {
    if (!app.shop.potion || app.run.gold < app.shop.potion.price) { toast("Not enough gold."); return; }
    app.run.gold -= app.shop.potion.price;
    toast(gainPotion(app.run, app.shop.potion.id));
    app.shop.potion.sold = true;
    sfx.gold();
    render();
  },
  "shop-remove": () => {
    if (app.run.gold < app.shop.removePrice) { toast("Not enough gold to remove a card."); return; }
    app.overlay = { title: "REMOVE A CARD FOREVER", action: "remove-card", filter: null };
    render();
  },
  "remove-card": (el) => {
    const removed = app.run.deck.splice(Number(el.dataset.index), 1)[0];
    app.run.gold -= app.shop.removePrice;
    app.run.removeCost += 25;
    app.shop.removePrice = app.run.removeCost;
    app.overlay = null;
    toast("Removed " + CARDS[removed.id].name + " from your deck.");
    render();
  },
  "rest-heal": () => {
    const heal = Math.round(app.run.maxHp * 0.3);
    const healed = Math.min(app.run.maxHp - app.run.hp, heal);
    app.run.hp += healed;
    app.screen = "map";
    sfx.heal();
    toast("Rested. Healed " + healed + " HP.");
    render();
  },
  "rest-upgrade": () => {
    app.overlay = { title: "UPGRADE A CARD", action: "upgrade-card", filter: (c) => !c.up };
    render();
  },
  "upgrade-card": (el) => {
    const card = app.run.deck[Number(el.dataset.index)];
    card.up = true;
    app.overlay = null;
    app.screen = "map";
    sfx.power();
    toast(CARDS[card.id].name + "+ forged in lantern light.");
    render();
  },
  "event-choice": (el) => {
    const choice = app.event.choices[Number(el.dataset.index)];
    const outcome = applyEventChoice(app.run, choice);
    app.screen = "map";
    toast(outcome);
    render();
  },
  "view-deck": () => {
    app.overlay = { title: "YOUR DECK", action: "close-overlay", filter: null };
    render();
  },
  "close-overlay": () => { app.overlay = null; render(); },
  "toggle-mute": () => {
    setMuted(!isMuted());
    if (!isMuted()) startMusic();
    toast(isMuted() ? "Sound off." : "Sound on.");
    render();
  },
  "new-run": () => {
    app.seedText = randomSeedText();
    app.screen = "title";
    app.run = null;
    render();
  },
  "replay-seed": () => beginRun(app.run.classId, app.run.seed, app.run.ascension),
};

stage.addEventListener("pointerdown", () => startMusic(), { once: true });
stage.addEventListener("click", (event) => {
  const el = event.target.closest("[data-action]");
  if (!el) return;
  const fn = actions[el.dataset.action];
  if (fn) fn(el, event);
});

// Drag a hand card onto an enemy as an alternative to click-click.
let dragIndex = null;
stage.addEventListener("pointerdown", (event) => {
  const card = event.target.closest('[data-action="hand-card"]');
  dragIndex = card ? Number(card.dataset.index) : null;
});
stage.addEventListener("pointerup", (event) => {
  if (dragIndex === null || app.screen !== "combat") { dragIndex = null; return; }
  const enemy = event.target.closest(".fighter.targetable, .fighter[id^='fighter-']");
  const index = dragIndex;
  dragIndex = null;
  if (enemy && enemy.id !== "fighter-player" && app.selectedIndex === index) {
    tryPlayCard(index, enemy.id.replace("fighter-", ""));
  }
});

// Hover tooltips for relics, potions, enemies and map rooms.
stage.addEventListener("pointermove", (event) => {
  const el = event.target.closest("[data-tip]");
  let tip = document.getElementById("game-tooltip");
  if (!el) {
    if (tip) tip.remove();
    return;
  }
  if (!tip) {
    tip = document.createElement("div");
    tip.id = "game-tooltip";
    tip.className = "tooltip";
    stage.appendChild(tip);
  }
  tip.textContent = el.dataset.tip;
  const stageRect = stage.getBoundingClientRect();
  const scale = stageRect.width / 1280;
  tip.style.left = Math.min(970, (event.clientX - stageRect.left) / scale + 16) + "px";
  tip.style.top = Math.min(640, (event.clientY - stageRect.top) / scale + 16) + "px";
});

bindKeyboard((cmd) => {
  if (cmd.type === "start" && app.screen === "title") actions["start-run"]();
  else if (cmd.type === "card" && app.screen === "combat" && !app.overlay) tryPlayCard(cmd.index, null);
  else if (cmd.type === "confirm") {
    if (app.screen === "combat" && app.selectedIndex !== null) {
      const first = livingEnemies(app.combat)[0];
      if (first) tryPlayCard(app.selectedIndex, first.uid);
    } else if (app.screen === "combat") doEndTurn();
    else if (app.screen === "title") actions["start-run"]();
  } else if (cmd.type === "escape") {
    if (app.overlay) { app.overlay = null; render(); }
    else if (app.selectedIndex !== null) { app.selectedIndex = null; render(); }
  } else if (cmd.type === "deck" && app.run) {
    app.overlay = app.overlay ? null : { title: "YOUR DECK", action: "close-overlay", filter: null };
    render();
  } else if (cmd.type === "map" && app.run && app.screen === "combat") {
    toast("Floor " + app.run.floor + " of 15 - finish this battle to return to the room map.");
  } else if (cmd.type === "restart" && app.screen === "end") actions["new-run"]();
});

// ---------- staged scenes for screenshots (real run state) ----------
// title = the poster, combat = dense mid-turn fight, map = clean lane
// map mid-run, victory = end screen with score and grade.
function stageScene(scene, seed) {
  const seedText = seed || "ember-dawn-4213";
  if (scene === "title" || scene === "cover") {
    app.selectedClass = "keeper";
    app.ascension = 1;
    app.seedText = seedText;
    app.screen = "title";
    app.toast = null;
    render();
    return;
  }
  beginRun("keeper", seedText, 0);
  app.toast = null;
  const run = app.run;
  if (scene === "map") {
    run.deck.push(makeCard("twinComets"), makeCard("venomDart"), makeCard("stokeTheCore"),
      makeCard("firestormFan"), makeCard("patientFlame"), makeCard("quickJab"));
    run.deck[3].up = true;
    run.relics.push("stormGlass", "echoBell", "venomCharm");
    run.potions = ["fireFlask", "frostFlask", null];
    run.gold = 214;
    run.hp = 66;
    let node = run.map.floors[0][1];
    for (let f = 0; f < 7; f++) {
      node.visited = true;
      run.nodeId = node.id;
      run.floor = node.floor;
      node = run.map.byId[node.next[0]];
    }
    app.screen = "map";
    render();
    return;
  }
  if (scene === "victory" || scene === "end") {
    run.floor = 15;
    run.hp = 47;
    run.gold = 186;
    run.kills = 31;
    run.turns = 74;
    run.cardsPlayed = 238;
    run.damageDealt = 842;
    run.startedAt = Date.now() - 18 * 60000 - 24000;
    const extra = ["twinComets", "firestormFan", "venomDart", "frostShard", "grandCombo",
      "heartOfEmber", "patientFlame", "quickJab", "blizzardVeil", "aegisOfDawn",
      "meteorLedger", "risingTempo", "dawnWard", "shatterIce"];
    for (const id of extra) run.deck.push(makeCard(id));
    run.deck[0].up = true;
    run.deck[10].up = true;
    run.relics.push("stormGlass", "echoBell", "venomCharm", "frostHeart", "prismGem", "phoenixFeather");
    app.won = true;
    app.screen = "end";
    render();
    return;
  }
  if (scene === "reward") {
    run.floor = 6;
    run.hp = 61;
    run.gold = 229;
    run.deck.push(makeCard("twinComets"), makeCard("venomDart"), makeCard("heavyBell"));
    run.relics.push("echoBell");
    app.reward = {
      gold: 42,
      cards: ["grandCombo", "blizzardVeil", "venomHeart"],
      relic: "frostHeart",
      potion: "venomFlask",
    };
    app.screen = "reward";
    render();
    return;
  }
  // combat (and boss): live mid-turn fight, everything on show.
  const boss = scene === "boss";
  run.floor = boss ? 15 : 8;
  run.hp = boss ? 54 : 63;
  run.gold = 248;
  run.deck.push(makeCard("twinComets"), makeCard("firestormFan"), makeCard("venomDart"),
    makeCard("frostShard"), makeCard("patientFlame"), makeCard("grandCombo"));
  run.deck[0].up = true;
  run.relics.push("stormGlass", "echoBell", "venomCharm", "frostHeart");
  run.potions = ["fireFlask", "venomFlask", "frostFlask"];
  app.combat = startCombat(run, boss ? "boss" : "battle");
  const combat = app.combat;
  if (!boss) {
    combat.enemies = ["dawnSerpent", "prismOwl", "tideCrab"].map((id) => {
      const e = spawnEnemy(run.rng, id, run.floor, 0);
      advanceIntent(e);
      return e;
    });
    combat.enemies[0].intent = { kind: "attack", dmg: 8 };
    combat.enemies[1].intent = { kind: "attack", dmg: 4, hits: 3 };
    combat.enemies[2].intent = { kind: "block", amount: 13 };
    combat.enemies[0].poison = 6;
    combat.enemies[0].burn = 3;
    combat.enemies[1].frost = 3;
    combat.enemies[1].vuln = 2;
    combat.enemies[2].block = 9;
    combat.enemies[0].hp = Math.round(combat.enemies[0].maxHp * 0.58);
    combat.enemies[1].hp = Math.round(combat.enemies[1].maxHp * 0.76);
    combat.enemies[2].hp = Math.round(combat.enemies[2].maxHp * 0.84);
    combat.playerBlock = 11;
    combat.str = 2;
    combat.thorns = 3;
    combat.turn = 4;
    combat.cardsPlayedThisTurn = 3;
    combat.hand = [
      { uid: "s1", id: "grandCombo", up: false },
      { uid: "s2", id: "blizzardVeil", up: false },
      { uid: "s3", id: "patientFlame", up: true },
      { uid: "s4", id: "venomDart", up: false },
      { uid: "s5", id: "quickJab", up: false },
    ];
    combat.energy = 3;
    combat.exhaustPile = run.deck.slice(0, 2);
    combat.discardPile = run.deck.slice(2, 6);
    combat.drawPile = run.deck.slice(6, 14);
    combat.log = [
      "Turn 4 - COMBO x3 and climbing!",
      "Venom Dart: Dawn Serpent takes 6 Poison.",
      "Frost Shard blunts the Prism Owl (Frost 3).",
      "Echo Bell rings: draw 1.",
    ];
  } else {
    combat.enemies[0].hp = 96;
    combat.enemies[0].burn = 4;
    combat.enemies[0].poison = 5;
    combat.enemies[0].block = 12;
    combat.enemies[0].intent = { kind: "charge" };
    combat.playerBlock = 16;
    combat.str = 3;
    combat.regen = 2;
    combat.turn = 7;
    combat.cardsPlayedThisTurn = 2;
    combat.hand = [
      { uid: "b1", id: "meteorLedger", up: false },
      { uid: "b2", id: "aegisOfDawn", up: false },
      { uid: "b3", id: "grandCombo", up: false },
      { uid: "b4", id: "deepBreath", up: false },
      { uid: "b5", id: "lanternStrike", up: true },
    ];
    combat.energy = 3;
    combat.discardPile = run.deck.slice(0, 6);
    combat.drawPile = run.deck.slice(6, 14);
    combat.log = [
      "Turn 7 - the Sovereign is below half health!",
      "It is CHARGING a devastating blow - block!",
      "Poison and Burn tick every turn.",
    ];
  }
  app.screen = "combat";
  render();
}

function stageSceneLegacy(scene, seed) {
  beginRun("keeper", seed || "ember-dawn-4213");
  const run = app.run;
  if (scene === "map") {
    // Mid-run: walk a believable path up the first six floors.
    run.deck.push(makeCard("twinComets"), makeCard("oilAndWick"), makeCard("stokeTheCore"), makeCard("firestormFan"));
    run.deck[3].up = true;
    run.relics.push("stormGlass", "echoBell");
    run.potions = ["fireFlask", "galeDraught", null];
    run.gold = 164;
    run.hp = 61;
    let node = run.map.floors[0][1];
    for (let f = 0; f < 6; f++) {
      node.visited = true;
      run.nodeId = node.id;
      run.floor = node.floor;
      const nextId = node.next[0];
      node = run.map.byId[nextId];
    }
    app.screen = "map";
    render();
    return;
  }
  if (scene === "reward") {
    run.floor = 5;
    run.hp = 58;
    run.gold = 187;
    run.deck.push(makeCard("twinComets"), makeCard("mistVeil"), makeCard("heavyBell"));
    run.relics.push("echoBell");
    app.reward = {
      gold: 42,
      cards: ["heartOfEmber", "firestormFan", "meteorLedger"],
      relic: "thornCrown",
      potion: "dawnElixir",
    };
    run.gold += app.reward.gold;
    app.screen = "reward";
    render();
    return;
  }
  // cover and boss: live combat, mid-turn, everything on show.
  run.floor = scene === "boss" ? 13 : 7;
  run.hp = scene === "boss" ? 54 : 63;
  run.gold = 212;
  run.deck.push(makeCard("twinComets"), makeCard("firestormFan"), makeCard("stokeTheCore"),
    makeCard("oilAndWick"), makeCard("bellowsGuard"), makeCard("skyhook"));
  run.deck[0].up = true;
  run.relics.push("stormGlass", "echoBell", "thornCrown");
  run.potions = ["fireFlask", "galeDraught", "dawnElixir"];
  app.combat = startCombat(run, scene === "boss" ? "boss" : "battle");
  const combat = app.combat;
  if (scene === "cover") {
    // A dramatic three-spirit fight with statuses already burning.
    while (combat.enemies.length < 3) {
      const extra = startCombat(run, "battle").enemies[0];
      combat.enemies.push(extra);
    }
    combat.enemies[0].burn = 4;
    combat.enemies[1].vuln = 2;
    combat.enemies[2].weak = 1;
    combat.enemies[0].hp = Math.round(combat.enemies[0].maxHp * 0.62);
    combat.enemies[1].hp = Math.round(combat.enemies[1].maxHp * 0.8);
    combat.playerBlock = 9;
    combat.str = 2;
    combat.thorns = 3;
    combat.turn = 3;
    combat.hand = [
      { uid: "s1", id: "twinComets", up: true },
      { uid: "s2", id: "firestormFan", up: false },
      { uid: "s3", id: "wardingFlame", up: false },
      { uid: "s4", id: "oilAndWick", up: false },
      { uid: "s5", id: "sparkKindle", up: false },
    ];
    combat.energy = 3;
    combat.discardPile = run.deck.slice(0, 4);
    combat.drawPile = run.deck.slice(4, 12);
    combat.log = [
      "Turn 3 - your move, keeper.",
      "Oil and Wick set the Gust Imp ablaze (Burn 4).",
      "Crack the Light: Rain Wraith is Vulnerable.",
      "Echo Bell rings: draw 1.",
    ];
  } else {
    combat.enemies[0].hp = 118;
    combat.enemies[0].burn = 3;
    combat.enemies[0].block = 12;
    combat.playerBlock = 14;
    combat.str = 3;
    combat.regen = 2;
    combat.turn = 6;
    combat.hand = [
      { uid: "b1", id: "meteorLedger", up: false },
      { uid: "b2", id: "aegisOfDawn", up: false },
      { uid: "b3", id: "emberToss", up: true },
      { uid: "b4", id: "deepBreath", up: false },
      { uid: "b5", id: "lanternStrike", up: true },
    ];
    combat.energy = 3;
    combat.discardPile = run.deck.slice(0, 6);
    combat.drawPile = run.deck.slice(6, 14);
    combat.log = [
      "Turn 6 - the Sovereign is below half health!",
      "It ENRAGES: +3 Strength. Block the charge!",
      "Your Burn ticks for 3 each turn.",
    ];
  }
  app.screen = "combat";
  render();
}

const params = new URLSearchParams(window.location.search);
const scene = params.get("scene");
if (scene) stageScene(scene, params.get("seed"));
else render();

window.emberlightSpire = { app, beginRun, enterRoom, tryPlayCard, doEndTurn };
