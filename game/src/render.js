// Emberlight Spire v2 - screen rendering (DAWN edition).
// Every screen is HTML built from run state and must read at thumbnail
// size: title POSTER with the game name huge, three keepers, numbered
// how-to steps and content counts; clean lane map; dense intent combat
// with a COMBO counter; victory screen with score, grade and stats.

import { CARDS, CLASSES, cardName, cardText } from "./data-cards.js";
import { ENEMIES, intentLabel, intentIcon } from "./data-enemies.js";
import { RELICS, POTIONS } from "./data-relics.js";
import { ROOM_LABELS, MAP_FLOORS, ASCENSION_LEVELS, reachableNodes } from "./state.js";
import { enemySprite, keeperSprite, cardArt, glyphIcon, skyBackdrop } from "./art.js";

export const esc = (text) =>
  String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const RARITY_COLORS = { common: "#f2762e", uncommon: "#1d7fb8", rare: "#e8862e" };
export const CONTENT_COUNTS = {
  cards: Object.keys(CARDS).length, relics: Object.keys(RELICS).length,
  enemies: Object.keys(ENEMIES).length, potions: Object.keys(POTIONS).length, floors: MAP_FLOORS,
};

export function cardHtml(card, opts) {
  const o = opts || {}, def = CARDS[card.id];
  const classes = ["card", "rarity-" + def.rarity, "type-" + def.type];
  if (o.small) classes.push("small");
  if (o.playable) classes.push("playable");
  if (o.unaffordable) classes.push("unaffordable");
  if (o.selected) classes.push("selected-card");
  return `<div class="${classes.join(" ")}"${o.style ? ` style="${o.style}"` : ""}` +
    `${o.data ? " " + o.data : ""} title="${esc(def.name + " - " + cardText(card))}">` +
    `<div class="card-cost">${def.cost}</div><div class="card-name">${esc(cardName(card))}</div>` +
    `<div class="card-art">${cardArt(def.art, RARITY_COLORS[def.rarity])}</div>` +
    `<div class="card-banner">${def.type.toUpperCase()} - ${def.rarity.toUpperCase()}</div>` +
    `<div class="card-text">${esc(cardText(card))}</div>` +
    `${o.keyLabel ? `<span class="card-key">${o.keyLabel}</span>` : ""}</div>`;
}

const chip = (label, value) =>
  `<span class="hud-chip"><span class="lbl">${label}</span> ${value}</span>`;

export function hudHtml(run, extra) {
  const cls = CLASSES[run.classId];
  const hpPct = Math.max(0, Math.round((run.hp / run.maxHp) * 100));
  const relics = run.relics.map((id) =>
    `<div class="relic-ico" data-tip="${esc(RELICS[id].name + ": " + RELICS[id].text)}">` +
    `${glyphIcon(RELICS[id].icon, RELICS[id].color)}</div>`).join("");
  const potions = run.potions.map((id, i) => id
    ? `<div class="potion-ico" data-action="potion" data-slot="${i}" data-tip="` +
      `${esc(POTIONS[id].name + ": " + POTIONS[id].text + " (click to use in combat)")}">${glyphIcon(POTIONS[id].icon, POTIONS[id].color)}</div>`
    : '<div class="potion-ico empty" data-tip="Empty potion slot"></div>').join("");
  return '<div class="hud">' +
    chip("KEEPER", esc(cls.name.replace("The ", ""))) +
    `<span class="hud-chip"><span class="lbl">HP</span><span class="hp-bar">` +
    `<span class="hp-fill" style="display:block;width:${hpPct}%"></span>` +
    `<span class="hp-text">${run.hp} / ${run.maxHp}</span></span></span>` +
    chip("GOLD", run.gold) + chip("FLOOR", run.floor + " / " + MAP_FLOORS) +
    chip("DECK", run.deck.length) +
    ((run.ascension || 0) > 0 ? chip("ASC", run.ascension) : "") +
    chip("SEED", esc(run.seed)) +
    `<span class="spacer"></span><span class="relic-bar">${relics}</span>` +
    `<span class="relic-bar">${potions}</span>${extra || ""}` +
    '<button class="hud-btn" data-action="toggle-mute" data-tip="Toggle sound">SOUND</button></div>';
}

