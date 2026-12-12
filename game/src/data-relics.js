// Emberlight Spire - relics, potions and sky-island events.
// Relics are permanent passives won from elites, treasure rooms and the
// shop. Every relic below is wired into combat.js / state.js and really
// does what its tooltip says.

export const RELICS = {
  brassKey: { name: "Brass Key", icon: "KEY", color: "#ffd166",
    text: "Gain 8 Block at the start of each combat." },
  windCompass: { name: "Wind Compass", icon: "COMPASS", color: "#7fe7d2",
    text: "Draw 1 extra card on turn 1 of each combat." },
  ashVial: { name: "Ash Vial", icon: "VIAL", color: "#ff9e57",
    text: "Enemies start each combat with 2 Burn." },
  stormGlass: { name: "Storm Glass", icon: "GLASS", color: "#aee2ff",
    text: "Gain 1 extra Energy on turn 1 of each combat." },
  ironWick: { name: "Iron Wick", icon: "WICK", color: "#e0e7ff",
    text: "Your Block no longer expires at end of turn (halved instead)." },
  gildedAbacus: { name: "Gilded Abacus", icon: "ABACUS", color: "#ffe08a",
    text: "Gain 25% more Gold from battles." },
  phoenixFeather: { name: "Phoenix Feather", icon: "FEATHER", color: "#ff7a59",
    text: "The first time you would die, revive at 30% HP instead." },
  echoBell: { name: "Echo Bell", icon: "BELL", color: "#c9a7eb",
    text: "Every 3rd card you play each turn draws 1 card." },
  thornCrown: { name: "Thorn Crown", icon: "CROWN", color: "#9be15d",
    text: "Gain 3 Thorns in every combat." },
  sunDial: { name: "Sun Dial", icon: "DIAL", color: "#ffd166",
    text: "Heal 2 HP after every battle." },
  luckyCoin: { name: "Lucky Coin", icon: "COIN", color: "#ffe08a",
    text: "Card rewards offer 4 choices instead of 3." },
  heartLantern: { name: "Heart Lantern", icon: "HEART", color: "#ff5d8f",
    text: "Gain 12 Max HP and heal 12 (when gained)." },
  warDrum: { name: "War Drum", icon: "DRUM", color: "#ff9e57",
    text: "Gain 1 Strength at the start of each combat." },
  mistCloak: { name: "Mist Cloak", icon: "CLOAK", color: "#b388ff",
    text: "The first attack against you each combat deals 0 damage." },
};

export const POTIONS = {
  fireFlask: { name: "Fire Flask", icon: "FLASK", color: "#ff7a59",
    text: "Deal 12 damage to ALL enemies." },
  stoneTonic: { name: "Stone Tonic", icon: "TONIC", color: "#aee2ff",
    text: "Gain 14 Block." },
  dawnElixir: { name: "Dawn Elixir", icon: "ELIXIR", color: "#ffd166",
    text: "Heal 14 HP." },
  galeDraught: { name: "Gale Draught", icon: "DRAUGHT", color: "#7fe7d2",
    text: "Gain 2 Energy and draw 2 cards." },
};

// Event rooms: a short story with 2-3 choices, each with a real cost
// and a real reward. Effects are resolved in state.js (applyEventChoice).
export const EVENTS = [
  { id: "shrine", title: "The Drowned Shrine",
    body: "A shrine to the old dawn hangs over the void, its offering bowl still dry. Something glitters beneath the water-stained stone.",
    choices: [
      { label: "Offer 8 HP of your light", detail: "Gain a random relic", fx: { hp: -8, relic: true } },
      { label: "Pry the glittering stones loose", detail: "Gain 60 Gold, take 6 damage", fx: { gold: 60, hp: -6 } },
      { label: "Leave the shrine in peace", detail: "Heal 8 HP", fx: { heal: 8 } },
    ] },
  { id: "merchantGhost", title: "The Merchant's Ghost",
    body: "A translucent sky-merchant polishes wares nobody can touch. 'One card, keeper. I will make it shine brighter than dawn.'",
    choices: [
      { label: "Let him polish a card", detail: "Upgrade a random card in your deck", fx: { upgradeRandom: true } },
      { label: "Sell him your memories", detail: "Gain 80 Gold, lose 6 Max HP", fx: { gold: 80, maxHp: -6 } },
      { label: "Walk on", detail: "Nothing happens", fx: {} },
    ] },
  { id: "stormNest", title: "Storm Nest",
    body: "A nest of woven lightning crackles on a ledge. Inside: a warm egg of pure bottled gale, guarded by sleeping sparks.",
    choices: [
      { label: "Snatch the egg", detail: "Gain a potion, take 7 damage", fx: { potion: true, hp: -7 } },
      { label: "Feed the sparks a card", detail: "Remove a random card, gain 45 Gold", fx: { removeRandom: true, gold: 45 } },
      { label: "Back away slowly", detail: "Heal 5 HP", fx: { heal: 5 } },
    ] },
  { id: "fallenKeeper", title: "The Fallen Keeper",
    body: "Another keeper's lantern lies cold beside a satchel. Their last log entry reads: 'The light is worth it. Keep climbing.'",
    choices: [
      { label: "Take up their lantern", detail: "Gain a random rare card", fx: { rareCard: true } },
      { label: "Rest beside them a while", detail: "Heal 16 HP", fx: { heal: 16 } },
      { label: "Empty the satchel", detail: "Gain 55 Gold and a potion", fx: { gold: 55, potion: true } },
    ] },
  { id: "mirrorPool", title: "The Mirror Pool",
    body: "A pool of still sky reflects a stronger you - scarred, crowned, and smiling. It gestures at your deck.",
    choices: [
      { label: "Trade a weakness for strength", detail: "Remove a random card, upgrade a random card", fx: { removeRandom: true, upgradeRandom: true } },
      { label: "Drink deep", detail: "Gain 8 Max HP, take 8 damage", fx: { maxHp: 8, hp: -8 } },
      { label: "Break the reflection", detail: "Gain 40 Gold", fx: { gold: 40 } },
    ] },
];
