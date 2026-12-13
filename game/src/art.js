// Emberlight Spire v2 - all artwork is drawn in code as inline SVG.
// DAWN edition: bright peach/gold/teal skies, shaded outlined sprites
// with accessories and expressions, floating islands with towers,
// waterfalls and light particles. No external images, no emoji sprites.
// Small builders keep every shape a one-line call: P = outlined path,
// F = filled path, S = stroked path, C/E/R = circle/ellipse/rect.
// The optional last argument carries extra SVG attributes verbatim.

const O = "#4a2410"; // warm dark outline used on every sprite
const P = (d, f, w, x) => `<path d="${d}" fill="${f}" stroke="${O}" stroke-width="${w || 3}"${x || ""}/>`;
const F = (d, f, x) => `<path d="${d}" fill="${f}"${x || ""}/>`;
const S = (d, c, w, x) => `<path d="${d}" stroke="${c}" stroke-width="${w || 3}" fill="none"${x || ""}/>`;
const C = (x, y, r, f, w, extra) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${w ? ` stroke="${O}" stroke-width="${w}"` : ""}${extra || ""}/>`;
const E = (x, y, rx, ry, f, extra) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${extra || ""}/>`;
const R = (x, y, w, h, rx, f, extra) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"${extra || ""}/>`;
const ROUND = ' stroke-linecap="round"';
const JOIN = ' stroke-linejoin="round"';

function eyes(x1, x2, y, r, color) {
  return C(x1, y, r, color) + C(x2, y, r, color) +
    C(x1 + r * 0.35, y - r * 0.35, r * 0.38, "#fff") + C(x2 + r * 0.35, y - r * 0.35, r * 0.38, "#fff");
}
function brows(x1, x2, y, color) {
  return S(`M${x1 - 7} ${y - 4} L${x1 + 6} ${y + 2}`, color, 3.4, ROUND) +
    S(`M${x2 + 7} ${y - 4} L${x2 - 6} ${y + 2}`, color, 3.4, ROUND);
}
function aura(color, r) {
  const rad = r || 46;
  return C(50, 52, rad, color, 0, ' opacity=".20"') + C(50, 52, rad - 9, color, 0, ' opacity=".16"');
}
function sparkles(color) {
  let out = "";
  for (const [x, y] of [[14, 22], [86, 18], [10, 62], [90, 66], [26, 8], [74, 90]]) {
    out += F(`M${x} ${y - 6} L${x + 1.8} ${y - 1.8} L${x + 6} ${y} L${x + 1.8} ${y + 1.8} ` +
      `L${x} ${y + 6} L${x - 1.8} ${y + 1.8} L${x - 6} ${y} L${x - 1.8} ${y - 1.8}Z`, color);
  }
  return out;
}
const cheeks = (x1, x2, y, r) =>
  C(x1, y, r, "#ff8fa3", 0, ' opacity=".85"') + C(x2, y, r, "#ff8fa3", 0, ' opacity=".85"');

