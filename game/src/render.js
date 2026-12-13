// Emberlight Spire v2 - screen rendering (DAWN edition).
// Every screen is built as HTML from run state and must read at
// thumbnail size: a title POSTER with the game name huge, three
// keepers, numbered how-to steps and content counts; a clean lane
// map; dense intent combat with a COMBO counter; and a victory
// screen with score, grade and run statistics.

import { CARDS, CLASSES, cardName, cardText } from "./data-cards.js";
import { ENEMIES, intentLabel, intentIcon } from "./data-enemies.js";
import { RELICS, POTIONS } from "./data-relics.js";
import { ROOM_LABELS, MAP_FLOORS, ASCENSION_LEVELS, reachableNodes } from "./state.js";
import { enemySprite, keeperSprite, cardArt, glyphIcon, skyBackdrop } from "./art.js";

export function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const RARITY_COLORS = { common: "#f2762e", uncommon: "#1d7fb8", rare: "#e8862e" };
export const CONTENT_COUNTS = {
  cards: Object.keys(CARDS).length,
  relics: Object.keys(RELICS).length,
  enemies: Object.keys(ENEMIES).length,
  potions: Object.keys(POTIONS).length,
  floors: MAP_FLOORS,
};

export function cardHtml(card, opts) {
  const o = opts || {};
  const def = CARDS[card.id];
  const classes = ["card", "rarity-" + def.rarity, "type-" + def.type];
  if (o.small) classes.push("small");
  if (o.playable) classes.push("playable");
  if (o.unaffordable) classes.push("unaffordable");
  if (o.selected) classes.push("selected-card");
  const style = o.style ? ' style="' + o.style + '"' : "";
  const data = o.data ? " " + o.data : "";
  const key = o.keyLabel ? '<span class="card-key">' + o.keyLabel + "</span>" : "";
  return '<div class="' + classes.join(" ") + '"' + style + data + ' title="' + esc(def.name + " - " + cardText(card)) + '">' +
    '<div class="card-cost">' + def.cost + "</div>" +
    '<div class="card-name">' + esc(cardName(card)) + "</div>" +
    '<div class="card-art">' + cardArt(def.art, RARITY_COLORS[def.rarity]) + "</div>" +
    '<div class="card-banner">' + def.type.toUpperCase() + " - " + def.rarity.toUpperCase() + "</div>" +
    '<div class="card-text">' + esc(cardText(card)) + "</div>" + key + "</div>";
}

export function hudHtml(run, extra) {
  const cls = CLASSES[run.classId];
  const hpPct = Math.max(0, Math.round((run.hp / run.maxHp) * 100));
  const relics = run.relics.map((id) =>
    '<div class="relic-ico" data-tip="' + esc(RELICS[id].name + ": " + RELICS[id].text) + '">' +
    glyphIcon(RELICS[id].icon, RELICS[id].color) + "</div>").join("");
  const potions = run.potions.map((id, i) => id
    ? '<div class="potion-ico" data-action="potion" data-slot="' + i + '" data-tip="' +
      esc(POTIONS[id].name + ": " + POTIONS[id].text + " (click to use in combat)") + '">' +
      glyphIcon(POTIONS[id].icon, POTIONS[id].color) + "</div>"
    : '<div class="potion-ico empty" data-tip="Empty potion slot"></div>').join("");
  return '<div class="hud">' +
    '<span class="hud-chip"><span class="lbl">KEEPER</span> ' + esc(cls.name.replace("The ", "")) + "</span>" +
    '<span class="hud-chip"><span class="lbl">HP</span><span class="hp-bar"><span class="hp-fill" style="display:block;width:' +
      hpPct + '%"></span><span class="hp-text">' + run.hp + " / " + run.maxHp + "</span></span></span>" +
    '<span class="hud-chip"><span class="lbl">GOLD</span> ' + run.gold + "</span>" +
    '<span class="hud-chip"><span class="lbl">FLOOR</span> ' + run.floor + " / " + MAP_FLOORS + "</span>" +
    '<span class="hud-chip"><span class="lbl">DECK</span> ' + run.deck.length + "</span>" +
    ((run.ascension || 0) > 0 ? '<span class="hud-chip"><span class="lbl">ASC</span> ' + run.ascension + "</span>" : "") +
    '<span class="hud-chip"><span class="lbl">SEED</span> ' + esc(run.seed) + "</span>" +
    '<span class="spacer"></span>' +
    '<span class="relic-bar">' + relics + "</span>" +
    '<span class="relic-bar">' + potions + "</span>" +
    (extra || "") +
    '<button class="hud-btn" data-action="toggle-mute" data-tip="Toggle sound">SOUND</button>' +
    "</div>";
}