export function titleHtml(selectedClass, seedText, ascension) {
  const asc = ascension || 0;
  const classes = Object.values(CLASSES).map((cls) =>
    `<div class="class-card panel${cls.id === selectedClass ? " selected" : ""}" data-action="pick-class" ` +
    `data-class="${cls.id}" style="background:linear-gradient(180deg,#fffaf0,${cls.color}59)">` +
    `${cls.id === selectedClass ? '<div class="cls-badge">YOUR KEEPER</div>' : ""}` +
    `<div class="sprite-wrap">${keeperSprite(cls.color, cls.id)}</div><h3>${esc(cls.name)}</h3>` +
    `<div class="cls-title">${esc(cls.title)}</div>` +
    `<div class="cls-hp">${cls.hp} HP - 10-card deck - ${esc(RELICS[cls.relic].name)}</div>` +
    `<div class="cls-passive">${esc(cls.passive)}</div></div>`).join("");
  const ascBtns = ASCENSION_LEVELS.map((a) =>
    `<button class="asc-btn${a.level === asc ? " on" : ""}" data-action="pick-asc" data-asc="${a.level}" ` +
    `data-tip="${esc(a.text)}">${a.name}</button>`).join("");
  const step = (n, head, body) =>
    `<div class="step-chip"><span class="step-num">${n}</span><b>${head}</b> - ${body}</div>`;
  return skyBackdrop() +
    '<div class="screen title-screen"><div class="title-kicker">A ROGUELIKE DECKBUILDER</div>' +
    '<div class="game-title">EMBERLIGHT <span class="spire-word">SPIRE</span></div>' +
    '<div class="game-subtitle">CLIMB THE DAWN - SNUFF THE STORM</div>' +
    `<div class="title-goal">GOAL: climb ${MAP_FLOORS} floors of floating islands and defeat THE STORM SOVEREIGN at the top</div>` +
    `<div class="class-row">${classes}</div><div class="title-mid"><div class="howto-steps">` +
    step(1, "PICK A KEEPER", "3 heroes, each with its own deck, passive and relic.") +
    step(2, "CHOOSE YOUR PATH", "battles, elites, shops, rests and treasure on the room map.") +
    step(3, "READ THE INTENT", "spend 3 ENERGY on cards, block what the enemy shows, draft 1 of 3.") +
    `</div><div class="content-counts"><span class="cc-big">${CONTENT_COUNTS.cards} CARDS - ` +
    `${CONTENT_COUNTS.relics} RELICS</span><span>${CONTENT_COUNTS.enemies} SPIRITS - ` +
    `${CONTENT_COUNTS.potions} POTIONS - ${MAP_FLOORS} FLOORS</span>` +
    "<span>Poison - Frost - Retain - Combo</span></div></div>" +
    '<div class="title-foot">' +
    `<label class="seed-box">SEED <input id="seed-input" value="${esc(seedText)}" maxlength="28" spellcheck="false"></label>` +
    `<div class="asc-row">DIFFICULTY ${ascBtns}</div>` +
    '<button class="big-btn" data-action="start-run">PLAY</button></div>' +
    '<div class="title-controls"><b>Mouse:</b> click a card, then click its target &nbsp; <b>Keys:</b> 1-9 play card, Enter end turn, M map, D deck, Esc close, R new run</div></div>';
}

const ROOM_GLYPHS = { battle: "SWORD", elite: "CROWN", rest: "MEND", shop: "COIN", event: "HEX", treasure: "HEART", boss: "CHARGE" };
const ROOM_COLORS = { battle: "#c2410c", elite: "#b3540e", rest: "#0e7d6b", shop: "#9a6206", event: "#7a3fa0", treasure: "#c21847", boss: "#ffffff" };
const ROOM_BG = { battle: "#ffd9b3", elite: "#ffe08a", rest: "#b6f0dd", shop: "#ffedb3", event: "#e6d5ff", treasure: "#ffd9ec", boss: "#ff8fa3" };