// One rich, shaded, outlined silhouette per spirit kind, tinted by hue.
export function enemySprite(shape, hue, scale) {
  const s = scale || 1;
  let body = "";
  if (shape === "imp") {
    body = aura(hue) +
      P("M30 28 Q12 6 4 16 Q14 38 30 42Z", "#0e7d6b") +
      P("M70 28 Q88 6 96 16 Q86 38 70 42Z", "#0e7d6b") +
      P("M50 10 Q80 28 76 58 Q92 72 78 90 Q62 78 50 90 Q38 78 22 90 Q8 72 24 58 Q20 28 50 10Z", hue, 3.5) +
      F("M50 18 Q68 32 66 56 Q58 70 50 72 Q42 70 34 56 Q32 32 50 18Z", "#fff", ' opacity=".35"') +
      brows(40, 60, 42, O) + eyes(40, 60, 50, 5.5, O) +
      P("M38 66 Q50 76 62 66 L58 72 L52 67 L46 72Z", "#fff", 2.4) +
      cheeks(32, 68, 60, 5) + sparkles("#ffd166");
  } else if (shape === "moth") {
    body = aura(hue) +
      E(22, 40, 23, 32, hue, ` stroke="${O}" stroke-width="3.2" transform="rotate(-24 22 40)"`) +
      E(78, 40, 23, 32, hue, ` stroke="${O}" stroke-width="3.2" transform="rotate(24 78 40)"`) +
      C(22, 38, 9, "#ffd166", 2.4) + C(78, 38, 9, "#ffd166", 2.4) +
      C(22, 38, 3.6, O) + C(78, 38, 3.6, O) +
      E(50, 56, 14, 32, "#5b3a8a", ` stroke="${O}" stroke-width="3.2"`) +
      S("M38 48 Q50 54 62 48 M38 62 Q50 68 62 62 M40 76 Q50 81 60 76", "#ffd9ec") +
      S("M44 28 Q32 6 20 4 M56 28 Q68 6 80 4", O, 3.4, ROUND) +
      C(20, 4, 4.5, "#ffd166", 2) + C(80, 4, 4.5, "#ffd166", 2) +
      eyes(44, 56, 40, 4, "#ffe9a8") +
      S("M45 50 Q50 54 55 50", "#ffe9a8", 2.6, ROUND) + sparkles("#c9a7eb");
  } else if (shape === "hound") {
    body = aura(hue) +
      P("M18 44 Q2 34 4 14 Q22 22 30 38Z", "#c2410c") +
      P("M12 68 Q8 40 34 33 L45 16 L55 31 Q84 28 90 52 L98 60 L85 67 Q88 86 71 90 L67 75 L36 75 L30 90 Q14 88 12 68Z", hue, 3.5) +
      F("M20 62 Q34 52 52 54 L50 72 L30 72Z", "#fff", ' opacity=".32"') +
      P("M34 34 Q28 14 40 6 Q48 22 45 34Z", "#ff5d3a", 2.6) +
      P("M48 32 Q46 16 56 10 Q60 24 56 33Z", "#ffb347", 2.6) +
      brows(70, 84, 42, O) + eyes(71, 85, 50, 4.4, O) +
      P("M82 63 L96 63 L88 73Z", "#fff", 2.2) + C(94, 59, 3.6, O) +
      F("M56 44 L64 44 L60 56Z", "#7a2a08") + sparkles("#ff9e57");
  } else if (shape === "wraith") {
    body = aura(hue) +
      P("M50 6 Q82 18 80 54 L88 94 L68 79 L55 96 L43 79 L26 94 L22 54 Q20 18 50 6Z", hue, 3.5) +
      F("M50 12 Q72 22 71 50 L66 78 L55 66 L45 78 L33 62 Q30 24 50 12Z", "#fff", ' opacity=".34"') +
      E(50, 40, 18, 21, "#123a5e", ` stroke="${O}" stroke-width="3"`) +
      eyes(43, 57, 38, 4.6, "#aee2ff") +
      S("M41 55 Q50 48 59 55", "#aee2ff", 3.2, ROUND) +
      S("M27 32 Q10 46 15 66 M73 32 Q90 46 85 66", hue, 7, ROUND) +
      S("M27 32 Q10 46 15 66 M73 32 Q90 46 85 66", O, 2, ROUND + ' opacity=".5"') +
      C(50, 70, 7, "#ffd166", 2.4) + sparkles("#aee2ff");
  } else if (shape === "golem") {
    body = aura(hue) +
      S("M22 52 L4 76 M78 52 L96 76", hue, 14, ROUND) +
      S("M22 52 L4 76 M78 52 L96 76", O, 3, ROUND + ' opacity=".55"') +
      P("M50 4 L68 20 L63 33 L80 40 L86 86 L14 86 L20 40 L37 33 L32 20Z", hue, 3.6) +
      P("M50 10 L62 22 L58 32 L42 32 L38 22Z", "#fff3c4", 2.4) +
      R(28, 44, 44, 9, 4.5, "#8a6d2f", ` stroke="${O}" stroke-width="2.4"`) +
      brows(41, 59, 35, O) + eyes(41, 59, 41, 4.6, O) +
      C(50, 69, 11, "#8a6d2f", 2.6) + C(50, 69, 5.5, "#fff3c4") +
      S("M26 58 L36 66 M74 58 L64 66", O, 2.6, ' opacity=".5"') + sparkles("#ffd166");
  } else if (shape === "jelly") {
    body = aura(hue) +
      S("M30 56 Q24 78 31 92 M50 58 Q44 80 51 94 M70 56 Q64 78 71 92", hue, 7, ROUND) +
      P("M16 54 Q14 12 50 12 Q86 12 84 54 Q68 44 59 56 Q50 44 41 56 Q32 44 16 54Z", hue, 3.5) +
      F("M28 44 Q30 22 48 18 Q38 30 36 46Z", "#fff", ' opacity=".55"') +
      eyes(41, 59, 38, 5, O) +
      S("M42 48 Q50 54 58 48", O, 3, ROUND) + cheeks(31, 69, 46, 5) +
      S("M62 14 L50 32 L59 32 L47 50", "#fff7ae", 4.5, JOIN) + sparkles("#f6e27a");
  } else if (shape === "seraph") {
    body = aura(hue) +
      P("M38 42 Q4 16 3 46 Q18 68 38 60Z", hue, 3.2) +
      P("M62 42 Q96 16 97 46 Q82 68 62 60Z", hue, 3.2) +
      S("M36 50 Q18 40 12 50 M64 50 Q82 40 88 50", "#fff", 3.4, ' opacity=".7"') +
      P("M50 20 Q68 33 66 58 L59 92 L50 79 L41 92 L34 58 Q32 33 50 20Z", "#f4ffd8", 3.4) +
      F("M41 58 Q50 66 59 58 L56 80 L50 71 L44 80Z", hue, ' opacity=".55"') +
      E(50, 13, 13, 4.6, "none", ' stroke="#ffd166" stroke-width="3.6"') +
      C(50, 30, 12, "#ffd9b3", 3) + eyes(45.5, 54.5, 30, 2.9, O) +
      S("M46 37 Q50 40 54 37", O, 2.4, ROUND) +
      F("M38 22 Q50 12 62 22 L60 28 Q50 20 40 28Z", "#2f7d12") +
      S("M35 58 Q20 74 27 88 M65 58 Q80 74 73 88", hue, 5.5, ROUND) + sparkles("#9be15d");
  } else if (shape === "voidlamp") {
    body = aura(hue) +
      `<path d="M32 20 L68 20 L77 80 L23 80Z" fill="#4a2c7a" stroke="${hue}" stroke-width="4.5"/>` +
      F("M38 26 L62 26 L67 74 L33 74Z", "#2a1440") +
      S("M32 20 Q50 0 68 20", O, 4.5) +
      `<circle cx="50" cy="50" r="16" fill="#12082a" stroke="${hue}" stroke-width="3.4"/>` +
      eyes(44, 56, 48, 3.6, "#e6d5ff") +
      S("M42 60 L47 54 L51 61 L55 54 L59 60", "#e6d5ff", 2.8, JOIN) +
      S("M23 80 L13 96 M77 80 L87 96", hue, 6, ROUND) +
      C(32, 20, 4, "#ffd166") + C(68, 20, 4, "#ffd166") + sparkles("#b388ff");
  } else if (shape === "knight") {
    body = aura(hue) +
      P("M50 8 Q42 -4 30 0 Q38 12 46 17Z", "#ff5d8f", 2.4) +
      P("M30 32 Q30 8 50 8 Q70 8 70 32 L70 46 L30 46Z", hue, 3.5) +
      F("M36 16 Q44 10 52 12 L50 30 L38 30Z", "#fff", ' opacity=".6"') +
      R(37, 30, 26, 7, 3.5, "#123a5e") + eyes(44, 56, 33.5, 2.2, "#aee2ff") +
      P("M26 50 L74 50 L81 92 L19 92Z", hue, 3.5) +
      S("M50 50 L50 92 M26 64 L76 64", "#5b84a8", 4) +
      C(50, 72, 8, "#ffd166", 2.4) +
      P("M79 42 L94 14 L99 44 L85 64Z", "#eaf7ff") +
      S("M86 30 L92 44", "#7fd8cf", 3.4) + sparkles("#aee2ff");
  } else if (shape === "witch") {
    body = aura(hue) +
      P("M34 68 Q50 59 66 68 L76 96 L24 96Z", hue, 3.4) +
      S("M42 72 L50 92 L58 72", "#fff", 3, ' opacity=".6"') +
      C(50, 55, 15, "#ffd9b3", 3) +
      brows(44, 56, 49, O) + eyes(44, 56, 56, 3, O) +
      S("M44 64 Q50 60 57 64", O, 2.6, ROUND) + cheeks(38, 62, 61, 4) +
      P("M50 2 L80 40 L20 40Z", "#4a2c7a", 3.4) +
      F("M38 26 L62 26 L68 36 L32 36Z", "#ffd166") +
      E(50, 42, 36, 7.5, "#4a2c7a", ` stroke="${O}" stroke-width="3"`) +
      S("M66 72 L82 62", "#ffd9b3", 6, ROUND) +
      C(86, 60, 10, "#ffb347", 2.6) +
      C(86, 60, 16, "none", 0, ' stroke="#ffb347" stroke-width="2.6" opacity=".65"') + sparkles("#ff9e57");
  } else if (shape === "serpent") {
    body = aura(hue) +
      S("M18 88 Q8 62 30 56 Q58 48 52 32 Q48 18 66 12", hue, 17, ROUND) +
      S("M18 88 Q8 62 30 56 Q58 48 52 32 Q48 18 66 12", O, 2.6, ROUND + ' opacity=".45"') +
      S("M24 72 Q36 64 48 66 M34 54 Q46 47 54 42", "#fff", 4, ' opacity=".55"') +
      E(72, 16, 17, 13, hue, ` stroke="${O}" stroke-width="3.4"`) +
      S("M58 8 L50 -2 L64 2 M70 4 L66 -6 L78 2", "#ffd166", 4.4, JOIN) +
      brows(66, 80, 9, O) + eyes(66, 80, 16, 3.6, O) +
      S("M84 22 L96 26 M92 24 L97 19 M92 27 L98 29", "#ff5d8f", 3, ROUND) +
      P("M62 26 L66 32 L71 26", "#fff", 2) +
      C(30, 84, 6, "#ffd166", 2.2) + sparkles("#65b81e");
  } else if (shape === "owl") {
    body = aura(hue) +
      P("M26 44 Q6 34 8 58 Q18 74 30 66Z", hue, 3.2) +
      P("M74 44 Q94 34 92 58 Q82 74 70 66Z", hue, 3.2) +
      E(50, 56, 27, 36, hue, ` stroke="${O}" stroke-width="3.6"`) +
      E(50, 66, 17, 24, "#fff6d8") +
      S("M38 58 Q44 63 50 58 Q56 63 62 58 M38 70 Q44 75 50 70 Q56 75 62 70", "#d97b16") +
      P("M28 26 L22 8 L40 18 M72 26 L78 8 L60 18", hue, 3, JOIN) +
      C(39, 38, 11, "#fff", 2.8) + C(61, 38, 11, "#fff", 2.8) +
      eyes(39, 61, 38, 4.6, O) +
      P("M44 50 L56 50 L50 59Z", "#f2762e", 2.2) +
      S("M38 92 L34 98 M62 92 L66 98", "#f2762e", 4, ROUND) + sparkles("#38b6e8");
  } else if (shape === "crab") {
    body = aura(hue) +
      S("M24 70 L8 84 M28 78 L16 94 M76 70 L92 84 M72 78 L84 94", hue, 7, ROUND) +
      C(14, 34, 15, hue, 3.4) + C(86, 34, 15, hue, 3.4) +
      S("M14 24 L22 34 L12 40 M86 24 L78 34 L88 40", O) +
      S("M26 52 L14 44 M74 52 L86 44", hue, 9, ROUND) +
      E(50, 62, 31, 24, hue, ` stroke="${O}" stroke-width="3.6"`) +
      S("M28 54 Q50 42 72 54 M32 72 Q50 80 68 72", "#fff", 3.4, ' opacity=".6"') +
      S("M42 42 L40 30 M58 42 L60 30", O, 3.4, ROUND) +
      C(40, 27, 6.5, "#fff", 2.6) + C(60, 27, 6.5, "#fff", 2.6) +
      eyes(40, 60, 27, 3, O) +
      S("M40 66 Q50 73 60 66", O, 3.2, ROUND) + sparkles("#ff8fa3");
  } else if (shape === "abbot") {
    body = aura(hue, 48) +
      P("M50 8 Q74 18 72 42 L84 94 L16 94 L28 42 Q26 18 50 8Z", hue, 3.8) +
      S("M38 50 L50 88 L62 50", "#fff", 3.4, ' opacity=".65"') +
      C(50, 35, 16, "#fff3c4", 3.2) +
      brows(43, 57, 29, O) + eyes(43, 57, 36, 3.8, O) +
      S("M41 47 Q50 55 59 47", O, 3.2, ROUND) +
      P("M32 16 L50 0 L68 16 L61 27 L39 27Z", "#fff3c4") +
      C(50, 12, 4.5, "#ff5d8f", 2) +
      S("M72 52 L88 80", "#8a6d2f", 5, ROUND) +
      C(90, 86, 10, "#ffb347", 2.8) +
      C(90, 86, 17, "none", 0, ' stroke="#ffb347" stroke-width="2.6" opacity=".65"') + sparkles("#ffd166");
  } else if (shape === "marauder") {
    body = aura(hue, 48) +
      P("M32 50 L68 50 L75 94 L25 94Z", "#3d5a99", 3.6) +
      S("M32 62 L70 62 M50 50 L50 94", "#ffd166", 3.4) +
      C(50, 31, 17, "#ffd9b3", 3.2) +
      P("M31 28 Q50 4 69 28 L69 19 Q50 0 31 19Z", "#24304f", 2.8) +
      C(50, 14, 5, "#ffd166", 2) +
      brows(43, 57, 27, O) + eyes(43, 57, 34, 3.4, O) +
      S("M43 43 Q51 47 58 42", O, 2.8, ROUND) +
      `<path d="M71 44 L95 54 L90 92 L67 82Z" fill="#eaf7ff" stroke="${hue}" stroke-width="4"/>` +
      S("M76 60 L88 65 M74 74 L87 78", "#7fd8cf", 3.6) +
      S("M28 56 L12 70", "#ffd9b3", 7, ROUND) +
      P("M8 74 L20 58 L26 64 L16 80Z", "#eaf7ff", 2.6) + sparkles("#aee2ff");
  } else if (shape === "dragon") {
    body = aura(hue, 49) +
      P("M36 44 Q6 20 2 52 Q16 72 36 62Z", hue, 3.4) +
      P("M64 44 Q94 20 98 52 Q84 72 64 62Z", hue, 3.4) +
      S("M34 52 Q18 44 10 54 M66 52 Q82 44 90 54", "#fff", 3.2, ' opacity=".65"') +
      P("M50 26 Q70 38 68 64 L60 94 L50 82 L40 94 L32 64 Q30 38 50 26Z", "#eafff4", 3.6) +
      S("M42 58 Q50 65 58 58 M43 72 Q50 78 57 72", hue, 3.4) +
      P("M38 20 L30 4 L46 12 M62 20 L70 4 L54 12", "#ffd166", 2.8, JOIN) +
      C(50, 32, 15, hue, 3.4) +
      brows(43, 57, 26, O) + eyes(43, 57, 33, 3.6, O) +
      S("M41 43 L46 38 L50 45 L54 38 L59 43", "#fff", 3.2, JOIN) +
      C(50, 66, 7, "#ffd166", 2.4) + sparkles("#2ec4a6");
  } else if (shape === "sovereign") {
    body = aura("#ff5d8f", 50) +
      P("M50 0 L64 20 L86 8 L79 34 Q100 48 90 76 L99 99 L67 86 L50 100 L33 86 L1 99 L10 76 Q0 48 21 34 L14 8 L36 20Z", "#5b2a6e", 3.8) +
      P("M50 13 L61 31 L78 21 L72 42 Q87 55 78 76 L50 65 L22 76 Q13 55 28 42 L22 21 L39 31Z", hue) +
      F("M34 30 Q50 20 66 30 L60 44 Q50 37 40 44Z", "#fff", ' opacity=".4"') +
      `<circle cx="50" cy="47" r="17" fill="#2a0a2e" stroke="#ffd166" stroke-width="3.2"/>` +
      brows(42, 58, 39, "#ffd166") + eyes(42, 58, 47, 4.4, "#ffd166") +
      S("M39 60 L45 53 L50 62 L55 53 L61 60", "#ffd166", 3.4, JOIN) +
      P("M50 0 L55 14 L45 14Z", "#ffd166", 2) +
      C(50, 81, 8, "#ffd166", 2.6) +
      S("M18 66 L6 84 M82 66 L94 84", hue, 7, ROUND) + sparkles("#ffd166");
  } else {
    body = aura(hue) + C(50, 50, 36, hue, 3.5) + eyes(40, 60, 46, 5.5, O) + sparkles("#ffd166");
  }
  return `<svg viewBox="0 0 100 100" width="${Math.round(138 * s)}" height="${Math.round(138 * s)}" ` +
    `aria-hidden="true">${E(50, 95, 32, 5, "#7a3410", ' opacity=".32"')}${body}</svg>`;
}