export function titleHtml(selectedClass, seedText, ascension) {
  const asc = ascension || 0;
  const classes = Object.values(CLASSES).map((cls) =>
    '<div class="class-card panel' + (cls.id === selectedClass ? " selected" : "") + '" data-action="pick-class" data-class="' + cls.id +
    '" style="background:linear-gradient(180deg,#fffaf0,' + cls.color + '59)">' +
    (cls.id === selectedClass ? '<div class="cls-badge">YOUR KEEPER</div>' : "") +
    '<div class="sprite-wrap">' + keeperSprite(cls.color, cls.id) + "</div>" +
    "<h3>" + esc(cls.name) + "</h3>" +
    '<div class="cls-title">' + esc(cls.title) + "</div>" +
    '<div class="cls-hp">' + cls.hp + " HP - 10-card deck - " + esc(RELICS[cls.relic].name) + "</div>" +
    '<div class="cls-passive">' + esc(cls.passive) + "</div>" +
    "</div>").join("");
  const ascBtns = ASCENSION_LEVELS.map((a) =>
    '<button class="asc-btn' + (a.level === asc ? " on" : "") + '" data-action="pick-asc" data-asc="' + a.level +
    '" data-tip="' + esc(a.text) + '">' + a.name + "</button>").join("");
  return skyBackdrop() +
    '<div class="screen title-screen">' +
    '<div class="title-kicker">A ROGUELIKE DECKBUILDER</div>' +
    '<div class="game-title">EMBERLIGHT <span class="spire-word">SPIRE</span></div>' +
    '<div class="game-subtitle">CLIMB THE DAWN - SNUFF THE STORM</div>' +
    '<div class="title-goal">GOAL: climb ' + MAP_FLOORS + ' floors of floating islands and defeat THE STORM SOVEREIGN at the top</div>' +
    '<div class="class-row">' + classes + "</div>" +
    '<div class="title-mid">' +
    '<div class="howto-steps">' +
    '<div class="step-chip"><span class="step-num">1</span><b>PICK A KEEPER</b> - 3 heroes, each with its own deck, passive and relic.</div>' +
    '<div class="step-chip"><span class="step-num">2</span><b>CHOOSE YOUR PATH</b> - battles, elites, shops, rests and treasure on the room map.</div>' +
    '<div class="step-chip"><span class="step-num">3</span><b>READ THE INTENT</b> - spend 3 ENERGY on cards, block what the enemy shows, draft 1 of 3.</div>' +
    "</div>" +
    '<div class="content-counts"><span class="cc-big">' + CONTENT_COUNTS.cards + " CARDS - " +
      CONTENT_COUNTS.relics + " RELICS</span><span>" + CONTENT_COUNTS.enemies + " SPIRITS - " +
      CONTENT_COUNTS.potions + " POTIONS - " + MAP_FLOORS + " FLOORS</span>" +
    "<span>Poison - Frost - Retain - Combo</span></div>" +
    "</div>" +
    '<div class="title-foot">' +
    '<label class="seed-box">SEED <input id="seed-input" value="' + esc(seedText) + '" maxlength="28" spellcheck="false"></label>' +
    '<div class="asc-row">DIFFICULTY ' + ascBtns + "</div>" +
    '<button class="big-btn" data-action="start-run">PLAY</button>' +
    "</div>" +
    '<div class="title-controls"><b>Mouse:</b> click a card, then click its target &nbsp; <b>Keys:</b> 1-9 play card, Enter end turn, M map, D deck, Esc close, R new run</div>' +
    "</div>";
}

