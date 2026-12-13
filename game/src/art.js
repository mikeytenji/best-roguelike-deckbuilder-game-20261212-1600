// Emberlight Spire v2 - all artwork is drawn in code as inline SVG.
// DAWN edition: bright peach/gold/teal skies, shaded outlined sprites
// with accessories and expressions, floating islands with towers,
// waterfalls and light particles. No external images, no emoji sprites.

const OUT = "#4a2410"; // warm dark outline used on every sprite

function eyes(x1, x2, y, r, color) {
  return '<circle cx="' + x1 + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>' +
    '<circle cx="' + x2 + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>' +
    '<circle cx="' + (x1 + r * 0.35) + '" cy="' + (y - r * 0.35) + '" r="' + (r * 0.38) + '" fill="#ffffff"/>' +
    '<circle cx="' + (x2 + r * 0.35) + '" cy="' + (y - r * 0.35) + '" r="' + (r * 0.38) + '" fill="#ffffff"/>';
}
function brows(x1, x2, y, color) {
  return '<path d="M' + (x1 - 7) + " " + (y - 4) + " L" + (x1 + 6) + " " + (y + 2) + '" stroke="' + color +
    '" stroke-width="3.4" stroke-linecap="round"/><path d="M' + (x2 + 7) + " " + (y - 4) + " L" + (x2 - 6) +
    " " + (y + 2) + '" stroke="' + color + '" stroke-width="3.4" stroke-linecap="round"/>';
}
function aura(color, r) {
  return '<circle cx="50" cy="52" r="' + (r || 46) + '" fill="' + color + '" opacity="0.20"/>' +
    '<circle cx="50" cy="52" r="' + ((r || 46) - 9) + '" fill="' + color + '" opacity="0.16"/>';
}
function sparkles(color) {
  const pts = [[14, 22], [86, 18], [10, 62], [90, 66], [26, 8], [74, 90]];
  let out = "";
  for (const p of pts) {
    out += '<path d="M' + p[0] + " " + (p[1] - 6) + " L" + (p[0] + 1.8) + " " + (p[1] - 1.8) + " L" + (p[0] + 6) +
      " " + p[1] + " L" + (p[0] + 1.8) + " " + (p[1] + 1.8) + " L" + p[0] + " " + (p[1] + 6) + " L" +
      (p[0] - 1.8) + " " + (p[1] + 1.8) + " L" + (p[0] - 6) + " " + p[1] + " L" + (p[0] - 1.8) + " " +
      (p[1] - 1.8) + 'Z" fill="' + color + '"/>';
  }
  return out;
}