// The player: a cloaked keeper with a big glowing lantern. Each class
// gets its own hat, weapon and trim so the three read apart at a glance.
export function keeperSprite(color, classId, big) {
  const w = big ? 190 : 150;
  let hat = "", weapon = "";
  if (classId === "cartographer") {
    hat = P("M32 30 Q50 12 68 30 L74 36 L26 36Z", "#0e7d6b") +
      P("M62 20 Q78 8 88 16 Q76 26 64 27Z", "#ffd166", 2.4) + C(50, 24, 5, "#ffd166", 2);
    weapon = S("M24 62 Q10 76 14 92", "#8a6d2f", 5, ROUND) +
      P("M6 84 Q16 78 24 86 Q16 96 6 92Z", "#fff6d8", 2.4);
  } else if (classId === "alchemist") {
    hat = P("M34 32 Q38 12 52 10 Q48 22 58 26 Q66 30 66 34Z", "#c2410c") +
      E(50, 34, 21, 5, "#7a2a08") + C(63, 24, 5, "#65b81e", 2);
    weapon = S("M22 66 L14 84", "#ffd9b3", 6.5, ROUND) +
      P("M10 80 L20 80 L23 96 Q23 101 17 101 L12 101 Q7 101 8 96Z", "#65b81e", 2.4) +
      C(15, 92, 2.6, "#eaffd0");
  } else {
    hat = P("M33 33 Q36 15 50 13 Q64 15 67 33 Q58 23 50 24 Q42 23 33 33Z", "#5a3410", 2.8) +
      C(50, 17, 5.5, "#ffd166", 2);
    weapon = S("M24 60 L12 84", "#8a6d2f", 5, ROUND) + S("M12 84 L6 96", "#ffd166", 4, ROUND);
  }
  return `<svg viewBox="0 0 100 110" width="${w}" height="${Math.round(w * 1.1)}" aria-hidden="true">` +
    C(50, 56, 47, color, 0, ' opacity=".22"') +
    E(50, 105, 31, 5, "#7a3410", ' opacity=".32"') +
    P("M50 16 Q74 27 72 54 L81 102 L19 102 L28 54 Q26 27 50 16Z", color, 3.6) +
    F("M50 16 Q74 27 72 54 L76 86 Q61 75 50 86 Q39 75 24 86 L28 54 Q26 27 50 16Z", "#fff", ' opacity=".30"') +
    S("M36 64 L64 64", "#7a4a08", 6, ROUND) +
    R(45, 59, 10, 10, 2.5, "#ffd166", ` stroke="${O}" stroke-width="2.2"`) +
    C(50, 38, 16, "#ffd9b3", 3.2) + hat + eyes(43.5, 56.5, 39, 3.1, O) +
    S("M44 49 Q50 54 56 49", O, 2.8, ROUND) + cheeks(37, 63, 46, 4.4) + weapon +
    S("M68 58 Q83 62 85 75", "#ffd9b3", 7.5, ROUND) +
    C(87, 85, 19, "#ffb347", 0, ' opacity=".42"') +
    R(78, 73, 18, 23, 4.5, "#5a3410", ' stroke="#ffd166" stroke-width="3"') +
    S("M82 73 Q87 66 92 73", "#5a3410") +
    C(87, 84.5, 6.4, "#ffe9a8") +
    F("M87 78 Q91 84 87 90 Q83 84 87 78Z", "#f2762e") +
    sparkles("#ffd166") + "</svg>";
}