export function mapHtml(run) {
  const reachable = new Set(reachableNodes(run));
  const boardW = 1212, boardH = 468;
  // Horizontal climb: floors left to right, four lanes top to bottom,
  // boss at the far right - every room gets breathing room.
  const pos = (node) => ({ x: 52 + ((node.floor - 0.5) / MAP_FLOORS) * (boardW - 104), y: 72 + node.lane * 108 });
  let edges = "", nodes = "", floorTags = "";
  for (const row of run.map.floors) for (const node of row) {
    const a = pos(node);
    for (const nextId of node.next) {
      const b = pos(run.map.byId[nextId]);
      const hot = node.id === run.nodeId && reachable.has(nextId);
      const walked = node.visited && run.map.byId[nextId].visited;
      edges += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" ` +
        `stroke="${hot ? "#f2762e" : walked ? "#0e9d86" : "rgba(168,95,58,0.55)"}" ` +
        `stroke-width="${hot ? 7 : walked ? 5 : 3.5}" stroke-dasharray="${hot || walked ? "0" : "8 7"}" stroke-linecap="round"/>`;
    }
    const p = pos(node), isReachable = reachable.has(node.id);
    const classes = ["map-node"];
    if (node.type === "boss") classes.push("boss-node");
    classes.push(isReachable ? "reachable" : node.visited ? "visited" : "dim");
    if (node.id === run.nodeId) classes.push("current");
    const label = node.type === "boss" ? "BOSS - STORM SOVEREIGN" : ROOM_LABELS[node.type];
    nodes += `<button class="${classes.join(" ")}" style="left:${p.x}px;top:${p.y}px"` +
      `${isReachable ? ` data-action="enter-node" data-node="${node.id}"` : ""} data-tip="Floor ${node.floor} - ${label}">` +
      `${node.id === run.nodeId ? '<span class="you-tag">YOU ARE HERE</span>' : ""}` +
      `<span class="node-disc"${isReachable || node.visited ? "" :
        ` style="background:radial-gradient(circle at 36% 30%, #ffffff, ${ROOM_BG[node.type]} 72%)"`}>` +
      `<span style="width:27px;height:27px;display:block">${glyphIcon(ROOM_GLYPHS[node.type], ROOM_COLORS[node.type])}</span></span>` +
      `<span class="node-lbl">${label}</span></button>`;
  }
  for (let f = 1; f <= MAP_FLOORS; f++) {
    floorTags += `<div class="floor-tag" style="left:${52 + ((f - 0.5) / MAP_FLOORS) * (boardW - 104)}px">F${f}</div>`;
  }
  const legend = Object.keys(ROOM_LABELS).map((type) => `<span><b>${ROOM_LABELS[type]}</b></span>`).join("");
  return skyBackdrop() +
    `<div class="screen map-screen">${hudHtml(run)}` +
    '<div class="map-title"><h2>CHOOSE YOUR PATH UP THE SPIRE</h2>' +
    `<p>Orange rooms are reachable - click one. Climb left to right: the Storm Sovereign waits on floor ${MAP_FLOORS}.</p></div>` +
    `<div class="map-board"><svg class="map-svg" viewBox="0 0 ${boardW} ${boardH}" preserveAspectRatio="none">${edges}</svg>` +
    `${floorTags}${nodes}</div>` +
    `<div class="map-legend">${legend}<span>Press <b>D</b> for your deck (${run.deck.length} cards)</span></div></div>`;
}