// One rich, shaded, outlined silhouette per spirit kind, tinted by hue.
export function enemySprite(shape, hue, scale) {
  const s = scale || 1;
  const dark = OUT;
  let body = "";
  if (shape === "imp") {
    body = aura(hue) +
      '<path d="M30 28 Q12 6 4 16 Q14 38 30 42Z" fill="#0e7d6b" stroke="' + dark + '" stroke-width="3"/>' +
      '<path d="M70 28 Q88 6 96 16 Q86 38 70 42Z" fill="#0e7d6b" stroke="' + dark + '" stroke-width="3"/>' +
      '<path d="M50 10 Q80 28 76 58 Q92 72 78 90 Q62 78 50 90 Q38 78 22 90 Q8 72 24 58 Q20 28 50 10Z" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.5"/>' +
      '<path d="M50 18 Q68 32 66 56 Q58 70 50 72 Q42 70 34 56 Q32 32 50 18Z" fill="#ffffff" opacity="0.35"/>' +
      brows(40, 60, 42, dark) + eyes(40, 60, 50, 5.5, dark) +
      '<path d="M38 66 Q50 76 62 66 L58 72 L52 67 L46 72Z" fill="#ffffff" stroke="' + dark + '" stroke-width="2.4"/>' +
      '<circle cx="32" cy="60" r="5" fill="#ff8fa3" opacity="0.8"/><circle cx="68" cy="60" r="5" fill="#ff8fa3" opacity="0.8"/>' +
      sparkles("#ffd166");
  } else if (shape === "moth") {
    body = aura(hue) +
      '<ellipse cx="22" cy="40" rx="23" ry="32" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.2" transform="rotate(-24 22 40)"/>' +
      '<ellipse cx="78" cy="40" rx="23" ry="32" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.2" transform="rotate(24 78 40)"/>' +
      '<circle cx="22" cy="38" r="9" fill="#ffd166" stroke="' + dark + '" stroke-width="2.4"/><circle cx="78" cy="38" r="9" fill="#ffd166" stroke="' + dark + '" stroke-width="2.4"/>' +
      '<circle cx="22" cy="38" r="3.6" fill="' + dark + '"/><circle cx="78" cy="38" r="3.6" fill="' + dark + '"/>' +
      '<ellipse cx="50" cy="56" rx="14" ry="32" fill="#5b3a8a" stroke="' + dark + '" stroke-width="3.2"/>' +
      '<path d="M38 48 Q50 54 62 48 M38 62 Q50 68 62 62 M40 76 Q50 81 60 76" stroke="#ffd9ec" stroke-width="3" fill="none"/>' +
      '<path d="M44 28 Q32 6 20 4 M56 28 Q68 6 80 4" stroke="' + dark + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="20" cy="4" r="4.5" fill="#ffd166" stroke="' + dark + '" stroke-width="2"/><circle cx="80" cy="4" r="4.5" fill="#ffd166" stroke="' + dark + '" stroke-width="2"/>' +
      eyes(44, 56, 40, 4, "#ffe9a8") +
      '<path d="M45 50 Q50 54 55 50" stroke="#ffe9a8" stroke-width="2.6" fill="none" stroke-linecap="round"/>' + sparkles("#c9a7eb");
  } else if (shape === "hound") {
    body = aura(hue) +
      '<path d="M18 44 Q2 34 4 14 Q22 22 30 38Z" fill="#c2410c" stroke="' + dark + '" stroke-width="3"/>' +
      '<path d="M12 68 Q8 40 34 33 L45 16 L55 31 Q84 28 90 52 L98 60 L85 67 Q88 86 71 90 L67 75 L36 75 L30 90 Q14 88 12 68Z" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.5"/>' +
      '<path d="M20 62 Q34 52 52 54 L50 72 L30 72Z" fill="#ffffff" opacity="0.32"/>' +
      '<path d="M34 34 Q28 14 40 6 Q48 22 45 34Z" fill="#ff5d3a" stroke="' + dark + '" stroke-width="2.6"/>' +
      '<path d="M48 32 Q46 16 56 10 Q60 24 56 33Z" fill="#ffb347" stroke="' + dark + '" stroke-width="2.6"/>' +
      brows(70, 84, 42, dark) + eyes(71, 85, 50, 4.4, dark) +
      '<path d="M82 63 L96 63 L88 73Z" fill="#ffffff" stroke="' + dark + '" stroke-width="2.2"/>' +
      '<circle cx="94" cy="59" r="3.6" fill="' + dark + '"/>' +
      '<path d="M56 44 L64 44 L60 56Z" fill="#7a2a08"/>' + sparkles("#ff9e57");
  } else if (shape === "wraith") {
    body = aura(hue) +
      '<path d="M50 6 Q82 18 80 54 L88 94 L68 79 L55 96 L43 79 L26 94 L22 54 Q20 18 50 6Z" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.5"/>' +
      '<path d="M50 12 Q72 22 71 50 L66 78 L55 66 L45 78 L33 62 Q30 24 50 12Z" fill="#ffffff" opacity="0.34"/>' +
      '<ellipse cx="50" cy="40" rx="18" ry="21" fill="#123a5e" stroke="' + dark + '" stroke-width="3"/>' +
      eyes(43, 57, 38, 4.6, "#aee2ff") +
      '<path d="M41 55 Q50 48 59 55" stroke="#aee2ff" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
      '<path d="M27 32 Q10 46 15 66 M73 32 Q90 46 85 66" stroke="' + hue + '" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<path d="M27 32 Q10 46 15 66 M73 32 Q90 46 85 66" stroke="' + dark + '" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.5"/>' +
      '<circle cx="50" cy="70" r="7" fill="#ffd166" stroke="' + dark + '" stroke-width="2.4"/>' + sparkles("#aee2ff");
  } else if (shape === "golem") {
    body = aura(hue) +
      '<path d="M22 52 L4 76 M78 52 L96 76" stroke="' + hue + '" stroke-width="14" stroke-linecap="round"/>' +
      '<path d="M22 52 L4 76 M78 52 L96 76" stroke="' + dark + '" stroke-width="3" stroke-linecap="round" opacity="0.55"/>' +
      '<path d="M50 4 L68 20 L63 33 L80 40 L86 86 L14 86 L20 40 L37 33 L32 20Z" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.6"/>' +
      '<path d="M50 10 L62 22 L58 32 L42 32 L38 22Z" fill="#fff3c4" stroke="' + dark + '" stroke-width="2.4"/>' +
      '<rect x="28" y="44" width="44" height="9" rx="4.5" fill="#8a6d2f" stroke="' + dark + '" stroke-width="2.4"/>' +
      brows(41, 59, 35, dark) + eyes(41, 59, 41, 4.6, dark) +
      '<circle cx="50" cy="69" r="11" fill="#8a6d2f" stroke="' + dark + '" stroke-width="2.6"/>' +
      '<circle cx="50" cy="69" r="5.5" fill="#fff3c4"/>' +
      '<path d="M26 58 L36 66 M74 58 L64 66" stroke="' + dark + '" stroke-width="2.6" opacity="0.5"/>' + sparkles("#ffd166");
  } else if (shape === "jelly") {
    body = aura(hue) +
      '<path d="M30 56 Q24 78 31 92 M50 58 Q44 80 51 94 M70 56 Q64 78 71 92" stroke="' + hue + '" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<path d="M16 54 Q14 12 50 12 Q86 12 84 54 Q68 44 59 56 Q50 44 41 56 Q32 44 16 54Z" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.5"/>' +
      '<path d="M28 44 Q30 22 48 18 Q38 30 36 46Z" fill="#ffffff" opacity="0.55"/>' +
      eyes(41, 59, 38, 5, dark) +
      '<path d="M42 48 Q50 54 58 48" stroke="' + dark + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<circle cx="31" cy="46" r="5" fill="#ff8fa3" opacity="0.85"/><circle cx="69" cy="46" r="5" fill="#ff8fa3" opacity="0.85"/>' +
      '<path d="M62 14 L50 32 L59 32 L47 50" stroke="#fff7ae" stroke-width="4.5" fill="none" stroke-linejoin="round"/>' + sparkles("#f6e27a");
  } else if (shape === "seraph") {
    body = aura(hue) +
      '<path d="M38 42 Q4 16 3 46 Q18 68 38 60Z" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.2"/>' +
      '<path d="M62 42 Q96 16 97 46 Q82 68 62 60Z" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.2"/>' +
      '<path d="M36 50 Q18 40 12 50 M64 50 Q82 40 88 50" stroke="#ffffff" stroke-width="3.4" fill="none" opacity="0.7"/>' +
      '<path d="M50 20 Q68 33 66 58 L59 92 L50 79 L41 92 L34 58 Q32 33 50 20Z" fill="#f4ffd8" stroke="' + dark + '" stroke-width="3.4"/>' +
      '<path d="M41 58 Q50 66 59 58 L56 80 L50 71 L44 80Z" fill="' + hue + '" opacity="0.55"/>' +
      '<ellipse cx="50" cy="13" rx="13" ry="4.6" fill="none" stroke="#ffd166" stroke-width="3.6"/>' +
      '<circle cx="50" cy="30" r="12" fill="#ffd9b3" stroke="' + dark + '" stroke-width="3"/>' +
      eyes(45.5, 54.5, 30, 2.9, dark) +
      '<path d="M46 37 Q50 40 54 37" stroke="' + dark + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<path d="M38 22 Q50 12 62 22 L60 28 Q50 20 40 28Z" fill="#2f7d12"/>' +
      '<path d="M35 58 Q20 74 27 88 M65 58 Q80 74 73 88" stroke="' + hue + '" stroke-width="5.5" fill="none" stroke-linecap="round"/>' + sparkles("#9be15d");
  } else if (shape === "voidlamp") {
    body = aura(hue) +
      '<path d="M32 20 L68 20 L77 80 L23 80Z" fill="#4a2c7a" stroke="' + hue + '" stroke-width="4.5"/>' +
      '<path d="M38 26 L62 26 L67 74 L33 74Z" fill="#2a1440"/>' +
      '<path d="M32 20 Q50 0 68 20" stroke="' + dark + '" stroke-width="4.5" fill="none"/>' +
      '<circle cx="50" cy="50" r="16" fill="#12082a" stroke="' + hue + '" stroke-width="3.4"/>' +
      eyes(44, 56, 48, 3.6, "#e6d5ff") +
      '<path d="M42 60 L47 54 L51 61 L55 54 L59 60" stroke="#e6d5ff" stroke-width="2.8" fill="none" stroke-linejoin="round"/>' +
      '<path d="M23 80 L13 96 M77 80 L87 96" stroke="' + hue + '" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="32" cy="20" r="4" fill="#ffd166"/><circle cx="68" cy="20" r="4" fill="#ffd166"/>' + sparkles("#b388ff");
  } else if (shape === "knight") {
    body = aura(hue) +
      '<path d="M50 8 Q42 -4 30 0 Q38 12 46 17Z" fill="#ff5d8f" stroke="' + dark + '" stroke-width="2.4"/>' +
      '<path d="M30 32 Q30 8 50 8 Q70 8 70 32 L70 46 L30 46Z" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.5"/>' +
      '<path d="M36 16 Q44 10 52 12 L50 30 L38 30Z" fill="#ffffff" opacity="0.6"/>' +
      '<rect x="37" y="30" width="26" height="7" rx="3.5" fill="#123a5e"/>' + eyes(44, 56, 33.5, 2.2, "#aee2ff") +
      '<path d="M26 50 L74 50 L81 92 L19 92Z" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.5"/>' +
      '<path d="M50 50 L50 92 M26 64 L76 64" stroke="#5b84a8" stroke-width="4"/>' +
      '<circle cx="50" cy="72" r="8" fill="#ffd166" stroke="' + dark + '" stroke-width="2.4"/>' +
      '<path d="M79 42 L94 14 L99 44 L85 64Z" fill="#eaf7ff" stroke="' + dark + '" stroke-width="3"/>' +
      '<path d="M86 30 L92 44" stroke="#7fd8cf" stroke-width="3.4"/>' + sparkles("#aee2ff");
  } else if (shape === "witch") {
    body = aura(hue) +
      '<path d="M34 68 Q50 59 66 68 L76 96 L24 96Z" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.4"/>' +
      '<path d="M42 72 L50 92 L58 72" stroke="#ffffff" stroke-width="3" fill="none" opacity="0.6"/>' +
      '<circle cx="50" cy="55" r="15" fill="#ffd9b3" stroke="' + dark + '" stroke-width="3"/>' +
      brows(44, 56, 49, dark) + eyes(44, 56, 56, 3, dark) +
      '<path d="M44 64 Q50 60 57 64" stroke="' + dark + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<circle cx="38" cy="61" r="4" fill="#ff8fa3" opacity="0.85"/><circle cx="62" cy="61" r="4" fill="#ff8fa3" opacity="0.85"/>' +
      '<path d="M50 2 L80 40 L20 40Z" fill="#4a2c7a" stroke="' + dark + '" stroke-width="3.4"/>' +
      '<path d="M38 26 L62 26 L68 36 L32 36Z" fill="#ffd166"/>' +
      '<ellipse cx="50" cy="42" rx="36" ry="7.5" fill="#4a2c7a" stroke="' + dark + '" stroke-width="3"/>' +
      '<path d="M66 72 L82 62" stroke="#ffd9b3" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="86" cy="60" r="10" fill="#ffb347" stroke="' + dark + '" stroke-width="2.6"/>' +
      '<circle cx="86" cy="60" r="16" fill="none" stroke="#ffb347" stroke-width="2.6" opacity="0.65"/>' + sparkles("#ff9e57");
  } else if (shape === "serpent") {
    body = aura(hue) +
      '<path d="M18 88 Q8 62 30 56 Q58 48 52 32 Q48 18 66 12" stroke="' + hue + '" stroke-width="17" fill="none" stroke-linecap="round"/>' +
      '<path d="M18 88 Q8 62 30 56 Q58 48 52 32 Q48 18 66 12" stroke="' + dark + '" stroke-width="2.6" fill="none" stroke-linecap="round" opacity="0.45"/>' +
      '<path d="M24 72 Q36 64 48 66 M34 54 Q46 47 54 42" stroke="#ffffff" stroke-width="4" fill="none" opacity="0.55"/>' +
      '<ellipse cx="72" cy="16" rx="17" ry="13" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.4"/>' +
      '<path d="M58 8 L50 -2 L64 2 M70 4 L66 -6 L78 2" stroke="#ffd166" stroke-width="4.4" fill="none" stroke-linejoin="round"/>' +
      brows(66, 80, 9, dark) + eyes(66, 80, 16, 3.6, dark) +
      '<path d="M84 22 L96 26 M92 24 L97 19 M92 27 L98 29" stroke="#ff5d8f" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M62 26 L66 32 L71 26" fill="#ffffff" stroke="' + dark + '" stroke-width="2"/>' +
      '<circle cx="30" cy="84" r="6" fill="#ffd166" stroke="' + dark + '" stroke-width="2.2"/>' + sparkles("#65b81e");
  } else if (shape === "owl") {
    body = aura(hue) +
      '<path d="M26 44 Q6 34 8 58 Q18 74 30 66Z" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.2"/>' +
      '<path d="M74 44 Q94 34 92 58 Q82 74 70 66Z" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.2"/>' +
      '<ellipse cx="50" cy="56" rx="27" ry="36" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.6"/>' +
      '<ellipse cx="50" cy="66" rx="17" ry="24" fill="#fff6d8"/>' +
      '<path d="M38 58 Q44 63 50 58 Q56 63 62 58 M38 70 Q44 75 50 70 Q56 75 62 70" stroke="#d97b16" stroke-width="3" fill="none"/>' +
      '<path d="M28 26 L22 8 L40 18 M72 26 L78 8 L60 18" fill="' + hue + '" stroke="' + dark + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="39" cy="38" r="11" fill="#ffffff" stroke="' + dark + '" stroke-width="2.8"/>' +
      '<circle cx="61" cy="38" r="11" fill="#ffffff" stroke="' + dark + '" stroke-width="2.8"/>' +
      eyes(39, 61, 38, 4.6, dark) +
      '<path d="M44 50 L56 50 L50 59Z" fill="#f2762e" stroke="' + dark + '" stroke-width="2.2"/>' +
      '<path d="M38 92 L34 98 M62 92 L66 98" stroke="#f2762e" stroke-width="4" stroke-linecap="round"/>' + sparkles("#38b6e8");
  } else if (shape === "crab") {
    body = aura(hue) +
      '<path d="M24 70 L8 84 M28 78 L16 94 M76 70 L92 84 M72 78 L84 94" stroke="' + hue + '" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="14" cy="34" r="15" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.4"/>' +
      '<circle cx="86" cy="34" r="15" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.4"/>' +
      '<path d="M14 24 L22 34 L12 40 M86 24 L78 34 L88 40" stroke="' + dark + '" stroke-width="3" fill="none"/>' +
      '<path d="M26 52 L14 44 M74 52 L86 44" stroke="' + hue + '" stroke-width="9" stroke-linecap="round"/>' +
      '<ellipse cx="50" cy="62" rx="31" ry="24" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.6"/>' +
      '<path d="M28 54 Q50 42 72 54 M32 72 Q50 80 68 72" stroke="#ffffff" stroke-width="3.4" fill="none" opacity="0.6"/>' +
      '<path d="M42 42 L40 30 M58 42 L60 30" stroke="' + dark + '" stroke-width="3.4" stroke-linecap="round"/>' +
      '<circle cx="40" cy="27" r="6.5" fill="#ffffff" stroke="' + dark + '" stroke-width="2.6"/>' +
      '<circle cx="60" cy="27" r="6.5" fill="#ffffff" stroke="' + dark + '" stroke-width="2.6"/>' +
      eyes(40, 60, 27, 3, dark) +
      '<path d="M40 66 Q50 73 60 66" stroke="' + dark + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>' + sparkles("#ff8fa3");
  } else if (shape === "abbot") {
    body = aura(hue, 48) +
      '<path d="M50 8 Q74 18 72 42 L84 94 L16 94 L28 42 Q26 18 50 8Z" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.8"/>' +
      '<path d="M38 50 L50 88 L62 50" stroke="#ffffff" stroke-width="3.4" fill="none" opacity="0.65"/>' +
      '<circle cx="50" cy="35" r="16" fill="#fff3c4" stroke="' + dark + '" stroke-width="3.2"/>' +
      brows(43, 57, 29, dark) + eyes(43, 57, 36, 3.8, dark) +
      '<path d="M41 47 Q50 55 59 47" stroke="' + dark + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
      '<path d="M32 16 L50 0 L68 16 L61 27 L39 27Z" fill="#fff3c4" stroke="' + dark + '" stroke-width="3"/>' +
      '<circle cx="50" cy="12" r="4.5" fill="#ff5d8f" stroke="' + dark + '" stroke-width="2"/>' +
      '<path d="M72 52 L88 80" stroke="#8a6d2f" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="90" cy="86" r="10" fill="#ffb347" stroke="' + dark + '" stroke-width="2.8"/>' +
      '<circle cx="90" cy="86" r="17" fill="none" stroke="#ffb347" stroke-width="2.6" opacity="0.65"/>' + sparkles("#ffd166");
  } else if (shape === "marauder") {
    body = aura(hue, 48) +
      '<path d="M32 50 L68 50 L75 94 L25 94Z" fill="#3d5a99" stroke="' + dark + '" stroke-width="3.6"/>' +
      '<path d="M32 62 L70 62 M50 50 L50 94" stroke="#ffd166" stroke-width="3.4"/>' +
      '<circle cx="50" cy="31" r="17" fill="#ffd9b3" stroke="' + dark + '" stroke-width="3.2"/>' +
      '<path d="M31 28 Q50 4 69 28 L69 19 Q50 0 31 19Z" fill="#24304f" stroke="' + dark + '" stroke-width="2.8"/>' +
      '<circle cx="50" cy="14" r="5" fill="#ffd166" stroke="' + dark + '" stroke-width="2"/>' +
      brows(43, 57, 27, dark) + eyes(43, 57, 34, 3.4, dark) +
      '<path d="M43 43 Q51 47 58 42" stroke="' + dark + '" stroke-width="2.8" fill="none" stroke-linecap="round"/>' +
      '<path d="M71 44 L95 54 L90 92 L67 82Z" fill="#eaf7ff" stroke="' + hue + '" stroke-width="4"/>' +
      '<path d="M76 60 L88 65 M74 74 L87 78" stroke="#7fd8cf" stroke-width="3.6"/>' +
      '<path d="M28 56 L12 70" stroke="#ffd9b3" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M8 74 L20 58 L26 64 L16 80Z" fill="#eaf7ff" stroke="' + dark + '" stroke-width="2.6"/>' + sparkles("#aee2ff");
  } else if (shape === "dragon") {
    body = aura(hue, 49) +
      '<path d="M36 44 Q6 20 2 52 Q16 72 36 62Z" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.4"/>' +
      '<path d="M64 44 Q94 20 98 52 Q84 72 64 62Z" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.4"/>' +
      '<path d="M34 52 Q18 44 10 54 M66 52 Q82 44 90 54" stroke="#ffffff" stroke-width="3.2" fill="none" opacity="0.65"/>' +
      '<path d="M50 26 Q70 38 68 64 L60 94 L50 82 L40 94 L32 64 Q30 38 50 26Z" fill="#eafff4" stroke="' + dark + '" stroke-width="3.6"/>' +
      '<path d="M42 58 Q50 65 58 58 M43 72 Q50 78 57 72" stroke="' + hue + '" stroke-width="3.4" fill="none"/>' +
      '<path d="M38 20 L30 4 L46 12 M62 20 L70 4 L54 12" fill="#ffd166" stroke="' + dark + '" stroke-width="2.8" stroke-linejoin="round"/>' +
      '<circle cx="50" cy="32" r="15" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.4"/>' +
      brows(43, 57, 26, dark) + eyes(43, 57, 33, 3.6, dark) +
      '<path d="M41 43 L46 38 L50 45 L54 38 L59 43" stroke="#ffffff" stroke-width="3.2" fill="none" stroke-linejoin="round"/>' +
      '<circle cx="50" cy="66" r="7" fill="#ffd166" stroke="' + dark + '" stroke-width="2.4"/>' + sparkles("#2ec4a6");
  } else if (shape === "sovereign") {
    body = aura("#ff5d8f", 50) +
      '<path d="M50 0 L64 20 L86 8 L79 34 Q100 48 90 76 L99 99 L67 86 L50 100 L33 86 L1 99 L10 76 Q0 48 21 34 L14 8 L36 20Z" fill="#5b2a6e" stroke="' + dark + '" stroke-width="3.8"/>' +
      '<path d="M50 13 L61 31 L78 21 L72 42 Q87 55 78 76 L50 65 L22 76 Q13 55 28 42 L22 21 L39 31Z" fill="' + hue + '" stroke="' + dark + '" stroke-width="3"/>' +
      '<path d="M34 30 Q50 20 66 30 L60 44 Q50 37 40 44Z" fill="#ffffff" opacity="0.4"/>' +
      '<circle cx="50" cy="47" r="17" fill="#2a0a2e" stroke="#ffd166" stroke-width="3.2"/>' +
      brows(42, 58, 39, "#ffd166") + eyes(42, 58, 47, 4.4, "#ffd166") +
      '<path d="M39 60 L45 53 L50 62 L55 53 L61 60" stroke="#ffd166" stroke-width="3.4" fill="none" stroke-linejoin="round"/>' +
      '<path d="M50 0 L55 14 L45 14Z" fill="#ffd166" stroke="' + dark + '" stroke-width="2"/>' +
      '<circle cx="50" cy="81" r="8" fill="#ffd166" stroke="' + dark + '" stroke-width="2.6"/>' +
      '<path d="M18 66 L6 84 M82 66 L94 84" stroke="' + hue + '" stroke-width="7" stroke-linecap="round"/>' + sparkles("#ffd166");
  } else {
    body = aura(hue) + '<circle cx="50" cy="50" r="36" fill="' + hue + '" stroke="' + dark + '" stroke-width="3.5"/>' +
      eyes(40, 60, 46, 5.5, dark) + sparkles("#ffd166");
  }
  return '<svg viewBox="0 0 100 100" width="' + Math.round(138 * s) + '" height="' + Math.round(138 * s) +
    '" aria-hidden="true"><ellipse cx="50" cy="95" rx="32" ry="5" fill="#7a3410" opacity="0.32"/>' + body + "</svg>";
}