const ROOM_GLYPHS = { battle: "SWORD", elite: "CROWN", rest: "MEND", shop: "COIN", event: "HEX", treasure: "HEART", boss: "CHARGE" };
const ROOM_COLORS = { battle: "#c2410c", elite: "#b3540e", rest: "#0e7d6b", shop: "#9a6206", event: "#7a3fa0", treasure: "#c21847", boss: "#ffffff" };
const ROOM_BG = { battle: "#ffd9b3", elite: "#ffe08a", rest: "#b6f0dd", shop: "#ffedb3", event: "#e6d5ff", treasure: "#ffd9ec", boss: "#ff8fa3" };

export function mapHtml(run) {
  const reachable = new Set(reachableNodes(run));
  const boardW = 1212;
  const boardH = 468;
  // Horizontal climb: floors run left to right, four lanes top to
  // bottom, boss at the far right - every room gets breathing room.
  const pos = (node) => ({
    x: 52 + ((node.floor - 0.5) / MAP_FLOORS) * (boardW - 104),
    y: 72 + node.lane * 108,
  });
  let edges = "";
  for (const row of run.map.floors) {
    for (const node of row) {
      const a = pos(node);
      for (const nextId of node.next) {
        const b = pos(run.map.byId[nextId]);
        const hot = node.id === run.nodeId && reachable.has(nextId);
        const walked = node.visited && run.map.byId[nextId].visited;
        edges += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' +
          (hot ? "#f2762e" : walked ? "#0e9d86" : "rgba(168,95,58,0.55)") + '" stroke-width="' + (hot ? 7 : walked ? 5 : 3.5) +
          '" stroke-dasharray="' + (hot || walked ? "0" : "8 7") + '" stroke-linecap="round"/>';
      }
    }
  }
  let floorTags = "";
  for (let f = 1; f <= MAP_FLOORS; f++) {
    const x = 52 + ((f - 0.5) / MAP_FLOORS) * (boardW - 104);
    floorTags += '<div class="floor-tag" style="left:' + x + 'px">F' + f + "</div>";
  }
  let nodes = "";
  for (const row of run.map.floors) {
    for (const node of row) {
      const p = pos(node);
      const isReachable = reachable.has(node.id);
      const classes = ["map-node"];
      if (node.type === "boss") classes.push("boss-node");
      if (isReachable) classes.push("reachable");
      else if (node.visited) classes.push("visited");
      else classes.push("dim");
      if (node.id === run.nodeId) classes.push("current");
      const label = node.type === "boss" ? "BOSS - STORM SOVEREIGN" : ROOM_LABELS[node.type];
      nodes += '<button class="' + classes.join(" ") + '" style="left:' + p.x + "px;top:" + p.y + 'px"' +
        (isReachable ? ' data-action="enter-node" data-node="' + node.id + '"' : "") +
        ' data-tip="Floor ' + node.floor + " - " + label + '">' +
        (node.id === run.nodeId ? '<span class="you-tag">YOU ARE HERE</span>' : "") +
        '<span class="node-disc"' + (isReachable || node.visited ? "" :
          ' style="background:radial-gradient(circle at 36% 30%, #ffffff, ' + ROOM_BG[node.type] + ' 72%)"') +
        '><span style="width:27px;height:27px;display:block">' +
        glyphIcon(ROOM_GLYPHS[node.type], ROOM_COLORS[node.type]) + "</span></span>" +
        '<span class="node-lbl">' + label + "</span></button>";
    }
  }
  const legend = Object.keys(ROOM_LABELS).map((type) =>
    "<span><b>" + ROOM_LABELS[type] + "</b></span>").join("");
  return skyBackdrop() +
    '<div class="screen map-screen">' + hudHtml(run) +
    '<div class="map-title"><h2>CHOOSE YOUR PATH UP THE SPIRE</h2>' +
    "<p>Orange rooms are reachable - click one. Climb left to right: the Storm Sovereign waits on floor " + MAP_FLOORS + ".</p></div>" +
    '<div class="map-board"><svg class="map-svg" viewBox="0 0 ' + boardW + " " + boardH + '" preserveAspectRatio="none">' + edges + "</svg>" +
    floorTags + nodes + "</div>" +
    '<div class="map-legend">' + legend + "<span>Press <b>D</b> for your deck (" + run.deck.length + " cards)</span></div>" +
    "</div>";
}

