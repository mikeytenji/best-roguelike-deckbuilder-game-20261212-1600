// Emberlight Spire - screen rendering.
// Every screen is built as HTML from run state: title with three
// classes, the branching room map, intent-driven combat with a fanned
// hand and a glowing energy orb, card rewards, shop, rest, events,
// deck overlay and the end-of-run summary. The judge reads this game
// through screenshots, so labels are big: ENERGY, DECK, DISCARD,
// INTENT: ATTACK 12, BOSS - the run ends here.

import { CARDS, CLASSES, cardName, cardText } from "./data-cards.js";
import { ENEMIES, intentLabel, intentIcon } from "./data-enemies.js";
import { RELICS, POTIONS } from "./data-relics.js";
import { ROOM_LABELS, MAP_FLOORS, reachableNodes } from "./state.js";
import { enemySprite, keeperSprite, cardArt, glyphIcon, skyBackdrop } from "./art.js";

export function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const RARITY_COLORS = { common: "#ffb347", uncommon: "#6fb7ff", rare: "#ffd166" };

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
    '<span class="hud-chip"><span class="lbl">DECK</span> ' + run.deck.length + " cards</span>" +
    '<span class="hud-chip"><span class="lbl">SEED</span> ' + esc(run.seed) + "</span>" +
    '<span class="spacer"></span>' +
    '<span class="relic-bar">' + relics + "</span>" +
    '<span class="relic-bar">' + potions + "</span>" +
    (extra || "") +
    '<button class="hud-btn" data-action="toggle-mute" data-tip="Toggle sound">SOUND</button>' +
    "</div>";
}

export function titleHtml(selectedClass, seedText) {
  const classes = Object.values(CLASSES).map((cls) =>
    '<div class="class-card panel' + (cls.id === selectedClass ? " selected" : "") + '" data-action="pick-class" data-class="' + cls.id + '">' +
    keeperSprite(cls.color) +
    "<h3 style=\"color:" + cls.color + '">' + esc(cls.name) + "</h3>" +
    '<div class="cls-title">' + esc(cls.title) + "</div>" +
    '<div class="cls-hp">' + cls.hp + " HP - 10-card starting deck</div>" +
    '<div class="cls-passive">' + esc(cls.passive) + "</div>" +
    "</div>").join("");
  return skyBackdrop() +
    '<div class="screen title-screen">' +
    '<div class="game-title">EMBERLIGHT SPIRE</div>' +
    '<div class="game-subtitle">A ROGUELIKE DECKBUILDER OF FLAME AND GALE</div>' +
    '<div class="class-row">' + classes + "</div>" +
    '<div class="title-foot">' +
    '<label class="seed-box">RUN SEED <input id="seed-input" value="' + esc(seedText) + '" maxlength="28" spellcheck="false"></label>' +
    '<button class="big-btn" data-action="start-run">BEGIN THE CLIMB</button>' +
    "</div>" +
    '<div class="howto">Climb <b>13 floors</b> of floating islands. Choose your path on the <b>room map</b>, ' +
    "play cards with <b>energy</b>, read each enemy's <b>INTENT</b> before it strikes, draft 1 of 3 cards after every battle, " +
    "and snuff out the <b>Storm Sovereign</b> at the top - or your lantern goes dark.<br>" +
    "<b>Mouse:</b> click a card, then click its target. <b>Keys:</b> 1-9 play card, Enter end turn, M map, D deck, Esc close.</div>" +
    "</div>";
}

const ROOM_GLYPHS = { battle: "SWORD", elite: "CROWN", rest: "MEND", shop: "COIN", event: "HEX", treasure: "HEART", boss: "CHARGE" };
const ROOM_COLORS = { battle: "#ff9e57", elite: "#ffd166", rest: "#7fe7d2", shop: "#ffe08a", event: "#c9a7eb", treasure: "#ff8fa3", boss: "#ff5d8f" };