// The player: a cloaked keeper with a big glowing lantern. Each class
// gets its own hat, weapon and trim so the three read apart at a glance.
export function keeperSprite(color, classId, big) {
  const w = big ? 190 : 150;
  let hat = "";
  let weapon = "";
  if (classId === "cartographer") {
    hat = '<path d="M32 30 Q50 12 68 30 L74 36 L26 36Z" fill="#0e7d6b" stroke="' + OUT + '" stroke-width="3"/>' +
      '<path d="M62 20 Q78 8 88 16 Q76 26 64 27Z" fill="#ffd166" stroke="' + OUT + '" stroke-width="2.4"/>' +
      '<circle cx="50" cy="24" r="5" fill="#ffd166" stroke="' + OUT + '" stroke-width="2"/>';
    weapon = '<path d="M24 62 Q10 76 14 92" stroke="#8a6d2f" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M6 84 Q16 78 24 86 Q16 96 6 92Z" fill="#fff6d8" stroke="' + OUT + '" stroke-width="2.4"/>';
  } else if (classId === "alchemist") {
    hat = '<path d="M34 32 Q38 12 52 10 Q48 22 58 26 Q66 30 66 34Z" fill="#c2410c" stroke="' + OUT + '" stroke-width="3"/>' +
      '<ellipse cx="50" cy="34" rx="21" ry="5" fill="#7a2a08"/>' +
      '<circle cx="63" cy="24" r="5" fill="#65b81e" stroke="' + OUT + '" stroke-width="2"/>';
    weapon = '<path d="M22 66 L14 84" stroke="#ffd9b3" stroke-width="6.5" stroke-linecap="round"/>' +
      '<path d="M10 80 L20 80 L23 96 Q23 101 17 101 L12 101 Q7 101 8 96Z" fill="#65b81e" stroke="' + OUT + '" stroke-width="2.4"/>' +
      '<circle cx="15" cy="92" r="2.6" fill="#eaffd0"/>';
  } else {
    hat = '<path d="M33 33 Q36 15 50 13 Q64 15 67 33 Q58 23 50 24 Q42 23 33 33Z" fill="#5a3410" stroke="' + OUT + '" stroke-width="2.8"/>' +
      '<circle cx="50" cy="17" r="5.5" fill="#ffd166" stroke="' + OUT + '" stroke-width="2"/>';
    weapon = '<path d="M24 60 L12 84" stroke="#8a6d2f" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M12 84 L6 96" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/>';
  }
  return '<svg viewBox="0 0 100 110" width="' + w + '" height="' + Math.round(w * 1.1) + '" aria-hidden="true">' +
    '<circle cx="50" cy="56" r="47" fill="' + color + '" opacity="0.22"/>' +
    '<ellipse cx="50" cy="105" rx="31" ry="5" fill="#7a3410" opacity="0.32"/>' +
    '<path d="M50 16 Q74 27 72 54 L81 102 L19 102 L28 54 Q26 27 50 16Z" fill="' + color + '" stroke="' + OUT + '" stroke-width="3.6"/>' +
    '<path d="M50 16 Q74 27 72 54 L76 86 Q61 75 50 86 Q39 75 24 86 L28 54 Q26 27 50 16Z" fill="#ffffff" opacity="0.30"/>' +
    '<path d="M36 64 L64 64" stroke="#7a4a08" stroke-width="6" stroke-linecap="round"/>' +
    '<rect x="45" y="59" width="10" height="10" rx="2.5" fill="#ffd166" stroke="' + OUT + '" stroke-width="2.2"/>' +
    '<circle cx="50" cy="38" r="16" fill="#ffd9b3" stroke="' + OUT + '" stroke-width="3.2"/>' +
    hat + eyes(43.5, 56.5, 39, 3.1, OUT) +
    '<path d="M44 49 Q50 54 56 49" stroke="' + OUT + '" stroke-width="2.8" fill="none" stroke-linecap="round"/>' +
    '<circle cx="37" cy="46" r="4.4" fill="#ff8fa3" opacity="0.85"/><circle cx="63" cy="46" r="4.4" fill="#ff8fa3" opacity="0.85"/>' +
    weapon +
    '<path d="M68 58 Q83 62 85 75" stroke="#ffd9b3" stroke-width="7.5" fill="none" stroke-linecap="round"/>' +
    '<circle cx="87" cy="85" r="19" fill="#ffb347" opacity="0.42"/>' +
    '<rect x="78" y="73" width="18" height="23" rx="4.5" fill="#5a3410" stroke="#ffd166" stroke-width="3"/>' +
    '<path d="M82 73 Q87 66 92 73" stroke="#5a3410" stroke-width="3" fill="none"/>' +
    '<circle cx="87" cy="84.5" r="6.4" fill="#ffe9a8"/>' +
    '<path d="M87 78 Q91 84 87 90 Q83 84 87 78Z" fill="#f2762e"/>' +
    sparkles("#ffd166") +
    "</svg>";
}