function statusChips(fighter, isPlayer, combat) {
  const chips = [];
  if (isPlayer) {
    if (combat.playerBlock > 0) chips.push('<span class="status-chip st-block">BLOCK ' + combat.playerBlock + "</span>");
    if (combat.str) chips.push('<span class="status-chip st-buff">STR +' + combat.str + "</span>");
    if (combat.dex) chips.push('<span class="status-chip st-buff">DEX +' + combat.dex + "</span>");
    if (combat.regen) chips.push('<span class="status-chip st-buff">REGEN ' + combat.regen + "</span>");
    if (combat.thorns) chips.push('<span class="status-chip st-buff">THORNS ' + combat.thorns + "</span>");
    if (combat.weak) chips.push('<span class="status-chip st-debuff">WEAK ' + combat.weak + "</span>");
    if (combat.frail) chips.push('<span class="status-chip st-debuff">FRAIL ' + combat.frail + "</span>");
    if (combat.vuln) chips.push('<span class="status-chip st-vuln">VULN ' + combat.vuln + "</span>");
  } else {
    if (fighter.block > 0) chips.push('<span class="status-chip st-block">BLOCK ' + fighter.block + "</span>");
    if (fighter.burn > 0) chips.push('<span class="status-chip st-burn">BURN ' + fighter.burn + "</span>");
    if (fighter.poison > 0) chips.push('<span class="status-chip st-poison">POISON ' + fighter.poison + "</span>");
    if (fighter.frost > 0) chips.push('<span class="status-chip st-frost">FROST ' + fighter.frost + "</span>");
    if (fighter.weak > 0) chips.push('<span class="status-chip st-weak">WEAK ' + fighter.weak + "</span>");
    if (fighter.vuln > 0) chips.push('<span class="status-chip st-vuln">VULN ' + fighter.vuln + "</span>");
    if (fighter.str > 0) chips.push('<span class="status-chip st-buff">STR +' + fighter.str + "</span>");
  }
  return '<div class="status-row">' + chips.join("") + "</div>";
}

function hpBarHtml(hp, maxHp, width) {
  const pct = Math.max(0, Math.round((hp / maxHp) * 100));
  return '<div class="hp-bar fighter-hp" style="width:' + width + 'px"><span class="hp-fill" style="display:block;width:' +
    pct + '%"></span><span class="hp-text">' + Math.max(0, hp) + " / " + maxHp + " HP</span></div>";
}