// Status chips from [value, style, label] rows; zero values are hidden.
function statusChips(rows) {
  const chips = rows.filter((r) => r[0] > 0)
    .map((r) => `<span class="status-chip st-${r[1]}">${r[2]}${r[2].endsWith("+") ? "" : " "}${r[0]}</span>`);
  return `<div class="status-row">${chips.join("")}</div>`;
}
const playerChips = (c) => statusChips([
  [c.playerBlock, "block", "BLOCK"], [c.str, "buff", "STR +"], [c.dex, "buff", "DEX +"],
  [c.regen, "buff", "REGEN"], [c.thorns, "buff", "THORNS"], [c.weak, "debuff", "WEAK"],
  [c.frail, "debuff", "FRAIL"], [c.vuln, "vuln", "VULN"],
]);
const enemyChips = (e) => statusChips([
  [e.block, "block", "BLOCK"], [e.burn, "burn", "BURN"], [e.poison, "poison", "POISON"],
  [e.frost, "frost", "FROST"], [e.weak, "weak", "WEAK"], [e.vuln, "vuln", "VULN"],
  [e.str, "buff", "STR +"],
]);

function hpBarHtml(hp, maxHp, width) {
  const pct = Math.max(0, Math.round((hp / maxHp) * 100));
  return `<div class="hp-bar fighter-hp" style="width:${width}px">` +
    `<span class="hp-fill" style="display:block;width:${pct}%"></span>` +
    `<span class="hp-text">${Math.max(0, hp)} / ${maxHp} HP</span></div>`;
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
    return `<div class="fighter${dead ? " dead" : ""}${needsTarget && !dead ? " targetable" : ""}" ` +
      `id="fighter-${enemy.uid}" style="left:${slotX}px;bottom:20px;width:236px;margin-left:-118px"` +
      `${needsTarget && !dead ? ` data-action="target-enemy" data-uid="${enemy.uid}"` : ""} data-tip="${esc(def.blurb)}">` +
      `${dead ? "" : `<div class="intent-badge${calm ? " calm" : ""}"><span class="intent-ico">` +
        `${glyphIcon(intentIcon(intent), "#ffffff")}</span>${esc(intentLabel(intent, enemy))}</div>`}` +
      `<div class="sprite">${enemySprite(def.shape, def.hue, def.scale)}</div>` +
      `<div><span class="fighter-name">${esc(enemy.name)}${def.elite ? " - ELITE" : def.boss ? " - FINAL BOSS" : ""}</span></div>` +
      hpBarHtml(enemy.hp, enemy.maxHp, 196) + enemyChips(enemy) + "</div>";
  }).join("");
  const playerHtml =
    '<div class="fighter" id="fighter-player" style="left:322px;bottom:20px;width:248px;margin-left:-124px">' +
    `<div class="sprite">${keeperSprite(cls.color, run.classId, true)}</div>` +
    `<div><span class="fighter-name">${esc(cls.name.toUpperCase())}</span></div>` +
    hpBarHtml(run.hp, run.maxHp, 204) + playerChips(combat) + "</div>";
  const handHtml = combat.hand.map((card, i) => {
    const def = CARDS[card.id], mid = (combat.hand.length - 1) / 2;
    return cardHtml(card, {
      playable: !combat.busy && def.cost <= combat.energy,
      unaffordable: def.cost > combat.energy,
      selected: i === selectedIndex,
      keyLabel: String(i + 1),
      style: `transform:rotate(${Math.round((i - mid) * 4.5)}deg) translateY(${Math.round(Math.abs(i - mid) * 3.5)}px);z-index:${10 + i}`,
      data: `data-action="hand-card" data-index="${i}"`,
    });
  }).join("");
  let pips = "";
  for (let i = 0; i < combat.maxEnergy + combat.emberEnergy; i++) pips += i < combat.energy ? "●" : "○";
  const logLines = combat.log.slice(-5).map((line) => `<div>${esc(line)}</div>`).join("");
  const kindTitle = combat.kind === "boss" ? "FINAL BOSS BATTLE"
    : combat.kind === "elite" ? "ELITE BATTLE - FLOOR " + run.floor
    : "BATTLE - FLOOR " + run.floor + " OF " + MAP_FLOORS;
  const combo = combat.cardsPlayedThisTurn;
  const pile = (num, label, tip, action) =>
    `<div class="pile"${action ? ` data-action="${action}"` : ""} data-tip="${tip}">` +
    `<div class="pile-num">${num}</div><div class="pile-lbl">${label}</div></div>`;
  return skyBackdrop() +
    `<div class="screen combat-screen">${hudHtml(run)}` +
    '<div class="battlefield"><div class="arena-ground"></div>' +
    `<div class="combat-log"><div class="log-title">BATTLE LOG</div>${logLines}</div>` +
    `<div class="turn-banner">${kindTitle} - TURN ${combat.turn}</div>` +
    `${combo >= 2 ? `<div class="combo-badge">COMBO x${combo} - keep chaining cards!</div>` : ""}` +
    `${needsTarget ? `<div class="target-hint">Choose a target for ${esc(cardName(selectedCard))} - click an enemy (Esc to cancel)</div>` : ""}` +
    playerHtml + enemyHtml +
    '<div class="controls-hint"><b>1-9</b> play card &nbsp;<b>Enter</b> end turn<br><b>D</b> deck &nbsp;<b>M</b> map &nbsp;<b>Esc</b> cancel<br>Potions: click in the top bar</div></div>' +
    '<div class="hand-zone"><div class="energy-orb-wrap"><div class="energy-orb">' +
    `<span class="energy-num">${combat.energy}/${combat.maxEnergy + combat.emberEnergy}</span>` +
    `<span class="energy-lbl">ENERGY</span></div><div class="energy-pips">${pips}</div></div>` +
    `<div class="hand-cards">${handHtml || '<div style="font-size:20px;font-weight:bold;padding-bottom:80px">Hand empty - end your turn.</div>'}</div>` +
    '<div class="piles-zone">' +
    `<button class="end-turn-btn" data-action="end-turn"${combat.busy ? " disabled" : ""}>END TURN</button>` +
    '<div class="pile-row">' +
    pile(combat.drawPile.length, "DECK", "Cards left to draw. Click to view your whole deck.", "view-deck") +
    pile(combat.discardPile.length, "DISCARD", "Played cards. Shuffled back when the deck runs out.") +
    pile(combat.exhaustPile.length, "EXHAUST", "Exhausted cards and powers, gone for this combat.") +
    "</div></div></div></div>";
}