// Card illustration per art key, bold shapes on the bright card window.
export function cardArt(art, color) {
  const c = color || "#f2762e";
  const o = ' stroke="' + OUT + '" stroke-width="2.6"';
  const shapes = {
    lantern: '<rect x="33" y="24" width="34" height="48" rx="9" fill="#5a3410"' + o + '/><circle cx="50" cy="48" r="12" fill="#ffe9a8"/><path d="M50 38 Q57 48 50 58 Q43 48 50 38Z" fill="#f2762e"/><path d="M41 24 Q50 9 59 24" stroke="' + c + '" stroke-width="5.5" fill="none"/><circle cx="50" cy="48" r="21" fill="none" stroke="' + c + '" stroke-width="3" opacity="0.55"/>',
    shield: '<path d="M50 9 L82 22 L77 57 Q67 82 50 91 Q33 82 23 57 L18 22Z" fill="' + c + '"' + o + '/><path d="M50 20 L50 79" stroke="#ffffff" stroke-width="5" opacity="0.55"/><circle cx="50" cy="46" r="9" fill="#fff3c4"' + o + '/>',
    wind: '<path d="M12 34 Q52 16 80 32 Q92 39 82 51 M8 56 Q48 40 86 56 M20 76 Q52 62 76 74" stroke="' + c + '" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M74 24 L88 34 L72 40Z" fill="' + c + '"/>',
    ember: '<path d="M50 7 Q73 36 64 60 Q57 79 50 85 Q43 79 36 60 Q27 36 50 7Z" fill="' + c + '"' + o + '/><path d="M50 38 Q62 54 55 70 Q50 77 45 70 Q38 54 50 38Z" fill="#fff3c4"/>',
    mist: '<path d="M14 38 Q36 22 52 38 Q71 22 88 40 M10 62 Q34 46 52 62 Q73 46 90 64" stroke="' + c + '" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="50" cy="50" r="7" fill="#ffffff" opacity="0.8"/>',
    spark: '<path d="M57 4 L26 55 L45 55 L38 96 L76 41 L55 41Z" fill="' + c + '"' + o + ' stroke-linejoin="round"/>',
    bell: '<path d="M50 13 Q74 24 72 54 L81 74 L19 74 L28 54 Q26 24 50 13Z" fill="' + c + '"' + o + '/><circle cx="50" cy="84" r="9" fill="' + c + '"' + o + '/><path d="M36 34 Q40 24 48 20" stroke="#ffffff" stroke-width="4.5" fill="none" opacity="0.7"/>',
    soot: '<circle cx="37" cy="45" r="21" fill="' + c + '" opacity="0.85"' + o + '/><circle cx="63" cy="37" r="16" fill="' + c + '" opacity="0.65"/><circle cx="57" cy="64" r="18" fill="' + c + '" opacity="0.75"/>',
    crack: '<path d="M50 5 L41 33 L59 44 L43 67 L57 95" stroke="' + c + '" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M47 36 L28 28 M52 56 L74 50" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>',
    hands: '<path d="M27 80 Q20 42 40 31 Q50 50 50 80 M73 80 Q80 42 60 31 Q50 50 50 80" stroke="' + c + '" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="50" cy="27" r="10" fill="#ffe9a8"' + o + '/>',
    comet: '<circle cx="67" cy="33" r="14" fill="' + c + '"' + o + '/><circle cx="62" cy="28" r="4.5" fill="#ffffff" opacity="0.75"/><path d="M55 43 L13 80 M63 50 L28 88" stroke="' + c + '" stroke-width="7" stroke-linecap="round" opacity="0.75"/>',
    fan: '<path d="M50 90 L13 28 Q50 4 87 28Z" fill="' + c + '"' + o + '/><path d="M50 90 L32 22 M50 90 L50 15 M50 90 L68 22" stroke="#7a3410" stroke-width="4" opacity="0.45"/>',
    oil: '<path d="M41 12 L59 12 L59 30 Q76 45 72 67 Q68 90 50 90 Q32 90 28 67 Q24 45 41 30Z" fill="' + c + '"' + o + '/><circle cx="50" cy="65" r="10" fill="#fff3c4"/>',
    core: '<circle cx="50" cy="50" r="27" fill="' + c + '"' + o + '/><circle cx="50" cy="50" r="14" fill="#fff3c4"/><path d="M50 5 L50 19 M50 81 L50 95 M5 50 L19 50 M81 50 L95 50" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/>',
    glass: '<path d="M50 5 L84 29 L71 87 L29 87 L16 29Z" fill="' + c + '" opacity="0.6"' + o + '/><path d="M50 5 L50 87 M16 29 L84 29" stroke="#ffffff" stroke-width="3.5" opacity="0.75"/>',
    breath: '<circle cx="50" cy="50" r="16" fill="none" stroke="' + c + '" stroke-width="7"/><circle cx="50" cy="50" r="30" fill="none" stroke="' + c + '" stroke-width="5" opacity="0.6"/><circle cx="50" cy="50" r="43" fill="none" stroke="' + c + '" stroke-width="3.5" opacity="0.35"/>',
    dawn: '<path d="M15 79 Q50 26 85 79Z" fill="' + c + '"' + o + '/><path d="M7 88 L93 88" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/><path d="M50 13 L50 31 M21 26 L32 40 M79 26 L68 40" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/>',
    thorn: '<path d="M50 95 Q43 50 50 9" stroke="' + c + '" stroke-width="7" fill="none"/><path d="M48 67 L24 51 M50 46 L76 31 M49 27 L30 14" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/>',
    mend: '<path d="M50 87 Q15 59 22 32 Q29 12 50 25 Q71 12 78 32 Q85 59 50 87Z" fill="' + c + '"' + o + '/><path d="M50 37 L50 63 M37 50 L63 50" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>',
    hook: '<path d="M63 9 L63 56 Q63 86 37 86 Q14 86 17 61" stroke="' + c + '" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="63" cy="9" r="8" fill="' + c + '"' + o + '/>',
    bellows: '<path d="M22 29 L78 16 L78 84 L22 71Z" fill="' + c + '"' + o + '/><path d="M22 29 L22 71 M40 25 L40 75 M59 20 L59 80" stroke="#7a3410" stroke-width="4.5" opacity="0.45"/>',
    ash: '<path d="M17 22 Q50 6 83 22 L74 46 Q50 35 26 46Z" fill="' + c + '" opacity="0.85"' + o + '/><circle cx="35" cy="63" r="6" fill="' + c + '"/><circle cx="54" cy="76" r="7" fill="' + c + '"/><circle cx="69" cy="58" r="5" fill="' + c + '"/>',
    flare: '<path d="M50 2 L59 35 L93 26 L65 48 L90 72 L58 63 L54 98 L43 64 L9 78 L35 50 L7 30 L41 37Z" fill="' + c + '"' + o + ' stroke-linejoin="round"/>',
    eye: '<path d="M6 50 Q50 9 94 50 Q50 91 6 50Z" fill="#ffffff"' + o + '/><circle cx="50" cy="50" r="15" fill="' + c + '"' + o + '/><circle cx="55" cy="44" r="4.5" fill="#ffffff"/>',
    heart: '<path d="M50 90 Q8 59 16 29 Q25 6 50 24 Q75 6 84 29 Q92 59 50 90Z" fill="' + c + '"' + o + '/><circle cx="50" cy="50" r="11" fill="#fff3c4"/>',
    nova: '<circle cx="50" cy="50" r="16" fill="#fff3c4"' + o + '/><path d="M50 2 L57 33 M50 98 L43 67 M2 50 L33 43 M98 50 L67 57 M16 16 L39 39 M84 84 L61 61 M84 16 L61 39 M16 84 L39 61" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/>',
    meteor: '<circle cx="65" cy="63" r="21" fill="' + c + '"' + o + '/><circle cx="58" cy="56" r="5" fill="#ffffff" opacity="0.6"/><path d="M52 48 L12 12 M63 40 L32 6 M43 59 L8 35" stroke="' + c + '" stroke-width="7" stroke-linecap="round" opacity="0.75"/>',
    phoenix: '<path d="M50 91 Q32 58 43 34 Q28 43 15 31 Q29 10 50 21 Q71 10 85 31 Q72 43 57 34 Q68 58 50 91Z" fill="' + c + '"' + o + '/><circle cx="50" cy="28" r="8" fill="#fff3c4"/>',
    storm: '<path d="M24 67 Q8 67 11 49 Q13 31 33 31 Q40 12 59 14 Q80 16 82 36 Q97 41 92 58 Q88 74 70 72 L32 72Z" fill="' + c + '"' + o + '/><path d="M53 63 L40 87 L53 87 L44 99" stroke="#fff7ae" stroke-width="6" fill="none" stroke-linejoin="round"/>',
    aegis: '<path d="M50 4 L86 17 L81 55 Q71 84 50 96 Q29 84 19 55 L14 17Z" fill="' + c + '"' + o + '/><circle cx="50" cy="46" r="14" fill="#fff3c4"' + o + '/>',
    wick: '<path d="M50 94 L50 45" stroke="#e8dcc0" stroke-width="10" stroke-linecap="round"/><path d="M50 6 Q66 25 57 41 Q50 50 43 41 Q34 25 50 6Z" fill="' + c + '"' + o + '/>',
    grand: '<circle cx="50" cy="41" r="18" fill="' + c + '"' + o + '/><path d="M50 4 L50 17 M16 14 L27 27 M84 14 L73 27 M6 41 L21 41 M94 41 L79 41" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/><path d="M20 90 Q50 70 80 90" stroke="' + c + '" stroke-width="7" fill="none" stroke-linecap="round"/>',
    oath: '<path d="M50 90 L50 31 M28 53 L72 53" stroke="' + c + '" stroke-width="9" stroke-linecap="round"/><circle cx="50" cy="19" r="11" fill="' + c + '"' + o + '/>',
    beacon: '<path d="M37 94 L43 33 L57 33 L63 94Z" fill="' + c + '"' + o + '/><circle cx="50" cy="22" r="13" fill="#fff3c4"' + o + '/><path d="M19 14 L35 21 M81 14 L65 21" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/>',
    chart: '<path d="M12 21 L38 12 L62 21 L88 12 L88 79 L62 88 L38 79 L12 88Z" fill="#fff6d8"' + o + '/><path d="M23 65 Q42 39 56 52 Q69 63 79 32" stroke="' + c + '" stroke-width="5" fill="none" stroke-dasharray="8 6"/>',
    razor: '<path d="M10 29 Q50 12 90 29 M10 52 Q50 35 90 52 M10 75 Q50 58 90 75" stroke="' + c + '" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M71 20 L86 35 M71 43 L86 58" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>',
    volatile: '<path d="M41 10 L59 10 L59 31 L78 79 Q80 92 65 92 L35 92 Q20 92 22 79 L41 31Z" fill="' + c + '"' + o + '/><circle cx="43" cy="67" r="7" fill="#fff3c4"/><circle cx="59" cy="79" r="5" fill="#fff3c4"/>',
    transmute: '<circle cx="50" cy="50" r="32" fill="none" stroke="' + c + '" stroke-width="7"/><path d="M50 24 L70 64 L30 64Z" fill="' + c + '" opacity="0.9"/>',
    poison: '<path d="M50 6 Q78 46 78 66 Q78 92 50 92 Q22 92 22 66 Q22 46 50 6Z" fill="' + c + '"' + o + '/><circle cx="40" cy="64" r="6" fill="#eaffd0"/><circle cx="58" cy="76" r="4.5" fill="#eaffd0"/><path d="M36 40 Q42 30 48 24" stroke="#ffffff" stroke-width="4.5" fill="none" opacity="0.75"/>',
    frost: '<path d="M50 5 L50 95 M14 27 L86 73 M86 27 L14 73" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/><path d="M50 5 L38 20 M50 5 L62 20 M50 95 L38 80 M50 95 L62 80" stroke="' + c + '" stroke-width="5.5" stroke-linecap="round"/><circle cx="50" cy="50" r="9" fill="#ffffff"' + o + '/>',
    combo: '<circle cx="34" cy="62" r="19" fill="' + c + '"' + o + '/><circle cx="63" cy="40" r="15" fill="#ffd166"' + o + '/><circle cx="76" cy="72" r="11" fill="#2ec4a6"' + o + '/><path d="M44 50 L54 44 M66 54 L72 62" stroke="' + OUT + '" stroke-width="4" stroke-linecap="round"/>',
    retain: '<rect x="24" y="18" width="52" height="66" rx="10" fill="#fff6d8"' + o + '/><path d="M50 30 L50 66 M36 54 L50 68 L64 54" stroke="' + c + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    venom: '<path d="M28 88 Q20 54 42 44 Q66 33 60 16" stroke="' + c + '" stroke-width="13" fill="none" stroke-linecap="round"/><ellipse cx="66" cy="15" rx="15" ry="11" fill="' + c + '"' + o + '/>' + eyes(61, 73, 14, 3, OUT),
    glacier: '<path d="M14 86 L34 34 L50 58 L64 24 L88 86Z" fill="' + c + '"' + o + ' stroke-linejoin="round"/><path d="M34 34 L42 52 L50 58 M64 24 L58 48" stroke="#ffffff" stroke-width="4" fill="none" opacity="0.8"/>',
    aurora: '<path d="M8 70 Q32 22 52 44 Q72 66 92 26" stroke="' + c + '" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.85"/><path d="M8 86 Q34 44 54 62 Q74 80 92 46" stroke="#2ec4a6" stroke-width="8" fill="none" stroke-linecap="round" opacity="0.8"/>',
    prism: '<path d="M50 8 L84 82 L16 82Z" fill="' + c + '" opacity="0.75"' + o + ' stroke-linejoin="round"/><path d="M50 8 L50 82 M50 8 L16 82" stroke="#ffffff" stroke-width="3.5" opacity="0.8"/>',
    tide: '<path d="M6 62 Q26 38 46 58 Q62 74 78 52 Q88 38 96 48 L96 88 L6 88Z" fill="' + c + '"' + o + '/><path d="M14 66 Q30 52 46 64" stroke="#ffffff" stroke-width="4.5" fill="none" opacity="0.8"/>',
    sun: '<circle cx="50" cy="50" r="22" fill="' + c + '"' + o + '/><path d="M50 6 L50 20 M50 80 L50 94 M6 50 L20 50 M80 50 L94 50 M19 19 L29 29 M71 71 L81 81 M81 19 L71 29 M29 71 L19 81" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/>',
  };
  const inner = shapes[art] || shapes.ember;
  return '<svg viewBox="0 0 100 100" aria-hidden="true">' + inner + "</svg>";
}