export function combatHtml(run, combat, selectedIndex) {
  const cls = CLASSES[run.classId];
  const living = combat.enemies.filter((e) => !e.dead);
  const selectedCard = selectedIndex !== null && selectedIndex !== undefined ? combat.hand[selectedIndex] : null;
  const needsTarget = selectedCard && CARDS[selectedCard.id].target === "enemy";

  const enemyHtml = combat.enemies.map((enemy, i) => {
    const def = ENEMIES[enemy.id];
    const slotX = living.length <= 1 ? 905 : living.length === 2 ? 745 + i * 300 : 628 + i * 232;
    const intent = enemy.intent;
    const calm = intent && intent.kind !== "attack" && intent.kind !== "charge";
    const dead = enemy.dead || enemy.hp <= 0;
    return '<div class="fighter' + (dead ? " dead" : "") + (needsTarget && !dead ? " targetable" : "") +
      '" id="fighter-' + enemy.uid + '" style="left:' + slotX + 'px;bottom:20px;width:236px;margin-left:-118px"' +
      (needsTarget && !dead ? ' data-action="target-enemy" data-uid="' + enemy.uid + '"' : "") +
      ' data-tip="' + esc(def.blurb) + '">' +
      (dead ? "" : '<div class="intent-badge' + (calm ? " calm" : "") + '"><span class="intent-ico">' +
        glyphIcon(intentIcon(intent), "#ffffff") + "</span>" + esc(intentLabel(intent, enemy)) + "</div>") +
      '<div class="sprite">' + enemySprite(def.shape, def.hue, def.scale) + "</div>" +
      '<div><span class="fighter-name">' + esc(enemy.name) + (def.elite ? " - ELITE" : def.boss ? " - FINAL BOSS" : "") + "</span></div>" +
      hpBarHtml(enemy.hp, enemy.maxHp, 196) +
      statusChips(enemy, false, combat) +
      "</div>";
  }).join("");

  const playerHtml =
    '<div class="fighter" id="fighter-player" style="left:322px;bottom:20px;width:248px;margin-left:-124px">' +
    '<div class="sprite">' + keeperSprite(cls.color, run.classId, true) + "</div>" +
    '<div><span class="fighter-name">' + esc(cls.name.toUpperCase()) + "</span></div>" +
    hpBarHtml(run.hp, run.maxHp, 204) +
    statusChips(null, true, combat) +
    "</div>";

  const handHtml = combat.hand.map((card, i) => {
    const def = CARDS[card.id];
    const mid = (combat.hand.length - 1) / 2;
    const rot = Math.round((i - mid) * 4.5);
    const lift = Math.round(Math.abs(i - mid) * 3.5);
    return cardHtml(card, {
      playable: !combat.busy && def.cost <= combat.energy,
      unaffordable: def.cost > combat.energy,
      selected: i === selectedIndex,
      keyLabel: String(i + 1),
      style: "transform:rotate(" + rot + "deg) translateY(" + lift + "px);z-index:" + (10 + i),
      data: 'data-action="hand-card" data-index="' + i + '"',
    });
  }).join("");

  const pips = [];
  for (let i = 0; i < combat.maxEnergy + combat.emberEnergy; i++) {
    pips.push(i < combat.energy ? "●" : "○");
  }
  const logLines = combat.log.slice(-5).map((line) => "<div>" + esc(line) + "</div>").join("");
  const kindTitle = combat.kind === "boss" ? "FINAL BOSS BATTLE"
    : combat.kind === "elite" ? "ELITE BATTLE - FLOOR " + run.floor
    : "BATTLE - FLOOR " + run.floor + " OF " + MAP_FLOORS;
  const combo = combat.cardsPlayedThisTurn;

  return skyBackdrop() +
    '<div class="screen combat-screen">' + hudHtml(run) +
    '<div class="battlefield"><div class="arena-ground"></div>' +
    '<div class="combat-log"><div class="log-title">BATTLE LOG</div>' + logLines + "</div>" +
    '<div class="turn-banner">' + kindTitle + " - TURN " + combat.turn + "</div>" +
    (combo >= 2 ? '<div class="combo-badge">COMBO x' + combo + " - keep chaining cards!</div>" : "") +
    (needsTarget ? '<div class="target-hint">Choose a target for ' + esc(cardName(selectedCard)) + " - click an enemy (Esc to cancel)</div>" : "") +
    playerHtml + enemyHtml +
    '<div class="controls-hint"><b>1-9</b> play card &nbsp;<b>Enter</b> end turn<br><b>D</b> deck &nbsp;<b>M</b> map &nbsp;<b>Esc</b> cancel<br>Potions: click in the top bar</div>' +
    "</div>" +
    '<div class="hand-zone">' +
    '<div class="energy-orb-wrap"><div class="energy-orb"><span class="energy-num">' + combat.energy + "/" +
      (combat.maxEnergy + combat.emberEnergy) + '</span><span class="energy-lbl">ENERGY</span></div>' +
    '<div class="energy-pips">' + pips.join("") + "</div></div>" +
    '<div class="hand-cards">' + (handHtml || '<div style="font-size:20px;font-weight:bold;padding-bottom:80px">Hand empty - end your turn.</div>') + "</div>" +
    '<div class="piles-zone">' +
    '<button class="end-turn-btn" data-action="end-turn"' + (combat.busy ? " disabled" : "") + ">END TURN</button>" +
    '<div class="pile-row">' +
    '<div class="pile" data-action="view-deck" data-tip="Cards left to draw. Click to view your whole deck."><div class="pile-num">' +
      combat.drawPile.length + '</div><div class="pile-lbl">DECK</div></div>' +
    '<div class="pile" data-tip="Played cards. Shuffled back when the deck runs out."><div class="pile-num">' +
      combat.discardPile.length + '</div><div class="pile-lbl">DISCARD</div></div>' +
    '<div class="pile" data-tip="Exhausted cards and powers, gone for this combat."><div class="pile-num">' +
      combat.exhaustPile.length + '</div><div class="pile-lbl">EXHAUST</div></div>' +
    "</div></div></div></div>";
}