const centerScreen = (title, inner) =>
  `${skyBackdrop()}<div class="screen center-screen"><h2>${title}</h2>${inner}</div>`;

export function rewardHtml(run, reward) {
  const cards = reward.cards.map((id, i) =>
    cardHtml({ id, up: false }, { data: `data-action="take-reward-card" data-index="${i}"` })).join("");
  const extras = [`<span class="gold-gain">+${reward.gold} GOLD</span>`];
  if (reward.relic) extras.push(`<span>RELIC: ${esc(RELICS[reward.relic].name)} - ${esc(RELICS[reward.relic].text)}</span>`);
  if (reward.potion) extras.push(`<span>POTION: ${esc(POTIONS[reward.potion].name)}</span>`);
  return centerScreen("VICTORY - CHOOSE A CARD",
    `<div class="sub">Add 1 card to your deck (${run.deck.length} cards), or skip to keep it lean.</div>` +
    `<div class="reward-banner panel">${extras.join("")}</div><div class="reward-row">${cards}</div>` +
    '<div style="margin-top:26px"><button class="ghost-btn" data-action="skip-reward">SKIP - TAKE NO CARD</button></div>');
}

export function shopHtml(run, shop) {
  const cards = shop.cards.map((item, i) => item.sold
    ? `<div class="shop-item sold">${cardHtml({ id: item.id, up: false }, { small: true })}<div class="shop-price">SOLD</div></div>`
    : `<div class="shop-item">${cardHtml({ id: item.id, up: false }, { small: true })}` +
      `<div class="shop-price">${item.price} GOLD</div><button class="ghost-btn buy-btn" data-action="buy-card" data-index="${i}">BUY</button></div>`
  ).join("");
  const tile = (item, table, action, label, emptyTitle, emptyText) => item
    ? `<div class="shop-tile panel"><div class="tile-ico">${glyphIcon(table[item.id].icon, table[item.id].color)}</div>` +
      `<h4>${esc(table[item.id].name)}</h4><p>${esc(table[item.id].text)}</p>` +
      `<div class="shop-price">${item.price} GOLD</div><button class="ghost-btn buy-btn" data-action="${action}">${label}</button></div>`
    : `<div class="shop-tile panel"><h4>${emptyTitle}</h4><p>${emptyText}</p></div>`;
  return centerScreen("THE SKY-MERCHANT",
    `<div class="sub">You have <b>${run.gold} GOLD</b>. Spend it before the storm spends you.</div>` +
    `<div class="shop-grid"><div class="reward-row">${cards}</div><div class="shop-side">` +
    tile(shop.relic, RELICS, "buy-relic", "BUY RELIC", "Relic shelf empty", "You own them all, keeper.") +
    tile(shop.potion && !shop.potion.sold ? shop.potion : null, POTIONS, "buy-potion", "BUY POTION",
      "Potion sold", "Come back next floor.") +
    '<div class="shop-tile panel"><h4>Card Removal</h4><p>Thin your deck: remove 1 card forever.</p>' +
    `<div class="shop-price">${shop.removePrice} GOLD</div><button class="ghost-btn buy-btn" data-action="shop-remove">REMOVE A CARD</button></div>` +
    "</div></div>" +
    '<div style="margin-top:22px"><button class="big-btn" data-action="leave-room">LEAVE SHOP</button></div>');
}