// Tiny labeled glyphs for relics, potions, intents and map rooms.
export function glyphIcon(kind, color) {
  const c = color || "#d97b16";
  const paths = {
    KEY: '<circle cx="34" cy="50" r="18" fill="none" stroke="' + c + '" stroke-width="9"/><path d="M50 50 L88 50 M75 50 L75 69 M88 50 L88 63" stroke="' + c + '" stroke-width="9" stroke-linecap="round"/>',
    COMPASS: '<circle cx="50" cy="50" r="37" fill="#fff6d8" stroke="' + c + '" stroke-width="7"/><path d="M50 22 L61 50 L50 78 L39 50Z" fill="' + c + '"/>',
    VIAL: '<path d="M40 12 L60 12 L60 33 L73 77 Q75 90 60 90 L40 90 Q25 90 27 77 L40 33Z" fill="' + c + '"/>',
    GLASS: '<path d="M27 12 L73 12 L57 46 L73 88 L27 88 L43 46Z" fill="none" stroke="' + c + '" stroke-width="8" stroke-linejoin="round"/>',
    WICK: '<path d="M50 92 L50 44" stroke="#c9b48a" stroke-width="11" stroke-linecap="round"/><path d="M50 6 Q66 25 57 41 Q50 50 43 41 Q34 25 50 6Z" fill="' + c + '"/>',
    ABACUS: '<rect x="16" y="18" width="68" height="64" rx="9" fill="#fff6d8" stroke="' + c + '" stroke-width="7"/><circle cx="36" cy="40" r="8" fill="' + c + '"/><circle cx="57" cy="40" r="8" fill="' + c + '"/><circle cx="46" cy="63" r="8" fill="' + c + '"/><circle cx="67" cy="63" r="8" fill="' + c + '"/>',
    FEATHER: '<path d="M78 10 Q32 18 24 64 Q22 83 14 92 Q40 86 59 62 Q80 37 78 10Z" fill="' + c + '"/>',
    BELL: '<path d="M50 14 Q74 24 72 54 L81 74 L19 74 L28 54 Q26 24 50 14Z" fill="' + c + '"/><circle cx="50" cy="84" r="9" fill="' + c + '"/>',
    CROWN: '<path d="M12 76 L19 30 L40 54 L50 21 L60 54 L81 30 L88 76Z" fill="' + c + '"/>',
    DIAL: '<path d="M16 80 Q50 28 84 80Z" fill="' + c + '"/><path d="M50 80 L67 49" stroke="#7a3410" stroke-width="7" stroke-linecap="round"/>',
    COIN: '<circle cx="50" cy="50" r="36" fill="' + c + '"/><circle cx="50" cy="50" r="24" fill="none" stroke="#7a4a08" stroke-width="6" opacity="0.55"/>',
    HEART: '<path d="M50 90 Q8 59 16 29 Q25 6 50 24 Q75 6 84 29 Q92 59 50 90Z" fill="' + c + '"/>',
    DRUM: '<ellipse cx="50" cy="29" rx="36" ry="14" fill="' + c + '"/><path d="M14 29 L14 71 Q50 88 86 71 L86 29 Q50 45 14 29Z" fill="' + c + '" opacity="0.72"/>',
    CLOAK: '<path d="M50 8 Q80 21 76 52 L84 92 L16 92 L24 52 Q20 21 50 8Z" fill="' + c + '"/>',
    FLASK: '<path d="M41 10 L59 10 L59 31 L78 79 Q80 92 65 92 L35 92 Q20 92 22 79 L41 31Z" fill="' + c + '"/>',
    TONIC: '<rect x="33" y="25" width="34" height="60" rx="11" fill="' + c + '"/><rect x="41" y="10" width="18" height="17" fill="' + c + '"/>',
    ELIXIR: '<circle cx="50" cy="63" r="27" fill="' + c + '"/><path d="M43 41 L43 14 L57 14 L57 41" stroke="' + c + '" stroke-width="9"/>',
    DRAUGHT: '<path d="M20 18 L80 18 L63 86 L37 86Z" fill="' + c + '"/>',
    SWORD: '<path d="M73 8 L86 21 L43 64 L30 51Z" fill="' + c + '"/><path d="M27 57 L44 74 M20 86 L33 73" stroke="' + c + '" stroke-width="9" stroke-linecap="round"/>',
    SHIELD: '<path d="M50 8 L84 21 L79 57 Q68 84 50 92 Q32 84 21 57 L16 21Z" fill="' + c + '"/>',
    UP: '<path d="M50 10 L84 52 L61 52 L61 90 L39 90 L39 52 L16 52Z" fill="' + c + '"/>',
    HEX: '<path d="M50 6 L88 50 L50 94 L12 50Z" fill="none" stroke="' + c + '" stroke-width="9"/><circle cx="50" cy="50" r="11" fill="' + c + '"/>',
    CALL: '<circle cx="50" cy="50" r="15" fill="' + c + '"/><path d="M50 8 L50 25 M50 75 L50 92 M8 50 L25 50 M75 50 L92 50" stroke="' + c + '" stroke-width="9" stroke-linecap="round"/>',
    DRAIN: '<path d="M50 6 Q80 44 80 65 Q80 92 50 92 Q20 92 20 65 Q20 44 50 6Z" fill="' + c + '"/>',
    CHARGE: '<path d="M57 4 L24 55 L45 55 L37 96 L78 39 L55 39Z" fill="' + c + '"/>',
    MEND: '<path d="M37 16 L63 16 L63 37 L84 37 L84 63 L63 63 L63 84 L37 84 L37 63 L16 63 L16 37 L37 37Z" fill="' + c + '"/>',
    SNOW: '<path d="M50 8 L50 92 M15 29 L85 71 M85 29 L15 71" stroke="' + c + '" stroke-width="9" stroke-linecap="round"/>',
    LEAF: '<path d="M82 14 Q34 18 22 58 Q18 80 16 88 Q44 84 63 60 Q84 36 82 14Z" fill="' + c + '"/><path d="M24 80 Q44 52 70 28" stroke="#ffffff" stroke-width="5" fill="none" opacity="0.7"/>',
    STAR: '<path d="M50 6 L61 37 L94 38 L68 58 L77 91 L50 71 L23 91 L32 58 L6 38 L39 37Z" fill="' + c + '"/>',
    MOON: '<path d="M66 8 Q30 22 30 52 Q30 84 68 94 Q38 78 40 50 Q42 22 66 8Z" fill="' + c + '"/>',
    ANCHOR: '<circle cx="50" cy="18" r="9" fill="none" stroke="' + c + '" stroke-width="8"/><path d="M50 27 L50 84 M24 52 Q26 84 50 86 Q74 84 76 52 M24 52 L15 62 M76 52 L85 62" stroke="' + c + '" stroke-width="8" fill="none" stroke-linecap="round"/>',
    GEM: '<path d="M28 18 L72 18 L90 42 L50 90 L10 42Z" fill="' + c + '"/><path d="M10 42 L90 42 M50 90 L34 42 M50 90 L66 42" stroke="#ffffff" stroke-width="4" opacity="0.65"/>',
    BOOT: '<path d="M34 10 L58 10 L58 54 L84 68 Q90 72 88 84 L86 90 L30 90Z" fill="' + c + '"/>',
    SUN: '<circle cx="50" cy="50" r="21" fill="' + c + '"/><path d="M50 6 L50 20 M50 80 L50 94 M6 50 L20 50 M80 50 L94 50 M19 19 L29 29 M71 71 L81 81 M81 19 L71 29 M29 71 L19 81" stroke="' + c + '" stroke-width="8" stroke-linecap="round"/>',
  };
  return '<svg viewBox="0 0 100 100" aria-hidden="true">' + (paths[kind] || paths.COIN) + "</svg>";
}

