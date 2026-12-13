// Emberlight Spire - keyboard controls.
// Mouse: click a card, then click its target (or drag onto an enemy).
// Keyboard: 1-9 play hand cards, Enter/Space ends the turn, M map,
// D deck, Esc closes overlays and cancels targeting, R new run.

export function bindKeyboard(handler) {
  window.addEventListener("keydown", (event) => {
    const tag = event.target && event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") {
      if (event.key === "Enter") handler({ type: "start" });
      return;
    }
    const key = event.key;
    if (key >= "1" && key <= "9") handler({ type: "card", index: Number(key) - 1 });
    else if (key === "Enter" || key === " ") {
      event.preventDefault();
      handler({ type: "confirm" });
    } else if (key === "Escape") handler({ type: "escape" });
    else if (key === "m" || key === "M") handler({ type: "map" });
    else if (key === "d" || key === "D") handler({ type: "deck" });
    else if (key === "r" || key === "R") handler({ type: "restart" });
  });
}

export const CONTROLS_TEXT =
  "Mouse: click card, click target. Keys: 1-9 card, Enter end turn, M map, D deck, Esc close, R new run.";