// Card illustration per art key, bold shapes on the bright card window.
export function cardArt(art, color) {
  const c = color || "#f2762e";
  const shapes = {
    lantern: R(33, 24, 34, 48, 9, "#5a3410", ` stroke="${O}" stroke-width="2.6"`) +
      C(50, 48, 12, "#ffe9a8") + F("M50 38 Q57 48 50 58 Q43 48 50 38Z", "#f2762e") +
      S("M41 24 Q50 9 59 24", c, 5.5) +
      C(50, 48, 21, "none", 0, ` stroke="${c}" stroke-width="3" opacity=".55"`),
    shield: P("M50 9 L82 22 L77 57 Q67 82 50 91 Q33 82 23 57 L18 22Z", c, 2.6) +
      S("M50 20 L50 79", "#fff", 5, ' opacity=".55"') + C(50, 46, 9, "#fff3c4", 2.6),
    wind: S("M12 34 Q52 16 80 32 Q92 39 82 51 M8 56 Q48 40 86 56 M20 76 Q52 62 76 74", c, 7, ROUND) +
      F("M74 24 L88 34 L72 40Z", c),
    ember: P("M50 7 Q73 36 64 60 Q57 79 50 85 Q43 79 36 60 Q27 36 50 7Z", c, 2.6) +
      F("M50 38 Q62 54 55 70 Q50 77 45 70 Q38 54 50 38Z", "#fff3c4"),
    mist: S("M14 38 Q36 22 52 38 Q71 22 88 40 M10 62 Q34 46 52 62 Q73 46 90 64", c, 8, ROUND) +
      C(50, 50, 7, "#fff", 0, ' opacity=".8"'),
    spark: P("M57 4 L26 55 L45 55 L38 96 L76 41 L55 41Z", c, 2.6, JOIN),
    bell: P("M50 13 Q74 24 72 54 L81 74 L19 74 L28 54 Q26 24 50 13Z", c, 2.6) +
      C(50, 84, 9, c, 2.6) + S("M36 34 Q40 24 48 20", "#fff", 4.5, ' opacity=".7"'),
    soot: C(37, 45, 21, c, 2.6, ' opacity=".85"') + C(63, 37, 16, c, 0, ' opacity=".65"') +
      C(57, 64, 18, c, 0, ' opacity=".75"'),
    crack: S("M50 5 L41 33 L59 44 L43 67 L57 95", c, 7, JOIN) +
      S("M47 36 L28 28 M52 56 L74 50", c, 4, ROUND),
    hands: S("M27 80 Q20 42 40 31 Q50 50 50 80 M73 80 Q80 42 60 31 Q50 50 50 80", c, 8, ROUND) +
      C(50, 27, 10, "#ffe9a8", 2.6),
    comet: C(67, 33, 14, c, 2.6) + C(62, 28, 4.5, "#fff", 0, ' opacity=".75"') +
      S("M55 43 L13 80 M63 50 L28 88", c, 7, ROUND + ' opacity=".75"'),
    fan: P("M50 90 L13 28 Q50 4 87 28Z", c, 2.6) +
      S("M50 90 L32 22 M50 90 L50 15 M50 90 L68 22", "#7a3410", 4, ' opacity=".45"'),
    oil: P("M41 12 L59 12 L59 30 Q76 45 72 67 Q68 90 50 90 Q32 90 28 67 Q24 45 41 30Z", c, 2.6) +
      C(50, 65, 10, "#fff3c4"),
    core: C(50, 50, 27, c, 2.6) + C(50, 50, 14, "#fff3c4") +
      S("M50 5 L50 19 M50 81 L50 95 M5 50 L19 50 M81 50 L95 50", c, 7, ROUND),
    glass: P("M50 5 L84 29 L71 87 L29 87 L16 29Z", c, 2.6, ' opacity=".6"') +
      S("M50 5 L50 87 M16 29 L84 29", "#fff", 3.5, ' opacity=".75"'),
    breath: C(50, 50, 16, "none", 0, ` stroke="${c}" stroke-width="7"`) +
      C(50, 50, 30, "none", 0, ` stroke="${c}" stroke-width="5" opacity=".6"`) +
      C(50, 50, 43, "none", 0, ` stroke="${c}" stroke-width="3.5" opacity=".35"`),
    dawn: P("M15 79 Q50 26 85 79Z", c, 2.6) + S("M7 88 L93 88", c, 7, ROUND) +
      S("M50 13 L50 31 M21 26 L32 40 M79 26 L68 40", c, 6, ROUND),
    thorn: S("M50 95 Q43 50 50 9", c, 7) + S("M48 67 L24 51 M50 46 L76 31 M49 27 L30 14", c, 6, ROUND),
    mend: P("M50 87 Q15 59 22 32 Q29 12 50 25 Q71 12 78 32 Q85 59 50 87Z", c, 2.6) +
      S("M50 37 L50 63 M37 50 L63 50", "#fff", 7, ROUND),
    hook: S("M63 9 L63 56 Q63 86 37 86 Q14 86 17 61", c, 9, ROUND) + C(63, 9, 8, c, 2.6),
    bellows: P("M22 29 L78 16 L78 84 L22 71Z", c, 2.6) +
      S("M22 29 L22 71 M40 25 L40 75 M59 20 L59 80", "#7a3410", 4.5, ' opacity=".45"'),
    ash: P("M17 22 Q50 6 83 22 L74 46 Q50 35 26 46Z", c, 2.6, ' opacity=".85"') +
      C(35, 63, 6, c) + C(54, 76, 7, c) + C(69, 58, 5, c),
    flare: P("M50 2 L59 35 L93 26 L65 48 L90 72 L58 63 L54 98 L43 64 L9 78 L35 50 L7 30 L41 37Z", c, 2.6, JOIN),
    eye: P("M6 50 Q50 9 94 50 Q50 91 6 50Z", "#fff", 2.6) + C(50, 50, 15, c, 2.6) + C(55, 44, 4.5, "#fff"),
    heart: P("M50 90 Q8 59 16 29 Q25 6 50 24 Q75 6 84 29 Q92 59 50 90Z", c, 2.6) + C(50, 50, 11, "#fff3c4"),
    nova: C(50, 50, 16, "#fff3c4", 2.6) +
      S("M50 2 L57 33 M50 98 L43 67 M2 50 L33 43 M98 50 L67 57 M16 16 L39 39 M84 84 L61 61 M84 16 L61 39 M16 84 L39 61", c, 7, ROUND),
    meteor: C(65, 63, 21, c, 2.6) + C(58, 56, 5, "#fff", 0, ' opacity=".6"') +
      S("M52 48 L12 12 M63 40 L32 6 M43 59 L8 35", c, 7, ROUND + ' opacity=".75"'),
    phoenix: P("M50 91 Q32 58 43 34 Q28 43 15 31 Q29 10 50 21 Q71 10 85 31 Q72 43 57 34 Q68 58 50 91Z", c, 2.6) +
      C(50, 28, 8, "#fff3c4"),
    storm: P("M24 67 Q8 67 11 49 Q13 31 33 31 Q40 12 59 14 Q80 16 82 36 Q97 41 92 58 Q88 74 70 72 L32 72Z", c, 2.6) +
      S("M53 63 L40 87 L53 87 L44 99", "#fff7ae", 6, JOIN),
    aegis: P("M50 4 L86 17 L81 55 Q71 84 50 96 Q29 84 19 55 L14 17Z", c, 2.6) + C(50, 46, 14, "#fff3c4", 2.6),
    wick: S("M50 94 L50 45", "#e8dcc0", 10, ROUND) +
      P("M50 6 Q66 25 57 41 Q50 50 43 41 Q34 25 50 6Z", c, 2.6),
    grand: C(50, 41, 18, c, 2.6) +
      S("M50 4 L50 17 M16 14 L27 27 M84 14 L73 27 M6 41 L21 41 M94 41 L79 41", c, 7, ROUND) +
      S("M20 90 Q50 70 80 90", c, 7, ROUND),
    oath: S("M50 90 L50 31 M28 53 L72 53", c, 9, ROUND) + C(50, 19, 11, c, 2.6),
    beacon: P("M37 94 L43 33 L57 33 L63 94Z", c, 2.6) + C(50, 22, 13, "#fff3c4", 2.6) +
      S("M19 14 L35 21 M81 14 L65 21", c, 6, ROUND),
    chart: P("M12 21 L38 12 L62 21 L88 12 L88 79 L62 88 L38 79 L12 88Z", "#fff6d8", 2.6) +
      S("M23 65 Q42 39 56 52 Q69 63 79 32", c, 5, ' stroke-dasharray="8 6"'),
    razor: S("M10 29 Q50 12 90 29 M10 52 Q50 35 90 52 M10 75 Q50 58 90 75", c, 6, ROUND) +
      S("M71 20 L86 35 M71 43 L86 58", "#fff", 5, ROUND),
    volatile: P("M41 10 L59 10 L59 31 L78 79 Q80 92 65 92 L35 92 Q20 92 22 79 L41 31Z", c, 2.6) +
      C(43, 67, 7, "#fff3c4") + C(59, 79, 5, "#fff3c4"),
    transmute: C(50, 50, 32, "none", 0, ` stroke="${c}" stroke-width="7"`) +
      F("M50 24 L70 64 L30 64Z", c, ' opacity=".9"'),
    poison: P("M50 6 Q78 46 78 66 Q78 92 50 92 Q22 92 22 66 Q22 46 50 6Z", c, 2.6) +
      C(40, 64, 6, "#eaffd0") + C(58, 76, 4.5, "#eaffd0") +
      S("M36 40 Q42 30 48 24", "#fff", 4.5, ' opacity=".75"'),
    frost: S("M50 5 L50 95 M14 27 L86 73 M86 27 L14 73", c, 7, ROUND) +
      S("M50 5 L38 20 M50 5 L62 20 M50 95 L38 80 M50 95 L62 80", c, 5.5, ROUND) + C(50, 50, 9, "#fff", 2.6),
    combo: C(34, 62, 19, c, 2.6) + C(63, 40, 15, "#ffd166", 2.6) + C(76, 72, 11, "#2ec4a6", 2.6) +
      S("M44 50 L54 44 M66 54 L72 62", O, 4, ROUND),
    retain: R(24, 18, 52, 66, 10, "#fff6d8", ` stroke="${O}" stroke-width="2.6"`) +
      S("M50 30 L50 66 M36 54 L50 68 L64 54", c, 7, ROUND + JOIN),
    venom: S("M28 88 Q20 54 42 44 Q66 33 60 16", c, 13, ROUND) +
      E(66, 15, 15, 11, c, ` stroke="${O}" stroke-width="2.6"`) + eyes(61, 73, 14, 3, O),
    glacier: P("M14 86 L34 34 L50 58 L64 24 L88 86Z", c, 2.6, JOIN) +
      S("M34 34 L42 52 L50 58 M64 24 L58 48", "#fff", 4, ' opacity=".8"'),
    aurora: S("M8 70 Q32 22 52 44 Q72 66 92 26", c, 10, ROUND + ' opacity=".85"') +
      S("M8 86 Q34 44 54 62 Q74 80 92 46", "#2ec4a6", 8, ROUND + ' opacity=".8"'),
    prism: P("M50 8 L84 82 L16 82Z", c, 2.6, JOIN + ' opacity=".75"') +
      S("M50 8 L50 82 M50 8 L16 82", "#fff", 3.5, ' opacity=".8"'),
    tide: P("M6 62 Q26 38 46 58 Q62 74 78 52 Q88 38 96 48 L96 88 L6 88Z", c, 2.6) +
      S("M14 66 Q30 52 46 64", "#fff", 4.5, ' opacity=".8"'),
    sun: C(50, 50, 22, c, 2.6) +
      S("M50 6 L50 20 M50 80 L50 94 M6 50 L20 50 M80 50 L94 50 M19 19 L29 29 M71 71 L81 81 M81 19 L71 29 M29 71 L19 81", c, 7, ROUND),
  };
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${shapes[art] || shapes.ember}</svg>`;
}

// Tiny labeled glyphs for relics, potions, intents and map rooms.
export function glyphIcon(kind, color) {
  const c = color || "#d97b16";
  const paths = {
    KEY: C(34, 50, 18, "none", 0, ` stroke="${c}" stroke-width="9"`) +
      S("M50 50 L88 50 M75 50 L75 69 M88 50 L88 63", c, 9, ROUND),
    COMPASS: C(50, 50, 37, "#fff6d8", 0, ` stroke="${c}" stroke-width="7"`) + F("M50 22 L61 50 L50 78 L39 50Z", c),
    VIAL: F("M40 12 L60 12 L60 33 L73 77 Q75 90 60 90 L40 90 Q25 90 27 77 L40 33Z", c),
    GLASS: S("M27 12 L73 12 L57 46 L73 88 L27 88 L43 46Z", c, 8, JOIN),
    WICK: S("M50 92 L50 44", "#c9b48a", 11, ROUND) + F("M50 6 Q66 25 57 41 Q50 50 43 41 Q34 25 50 6Z", c),
    ABACUS: R(16, 18, 68, 64, 9, "#fff6d8", ` stroke="${c}" stroke-width="7"`) +
      C(36, 40, 8, c) + C(57, 40, 8, c) + C(46, 63, 8, c) + C(67, 63, 8, c),
    FEATHER: F("M78 10 Q32 18 24 64 Q22 83 14 92 Q40 86 59 62 Q80 37 78 10Z", c),
    BELL: F("M50 14 Q74 24 72 54 L81 74 L19 74 L28 54 Q26 24 50 14Z", c) + C(50, 84, 9, c),
    CROWN: F("M12 76 L19 30 L40 54 L50 21 L60 54 L81 30 L88 76Z", c),
    DIAL: F("M16 80 Q50 28 84 80Z", c) + S("M50 80 L67 49", "#7a3410", 7, ROUND),
    COIN: C(50, 50, 36, c) + C(50, 50, 24, "none", 0, ' stroke="#7a4a08" stroke-width="6" opacity=".55"'),
    HEART: F("M50 90 Q8 59 16 29 Q25 6 50 24 Q75 6 84 29 Q92 59 50 90Z", c),
    DRUM: E(50, 29, 36, 14, c) + F("M14 29 L14 71 Q50 88 86 71 L86 29 Q50 45 14 29Z", c, ' opacity=".72"'),
    CLOAK: F("M50 8 Q80 21 76 52 L84 92 L16 92 L24 52 Q20 21 50 8Z", c),
    FLASK: F("M41 10 L59 10 L59 31 L78 79 Q80 92 65 92 L35 92 Q20 92 22 79 L41 31Z", c),
    TONIC: R(33, 25, 34, 60, 11, c) + R(41, 10, 18, 17, 0, c),
    ELIXIR: C(50, 63, 27, c) + S("M43 41 L43 14 L57 14 L57 41", c, 9),
    DRAUGHT: F("M20 18 L80 18 L63 86 L37 86Z", c),
    SWORD: F("M73 8 L86 21 L43 64 L30 51Z", c) + S("M27 57 L44 74 M20 86 L33 73", c, 9, ROUND),
    SHIELD: F("M50 8 L84 21 L79 57 Q68 84 50 92 Q32 84 21 57 L16 21Z", c),
    UP: F("M50 10 L84 52 L61 52 L61 90 L39 90 L39 52 L16 52Z", c),
    HEX: S("M50 6 L88 50 L50 94 L12 50Z", c, 9) + C(50, 50, 11, c),
    CALL: C(50, 50, 15, c) + S("M50 8 L50 25 M50 75 L50 92 M8 50 L25 50 M75 50 L92 50", c, 9, ROUND),
    DRAIN: F("M50 6 Q80 44 80 65 Q80 92 50 92 Q20 92 20 65 Q20 44 50 6Z", c),
    CHARGE: F("M57 4 L24 55 L45 55 L37 96 L78 39 L55 39Z", c),
    MEND: F("M37 16 L63 16 L63 37 L84 37 L84 63 L63 63 L63 84 L37 84 L37 63 L16 63 L16 37 L37 37Z", c),
    SNOW: S("M50 8 L50 92 M15 29 L85 71 M85 29 L15 71", c, 9, ROUND),
    LEAF: F("M82 14 Q34 18 22 58 Q18 80 16 88 Q44 84 63 60 Q84 36 82 14Z", c) +
      S("M24 80 Q44 52 70 28", "#fff", 5, ' opacity=".7"'),
    STAR: F("M50 6 L61 37 L94 38 L68 58 L77 91 L50 71 L23 91 L32 58 L6 38 L39 37Z", c),
    MOON: F("M66 8 Q30 22 30 52 Q30 84 68 94 Q38 78 40 50 Q42 22 66 8Z", c),
    ANCHOR: C(50, 18, 9, "none", 0, ` stroke="${c}" stroke-width="8"`) +
      S("M50 27 L50 84 M24 52 Q26 84 50 86 Q74 84 76 52 M24 52 L15 62 M76 52 L85 62", c, 8, ROUND),
    GEM: F("M28 18 L72 18 L90 42 L50 90 L10 42Z", c) +
      S("M10 42 L90 42 M50 90 L34 42 M50 90 L66 42", "#fff", 4, ' opacity=".65"'),
    BOOT: F("M34 10 L58 10 L58 54 L84 68 Q90 72 88 84 L86 90 L30 90Z", c),
    SUN: C(50, 50, 21, c) +
      S("M50 6 L50 20 M50 80 L50 94 M6 50 L20 50 M80 50 L94 50 M19 19 L29 29 M71 71 L81 81 M81 19 L71 29 M29 71 L19 81", c, 8, ROUND),
  };
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${paths[kind] || paths.COIN}</svg>`;
}