// Layered DAWN backdrop: mint-to-peach sky, big low sun, clouds,
// detailed floating islands with towers, trees and waterfalls,
// distant spire, light particles and warm foreground hills.
export function skyBackdrop() {
  return '<svg class="sky-svg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    '<defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="#a8e6e0"/><stop offset="0.34" stop-color="#ffe9b8"/>' +
    '<stop offset="0.66" stop-color="#ffc98f"/><stop offset="1" stop-color="#ffab7a"/></linearGradient>' +
    '<radialGradient id="sunG" cx="0.5" cy="0.5" r="0.5">' +
    '<stop offset="0" stop-color="#fff8dc"/><stop offset="0.45" stop-color="#ffd166" stop-opacity="0.9"/>' +
    '<stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs>' +
    '<rect width="1280" height="720" fill="url(#skyG)"/>' +
    '<circle cx="640" cy="430" r="340" fill="url(#sunG)"/>' +
    '<circle cx="640" cy="430" r="104" fill="#fff3c4"/><circle cx="640" cy="430" r="88" fill="#ffe9a8"/>' +
    cloud(150, 92, 1.15) + cloud(430, 58, 0.85) + cloud(880, 74, 1.0) + cloud(1140, 130, 1.25) +
    cloud(250, 210, 0.7) + cloud(1030, 252, 0.75) +
    '<path d="M596 470 L640 150 L684 470Z" fill="#d98a6b" opacity="0.55"/>' +
    '<path d="M622 470 L640 230 L658 470Z" fill="#b86a4e" opacity="0.5"/>' +
    '<circle cx="640" cy="142" r="13" fill="#fff3c4"/><circle cx="640" cy="142" r="26" fill="#ffd166" opacity="0.45"/>' +
    island(138, 352, 1.25, "#2e9d86") + island(1146, 372, 1.1, "#f2762e") +
    island(352, 252, 0.62, "#e8862e") + island(932, 238, 0.58, "#2e9d86") +
    island(640, 560, 0.8, "#c96a3a") +
    '<path d="M0 596 Q240 536 500 578 Q760 620 1020 566 Q1160 538 1280 570 L1280 720 L0 720Z" fill="#e8935c"/>' +
    '<path d="M0 646 Q300 596 620 636 Q940 676 1280 624 L1280 720 L0 720Z" fill="#d97b4a"/>' +
    lightParticles() +
    "</svg>";
}