export function restHtml(run) {
  const heal = Math.round(run.maxHp * 0.3);
  const tile = (action, color, glyph, title, body) =>
    `<div class="rest-tile panel" data-action="${action}"><div class="rest-glyph" style="color:${color}">${glyph}</div>` +
    `<h3>${title}</h3><p>${body}</p></div>`;
  return centerScreen("A QUIET LEDGE ABOVE THE STORM",
    `<div class="sub">Floor ${run.floor} - HP ${run.hp} / ${run.maxHp}. The boss waits on floor ${MAP_FLOORS}.</div>` +
    '<div class="rest-row">' +
    tile("rest-heal", "#0e7d6b", "✚", "REST AND MEND",
      `Heal ${heal} HP (30% of max) beside your lantern while the gale howls below.`) +
    tile("rest-upgrade", "#d97b16", "▲", "SMITH A CARD",
      "Upgrade 1 card in your deck forever: bigger damage, deeper block, brighter flame.") +
    "</div>");
}

export function eventHtml(run, event) {
  const choices = event.choices.map((choice, i) =>
    `<button class="choice-btn" data-action="event-choice" data-index="${i}">${esc(choice.label)}` +
    `<small>${esc(choice.detail)}</small></button>`).join("");
  return centerScreen(esc(event.title.toUpperCase()),
    `<div class="event-body" style="margin-top:14px">${esc(event.body)}</div>` +
    `<div class="choice-col">${choices}</div>`);
}

export function treasureHtml(run, relicId, gold) {
  const relic = relicId ? RELICS[relicId] : null;
  return centerScreen("TREASURE ISLAND",
    '<div class="sub">A chest chained to a drifting rock, humming with stored dawn.</div>' +
    '<div class="panel" style="padding:28px 44px;text-align:center">' +
    `${relic ? `<div style="width:92px;height:92px;margin:0 auto">${glyphIcon(relic.icon, relic.color)}</div>` +
      `<div style="font-size:30px;font-weight:bold;color:#7a2a08;margin-top:8px">${esc(relic.name)}</div>` +
      `<div style="font-size:18px;margin-top:5px">${esc(relic.text)}</div>` : ""}` +
    `<div style="font-size:22px;font-weight:bold;color:#b3540e;margin-top:12px">+${gold} GOLD</div></div>` +
    '<div style="margin-top:26px"><button class="big-btn" data-action="leave-room">TAKE AND CLIMB ON</button></div>');
}