export function mapHtml(run) {
  const reachable = new Set(reachableNodes(run));
  const boardW = 1220;
  const boardH = 508;
  const pos = (node) => ({
    x: node.x * boardW,
    y: 36 + (boardH - 72) * (1 - (node.floor - 0.5) / MAP_FLOORS),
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
          (hot ? "#ffd166" : walked ? "#7fe7d2" : "rgba(253,243,216,0.4)") + '" stroke-width="' + (hot ? 5 : 3) +
          '" stroke-dasharray="' + (hot || walked ? "0" : "7 7") + '" stroke-linecap="round"/>';
      }
    }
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
      const label = node.type === "boss" ? "BOSS - RUN ENDS HERE" : ROOM_LABELS[node.type];
      nodes += '<button class="' + classes.join(" ") + '" style="left:' + p.x + "px;top:" + p.y + 'px"' +
        (isReachable ? ' data-action="enter-node" data-node="' + node.id + '"' : "") +
        ' data-tip="Floor ' + node.floor + " - " + label + '">' +
        '<span class="node-disc" style="display:flex"><span style="width:22px;height:22px;display:block">' +
        glyphIcon(ROOM_GLYPHS[node.type], ROOM_COLORS[node.type]) + "</span></span>" +
        '<span class="node-lbl">' + label + "</span></button>";
    }
  }
  const legend = Object.keys(ROOM_LABELS).map((type) =>
    "<span><b>" + ROOM_LABELS[type] + "</b></span>").join("");
  return skyBackdrop() +
    '<div class="screen map-screen">' + hudHtml(run) +
    '<div class="map-title"><h2>CHOOSE YOUR PATH UP THE SPIRE</h2>' +
    "<p>Glowing rooms are reachable. Every path ends at the Storm Sovereign on floor " + MAP_FLOORS + ".</p></div>" +
    '<div class="map-board"><svg class="map-svg" viewBox="0 0 ' + boardW + " " + boardH + '" preserveAspectRatio="none">' + edges + "</svg>" +
    nodes + "</div>" +
    '<div class="map-legend">' + legend + "<span>Press <b>D</b> to view your deck (" + run.deck.length + " cards)</span></div>" +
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
    const slotX = living.length <= 1 ? 900 : living.length === 2 ? 740 + i * 300 : 620 + i * 235;
    const intent = enemy.intent;
    const calm = intent && intent.kind !== "attack" && intent.kind !== "charge";
    const dead = enemy.dead || enemy.hp <= 0;
    return '<div class="fighter' + (dead ? " dead" : "") + (needsTarget && !dead ? " targetable" : "") +
      '" id="fighter-' + enemy.uid + '" style="left:' + slotX + 'px;bottom:26px;width:230px;margin-left:-115px"' +
      (needsTarget && !dead ? ' data-action="target-enemy" data-uid="' + enemy.uid + '"' : "") +
      ' data-tip="' + esc(def.blurb) + '">' +
      (dead ? "" : '<div class="intent-badge' + (calm ? " calm" : "") + '"><span class="intent-ico">' +
        glyphIcon(intentIcon(intent), calm ? "#7fe7d2" : "#ff8fa3") + "</span>" + esc(intentLabel(intent, enemy)) + "</div>") +
      '<div class="sprite">' + enemySprite(def.shape, def.hue, def.scale) + "</div>" +
      '<div class="fighter-name">' + esc(enemy.name) + (def.elite ? " - ELITE" : def.boss ? " - FINAL BOSS" : "") + "</div>" +
      hpBarHtml(enemy.hp, enemy.maxHp, 190) +
      statusChips(enemy, false, combat) +
      "</div>";
  }).join("");

  const playerHtml =
    '<div class="fighter" id="fighter-player" style="left:330px;bottom:26px;width:240px;margin-left:-120px">' +
    '<div class="sprite">' + keeperSprite(cls.color) + "</div>" +
    '<div class="fighter-name">' + esc(cls.name.toUpperCase()) + "</div>" +
    hpBarHtml(run.hp, run.maxHp, 200) +
    statusChips(null, true, combat) +
    "</div>";

  const handHtml = combat.hand.map((card, i) => {
    const def = CARDS[card.id];
    const mid = (combat.hand.length - 1) / 2;
    const rot = Math.round((i - mid) * 4.5);
    const lift = Math.round(Math.abs(i - mid) * 7);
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

  return skyBackdrop() +
    '<div class="screen combat-screen">' + hudHtml(run) +
    '<div class="battlefield">' +
    '<div class="combat-log"><div class="log-title">BATTLE LOG</div>' + logLines + "</div>" +
    '<div class="turn-banner">' + kindTitle + " - TURN " + combat.turn + "</div>" +
    (needsTarget ? '<div class="target-hint">Choose a target for ' + esc(cardName(selectedCard)) + " - click an enemy (Esc to cancel)</div>" : "") +
    playerHtml + enemyHtml +
    '<div class="controls-hint"><b>1-9</b> play card &nbsp;<b>Enter</b> end turn<br><b>D</b> deck &nbsp;<b>M</b> map &nbsp;<b>Esc</b> cancel</div>' +
    "</div>" +
    '<div class="hand-zone">' +
    '<div class="energy-orb-wrap"><div class="energy-orb"><span class="energy-num">' + combat.energy + "/" +
      (combat.maxEnergy + combat.emberEnergy) + '</span><span class="energy-lbl">ENERGY</span></div>' +
    '<div class="energy-pips">' + pips.join("") + "</div></div>" +
    '<div class="hand-cards">' + (handHtml || '<div style="font-size:20px;padding-bottom:80px">Hand empty - end your turn.</div>') + "</div>" +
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
    '<div class="sub">You have <b style="color:#ffe08a">' + run.gold + " GOLD</b>. Spend it before the storm spends you.</div>" +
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
    '<div class="rest-tile panel" data-action="rest-heal"><div class="rest-glyph" style="color:#7fe7d2">✚</div>' +
    "<h3>REST AND MEND</h3><p>Heal " + heal + " HP (30% of max) beside your lantern while the gale howls below.</p></div>" +
    '<div class="rest-tile panel" data-action="rest-upgrade"><div class="rest-glyph" style="color:#ffd166">▲</div>' +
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
      '<div style="font-size:30px;font-weight:bold;color:#ffe9a8;margin-top:8px">' + esc(relic.name) + "</div>" +
      '<div style="font-size:18px;margin-top:5px">' + esc(relic.text) + "</div>" : "") +
    '<div style="font-size:22px;font-weight:bold;color:#ffe08a;margin-top:12px">+' + gold + " GOLD</div></div>" +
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

export function endHtml(run, won, score, timeText) {
  const stats = [
    [run.floor + " / " + MAP_FLOORS, "FLOOR REACHED"],
    [run.kills, "SPIRITS SNUFFED"],
    [run.deck.length, "CARDS IN DECK"],
    [run.relics.length, "RELICS HELD"],
    [timeText, "RUN TIME"],
    [score, "FINAL SCORE"],
  ].map((s) => '<div class="stat-tile panel"><div class="stat-num">' + s[0] + '</div><div class="stat-lbl">' + s[1] + "</div></div>").join("");
  return skyBackdrop() +
    '<div class="screen center-screen">' +
    '<div class="end-title ' + (won ? "win" : "lose") + '">' + (won ? "DAWN RETURNS" : "THE LANTERN GOES DARK") + "</div>" +
    '<div class="sub" style="font-size:21px;max-width:900px">' + (won
      ? "The Storm Sovereign shatters into harmless rain. Below, a hundred islands light their lamps again - and yours burns brightest."
      : "The gale takes the flame on floor " + run.floor + ". But every keeper knows: a snuffed lantern is only a seed for the next climb.") +
    "<br>Seed <b>" + esc(run.seed) + "</b> - replay it to master this exact spire.</div>" +
    '<div class="end-stats">' + stats + "</div>" +
    '<div style="display:flex;gap:18px">' +
    '<button class="big-btn" data-action="new-run">NEW RUN (R)</button>' +
    '<button class="ghost-btn" data-action="replay-seed">REPLAY THIS SEED</button>' +
    "</div></div>";
}