function cloud(x, y, s) {
  return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')" fill="#ffffff" opacity="0.92">' +
    '<ellipse cx="0" cy="0" rx="72" ry="24"/><ellipse cx="-42" cy="8" rx="46" ry="18"/>' +
    '<ellipse cx="44" cy="8" rx="50" ry="19"/><ellipse cx="2" cy="-16" rx="44" ry="20"/></g>';
}

function island(x, y, s, trim) {
  return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
    '<path d="M-96 0 Q0 -30 96 0 L34 66 L0 104 L-34 66Z" fill="#a85f3a"/>' +
    '<path d="M-96 0 Q0 -30 96 0 L60 30 L0 46 L-60 30Z" fill="#c97a4a"/>' +
    '<path d="M-96 0 Q0 -30 96 0 Q0 16 -96 0Z" fill="#7ec850"/>' +
    '<path d="M-70 -6 Q0 -24 70 -6 Q0 6 -70 -6Z" fill="#9be15d"/>' +
    '<rect x="-9" y="-58" width="18" height="40" rx="3" fill="#fff3d8" stroke="#a85f3a" stroke-width="2.5"/>' +
    '<path d="M-17 -58 L0 -86 L17 -58Z" fill="' + trim + '"/>' +
    '<circle cx="0" cy="-44" r="6.5" fill="#ffd166" stroke="#a85f3a" stroke-width="2"/>' +
    '<path d="M-58 -12 L-50 -36 L-42 -12Z" fill="#2e7d4f"/><path d="M44 -12 L52 -40 L60 -12Z" fill="#2e7d4f"/>' +
    '<path d="M30 18 Q36 52 30 84" stroke="#aee2ff" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.85"/>' +
    '<circle cx="-30" cy="-14" r="4" fill="#ff8fa3"/><circle cx="24" cy="-16" r="4" fill="#ffd166"/>' +
    "</g>";
}

function lightParticles() {
  const pts = [[90, 150], [220, 320], [380, 130], [520, 210], [760, 160], [900, 330],
    [1080, 190], [1200, 420], [140, 500], [470, 470], [820, 500], [1140, 540],
    [300, 560], [980, 110], [640, 90], [60, 300]];
  let out = "";
  for (const p of pts) {
    out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="#fff3c4" opacity="0.9"/>' +
      '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="#ffd166" opacity="0.35"/>';
  }
  return out;
}