// Layered DAWN backdrop: mint-to-peach sky, big low sun, clouds,
// detailed floating islands with towers, trees and waterfalls,
// distant spire, light particles and warm foreground hills.
export function skyBackdrop() {
  return '<svg class="sky-svg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    '<defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="#a8e6e0"/><stop offset=".34" stop-color="#ffe9b8"/>' +
    '<stop offset=".66" stop-color="#ffc98f"/><stop offset="1" stop-color="#ffab7a"/></linearGradient>' +
    '<radialGradient id="sunG" cx=".5" cy=".5" r=".5">' +
    '<stop offset="0" stop-color="#fff8dc"/><stop offset=".45" stop-color="#ffd166" stop-opacity=".9"/>' +
    '<stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs>' +
    '<rect width="1280" height="720" fill="url(#skyG)"/>' +
    C(640, 430, 340, "url(#sunG)") + C(640, 430, 104, "#fff3c4") + C(640, 430, 88, "#ffe9a8") +
    cloud(150, 92, 1.15) + cloud(430, 58, 0.85) + cloud(880, 74, 1) + cloud(1140, 130, 1.25) +
    cloud(250, 210, 0.7) + cloud(1030, 252, 0.75) +
    F("M596 470 L640 150 L684 470Z", "#d98a6b", ' opacity=".55"') +
    F("M622 470 L640 230 L658 470Z", "#b86a4e", ' opacity=".5"') +
    C(640, 142, 13, "#fff3c4") + C(640, 142, 26, "#ffd166", 0, ' opacity=".45"') +
    island(138, 352, 1.25, "#2e9d86") + island(1146, 372, 1.1, "#f2762e") +
    island(352, 252, 0.62, "#e8862e") + island(932, 238, 0.58, "#2e9d86") +
    island(640, 560, 0.8, "#c96a3a") +
    F("M0 596 Q240 536 500 578 Q760 620 1020 566 Q1160 538 1280 570 L1280 720 L0 720Z", "#e8935c") +
    F("M0 646 Q300 596 620 636 Q940 676 1280 624 L1280 720 L0 720Z", "#d97b4a") +
    lightParticles() + "</svg>";
}