export function rewardHtml(run, reward) {
  const cards = reward.cards.map((id, i) =>
    cardHtml({ id, up: false }, { data: 'data-action="take-reward-card" data-index="' + i + '"' })).join("");
  const extras = [];
  extras.push('<span class="gold-gain">+' + reward.gold + " GOLD</span>");
  if (reward.relic) extras.push("<span>RELIC: " + esc(RELICS[reward.relic].name) + " - " + esc(RELICS[reward.relic].text) + "</span>");
  if (reward.potion) extras.push("<span>POTION: " + esc(POTIONS[reward.potion].name) + "</span>");
  return skyBackdrop() +
    '<div class="screen center-screen">' +
    "<h2>VICTORY - CHOOSE A CARD</h2>" +
    '<div class="sub">Add 1 card to your deck (' + run.deck.length + " cards), or skip to keep it lean.</div>" +
    '<div class="reward-banner panel">' + extras.join("") + "</div>" +
    '<div class="reward-row">' + cards + "</div>" +
    '<div style="margin-top:26px"><button class="ghost-btn" data-action="skip-reward">SKIP - TAKE NO CARD</button></div>' +
    "</div>";
}

export function shopHtml(run, shop) {
  const cards = shop.cards.map((item, i) => item.sold
    ? '<div class="shop-item sold">' + cardHtml({ id: item.id, up: false }, { small: true }) + '<div class="shop-price">SOLD</div></div>'
    : '<div class="shop-item">' + cardHtml({ id: item.id, up: false }, { small: true }) +
      '<div class="shop-price">' + item.price + ' GOLD</div><button class="ghost-btn buy-btn" data-action="buy-card" data-index="' + i + '">BUY</button></div>'
  ).join("");
  const relicTile = shop.relic
    ? '<div class="shop-tile panel"><div class="tile-ico">' + glyphIcon(RELICS[shop.relic.id].icon, RELICS[shop.relic.id].color) + "</div>" +
      "<h4>" + esc(RELICS[shop.relic.id].name) + "</h4><p>" + esc(RELICS[shop.relic.id].text) + "</p>" +
      '<div class="shop-price">' + shop.relic.price + ' GOLD</div><button class="ghost-btn buy-btn" data-action="buy-relic">BUY RELIC</button></div>'
    : '<div class="shop-tile panel"><h4>Relic shelf empty</h4><p>You own them all, keeper.</p></div>';
  const potionTile = shop.potion && !shop.potion.sold
    ? '<div class="shop-tile panel"><div class="tile-ico">' + glyphIcon(POTIONS[shop.potion.id].icon, POTIONS[shop.potion.id].color) + "</div>" +
      "<h4>" + esc(POTIONS[shop.potion.id].name) + "</h4><p>" + esc(POTIONS[shop.potion.id].text) + "</p>" +
      '<div class="shop-price">' + shop.potion.price + ' GOLD</div><button class="ghost-btn buy-btn" data-action="buy-potion">BUY POTION</button></div>'
    : '<div class="shop-tile panel"><h4>Potion sold</h4><p>Come back next floor.</p></div>';
  return skyBackdrop() +
    '<div class="screen center-screen">' +
    "<h2>THE SKY-MERCHANT</h2>" +
    '<div class="sub">You have <b>' + run.gold + " GOLD</b>. Spend it before the storm spends you.</div>" +
    '<div class="shop-grid"><div class="reward-row">' + cards + "</div>" +
    '<div class="shop-side">' + relicTile + potionTile +
    '<div class="shop-tile panel"><h4>Card Removal</h4><p>Thin your deck: remove 1 card forever.</p>' +
    '<div class="shop-price">' + shop.removePrice + ' GOLD</div><button class="ghost-btn buy-btn" data-action="shop-remove">REMOVE A CARD</button></div>' +
    "</div></div>" +
    '<div style="margin-top:22px"><button class="big-btn" data-action="leave-room">LEAVE SHOP</button></div>' +
    "</div>";
}

