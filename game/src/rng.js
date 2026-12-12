// Emberlight Spire - seeded random number generation.
// Every run is fully determined by its seed string, so a run can be
// replayed exactly: same map, same shuffles, same rewards, same events.

export function hashSeedString(text) {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  const s = String(text || "emberlight");
  for (let i = 0; i < s.length; i++) {
    const ch = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0) * 4294967296 + (h1 >>> 0);
}

export function makeRng(seedText) {
  let state = hashSeedString(seedText) % 4294967296;
  if (state === 0) state = 0x9e3779b9;
  const nextFloat = () => {
    // mulberry32: small, fast, good enough for shuffles and map rolls.
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    float: nextFloat,
    range(min, max) {
      return min + Math.floor(nextFloat() * (max - min + 1));
    },
    pick(list) {
      return list[Math.floor(nextFloat() * list.length)];
    },
    chance(p) {
      return nextFloat() < p;
    },
    shuffle(list) {
      const a = list.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(nextFloat() * (i + 1));
        const tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
      }
      return a;
    },
    weighted(entries) {
      // entries: [[value, weight], ...]
      let total = 0;
      for (const e of entries) total += e[1];
      let roll = nextFloat() * total;
      for (const e of entries) {
        roll -= e[1];
        if (roll <= 0) return e[0];
      }
      return entries[entries.length - 1][0];
    },
  };
}

export function randomSeedText() {
  const words = ["ember", "lantern", "gale", "spire", "dusk", "cinder", "zephyr", "halo", "drift", "flare"];
  const a = words[Math.floor(Math.random() * words.length)];
  const b = words[Math.floor(Math.random() * words.length)];
  const n = Math.floor(Math.random() * 9000 + 1000);
  return a + "-" + b + "-" + n;
}