function cloud(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".92">` +
    E(0, 0, 72, 24, "#fff") + E(-42, 8, 46, 18, "#fff") +
    E(44, 8, 50, 19, "#fff") + E(2, -16, 44, 20, "#fff") + "</g>";
}

function island(x, y, s, trim) {
  return `<g transform="translate(${x} ${y}) scale(${s})">` +
    F("M-96 0 Q0 -30 96 0 L34 66 L0 104 L-34 66Z", "#a85f3a") +
    F("M-96 0 Q0 -30 96 0 L60 30 L0 46 L-60 30Z", "#c97a4a") +
    F("M-96 0 Q0 -30 96 0 Q0 16 -96 0Z", "#7ec850") +
    F("M-70 -6 Q0 -24 70 -6 Q0 6 -70 -6Z", "#9be15d") +
    R(-9, -58, 18, 40, 3, "#fff3d8", ' stroke="#a85f3a" stroke-width="2.5"') +
    F("M-17 -58 L0 -86 L17 -58Z", trim) +
    C(0, -44, 6.5, "#ffd166", 0, ' stroke="#a85f3a" stroke-width="2"') +
    F("M-58 -12 L-50 -36 L-42 -12Z", "#2e7d4f") + F("M44 -12 L52 -40 L60 -12Z", "#2e7d4f") +
    S("M30 18 Q36 52 30 84", "#aee2ff", 7, ROUND + ' opacity=".85"') +
    C(-30, -14, 4, "#ff8fa3") + C(24, -16, 4, "#ffd166") + "</g>";
}

function lightParticles() {
  let out = "";
  for (const [x, y] of [[90, 150], [220, 320], [380, 130], [520, 210], [760, 160], [900, 330],
    [1080, 190], [1200, 420], [140, 500], [470, 470], [820, 500], [1140, 540],
    [300, 560], [980, 110], [640, 90], [60, 300]]) {
    out += C(x, y, 5, "#fff3c4", 0, ' opacity=".9"') + C(x, y, 11, "#ffd166", 0, ' opacity=".35"');
  }
  return out;
}