export function restHtml(run) {
  const heal = Math.round(run.maxHp * 0.3);
  return skyBackdrop() +
    '<div class="screen center-screen">' +
    "<h2>A QUIET LEDGE ABOVE THE STORM</h2>" +
    '<div class="sub">Floor ' + run.floor + " - HP " + run.hp + " / " + run.maxHp + ". The boss waits on floor " + MAP_FLOORS + ".</div>" +
    '<div class="rest-row">' +
    '<div class="rest-tile panel" data-action="rest-heal"><div class="rest-glyph" style="color:#0e7d6b">✚</div>' +
    "<h3>REST AND MEND</h3><p>Heal " + heal + " HP (30% of max) beside your lantern while the gale howls below.</p></div>" +
    '<div class="rest-tile panel" data-action="rest-upgrade"><div class="rest-glyph" style="color:#d97b16">▲</div>' +
    "<h3>SMITH A CARD</h3><p>Upgrade 1 card in your deck forever: bigger damage, deeper block, brighter flame.</p></div>" +
    "</div></div>";
}

export function eventHtml(run, event) {
  const choices = event.choices.map((choice, i) =>
    '<button class="choice-btn" data-action="event-choice" data-index="' + i + '">' + esc(choice.label) +
    "<small>" + esc(choice.detail) + "</small></button>").join("");
  return skyBackdrop() +
    '<div class="screen center-screen">' +
    "<h2>" + esc(event.title.toUpperCase()) + "</h2>" +
    '<div class="event-body" style="margin-top:14px">' + esc(event.body) + "</div>" +
    '<div class="choice-col">' + choices + "</div>" +
    "</div>";
}

export function treasureHtml(run, relicId, gold) {
  const relic = relicId ? RELICS[relicId] : null;
  return skyBackdrop() +
    '<div class="screen center-screen">' +
    "<h2>TREASURE ISLAND</h2>" +
    '<div class="sub">A chest chained to a drifting rock, humming with stored dawn.</div>' +
    '<div class="panel" style="padding:28px 44px;text-align:center">' +
    (relic ? '<div style="width:92px;height:92px;margin:0 auto">' + glyphIcon(relic.icon, relic.color) + "</div>" +
      '<div style="font-size:30px;font-weight:bold;color:#7a2a08;margin-top:8px">' + esc(relic.name) + "</div>" +
      '<div style="font-size:18px;margin-top:5px">' + esc(relic.text) + "</div>" : "") +
    '<div style="font-size:22px;font-weight:bold;color:#b3540e;margin-top:12px">+' + gold + " GOLD</div></div>" +
    '<div style="margin-top:26px"><button class="big-btn" data-action="leave-room">TAKE AND CLIMB ON</button></div>' +
    "</div>";
}