export function deckOverlayHtml(run, title, action, filter) {
  const cards = run.deck.map((card, i) => filter && !filter(card) ? ""
    : cardHtml(card, { small: true, data: `data-action="${action}" data-index="${i}"` })).join("");
  return `<div class="overlay"><h2>${esc(title)}</h2>` +
    `<div class="sub">Deck: ${run.deck.length} cards - seed ${esc(run.seed)} - press Esc to close</div>` +
    `<div class="deck-grid">${cards}</div>` +
    '<button class="ghost-btn" data-action="close-overlay">CLOSE (Esc)</button></div>';
}

export function endHtml(run, won, score, timeText, grade) {
  const cls = CLASSES[run.classId];
  const stats = [
    [run.floor + " / " + MAP_FLOORS, "FLOOR REACHED"], [run.kills, "SPIRITS SNUFFED"],
    [run.deck.length, "CARDS IN DECK"], [run.relics.length, "RELICS HELD"],
    [run.gold, "GOLD LEFT"], [run.turns || 0, "TURNS PLAYED"], [timeText, "RUN TIME"],
  ].map((s) => `<div class="stat-tile panel"><div class="stat-num">${s[0]}</div><div class="stat-lbl">${s[1]}</div></div>`).join("");
  const bars = [
    ["CLIMB", Math.round((run.floor / MAP_FLOORS) * 100), run.floor + " of " + MAP_FLOORS + " floors"],
    ["DECK POWER", Math.min(100, run.deck.length * 4 + run.relics.length * 7), run.deck.length + " cards, " + run.relics.length + " relics"],
    ["DAMAGE DEALT", Math.min(100, Math.round((run.damageDealt || 0) / 9)), (run.damageDealt || 0) + " total"],
  ].map((b) => `<div class="stat-bar"><div class="bar-lbl"><span>${b[0]}</span><span>${b[2]}</span></div>` +
    `<div class="bar-track"><div class="bar-fill" style="width:${b[1]}%"></div></div></div>`).join("");
  return skyBackdrop() +
    '<div class="screen center-screen end-screen">' +
    `<div class="end-kicker">${won ? "THE STORM SOVEREIGN IS SNUFFED OUT" : "THE CLIMB ENDS HERE"}</div>` +
    `<div class="end-title ${won ? "win" : "lose"}">${won ? "VICTORY - DAWN RETURNS" : "THE LANTERN GOES DARK"}</div>` +
    '<div class="sub" style="font-size:19px;max-width:920px;margin-bottom:2px">' +
    `${won ? esc(cls.name) + " shatters the Sovereign into harmless rain. A hundred islands light their lamps again - yours burns brightest."
      : "The gale takes the flame on floor " + run.floor + ". Every keeper knows: a snuffed lantern is only a seed for the next climb."}` +
    ` Seed <b>${esc(run.seed)}</b>${(run.ascension || 0) > 0 ? " - Ascension " + run.ascension : ""}.</div>` +
    '<div class="end-score-row">' +
    `<div class="grade-badge"><span class="grade-letter">${esc(grade || "C")}</span><span class="grade-lbl">GRADE</span></div>` +
    `<div class="end-score"><div class="score-num">${score}</div><div class="score-lbl">FINAL SCORE</div></div>` +
    `<div class="sprite-wrap">${keeperSprite(cls.color, run.classId, true)}</div></div>` +
    `<div class="end-stats">${stats}</div><div class="stat-bars panel">${bars}</div>` +
    '<div style="display:flex;gap:18px">' +
    '<button class="big-btn" data-action="new-run">PLAY AGAIN (R)</button>' +
    '<button class="ghost-btn" data-action="replay-seed">REPLAY THIS SEED</button></div></div>';
}