export function deckOverlayHtml(run, title, action, filter) {
  const cards = run.deck.map((card, i) => {
    if (filter && !filter(card)) return "";
    return cardHtml(card, { small: true, data: 'data-action="' + action + '" data-index="' + i + '"' });
  }).join("");
  return '<div class="overlay"><h2>' + esc(title) + "</h2>" +
    '<div class="sub">Deck: ' + run.deck.length + " cards - seed " + esc(run.seed) + " - press Esc to close</div>" +
    '<div class="deck-grid">' + cards + "</div>" +
    '<button class="ghost-btn" data-action="close-overlay">CLOSE (Esc)</button></div>';
}

export function endHtml(run, won, score, timeText, grade) {
  const cls = CLASSES[run.classId];
  const stats = [
    [run.floor + " / " + MAP_FLOORS, "FLOOR REACHED"],
    [run.kills, "SPIRITS SNUFFED"],
    [run.deck.length, "CARDS IN DECK"],
    [run.relics.length, "RELICS HELD"],
    [run.gold, "GOLD LEFT"],
    [run.turns || 0, "TURNS PLAYED"],
    [timeText, "RUN TIME"],
  ].map((s) => '<div class="stat-tile panel"><div class="stat-num">' + s[0] + '</div><div class="stat-lbl">' + s[1] + "</div></div>").join("");
  const bars = [
    ["CLIMB", Math.round((run.floor / MAP_FLOORS) * 100), run.floor + " of " + MAP_FLOORS + " floors"],
    ["DECK POWER", Math.min(100, run.deck.length * 4 + run.relics.length * 7), run.deck.length + " cards, " + run.relics.length + " relics"],
    ["DAMAGE DEALT", Math.min(100, Math.round((run.damageDealt || 0) / 9)), (run.damageDealt || 0) + " total"],
  ].map((b) => '<div class="stat-bar"><div class="bar-lbl"><span>' + b[0] + "</span><span>" + b[2] + '</span></div>' +
    '<div class="bar-track"><div class="bar-fill" style="width:' + b[1] + '%"></div></div></div>').join("");
  return skyBackdrop() +
    '<div class="screen center-screen end-screen">' +
    '<div class="end-kicker">' + (won ? "THE STORM SOVEREIGN IS SNUFFED OUT" : "THE CLIMB ENDS HERE") + "</div>" +
    '<div class="end-title ' + (won ? "win" : "lose") + '">' + (won ? "VICTORY - DAWN RETURNS" : "THE LANTERN GOES DARK") + "</div>" +
    '<div class="sub" style="font-size:19px;max-width:920px;margin-bottom:2px">' + (won
      ? esc(cls.name) + " shatters the Sovereign into harmless rain. A hundred islands light their lamps again - yours burns brightest."
      : "The gale takes the flame on floor " + run.floor + ". Every keeper knows: a snuffed lantern is only a seed for the next climb.") +
    " Seed <b>" + esc(run.seed) + "</b>" + ((run.ascension || 0) > 0 ? " - Ascension " + run.ascension : "") + ".</div>" +
    '<div class="end-score-row">' +
    '<div class="grade-badge"><span class="grade-letter">' + esc(grade || "C") + '</span><span class="grade-lbl">GRADE</span></div>' +
    '<div class="end-score"><div class="score-num">' + score + '</div><div class="score-lbl">FINAL SCORE</div></div>' +
    '<div class="sprite-wrap">' + keeperSprite(cls.color, run.classId, true) + "</div>" +
    "</div>" +
    '<div class="end-stats">' + stats + "</div>" +
    '<div class="stat-bars panel">' + bars + "</div>" +
    '<div style="display:flex;gap:18px">' +
    '<button class="big-btn" data-action="new-run">PLAY AGAIN (R)</button>' +
    '<button class="ghost-btn" data-action="replay-seed">REPLAY THIS SEED</button>' +
    "</div></div>";
}
