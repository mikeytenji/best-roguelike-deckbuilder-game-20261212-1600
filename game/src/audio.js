// Emberlight Spire - synthesized sound. Every effect and the ambient
// music loop are generated with WebAudio oscillators; there are no
// audio files and nothing is loaded from anywhere.

let ctx = null;
let muted = false;
let musicTimer = null;
let musicStep = 0;
let unlocked = false;
// Browsers block audio before a user gesture; stay silent until then.
if (typeof window !== "undefined") {
  const unlock = () => { unlocked = true; };
  window.addEventListener("pointerdown", unlock, { once: true });
  window.addEventListener("keydown", unlock, { once: true });
}

export function setMuted(value) {
  muted = !!value;
  if (muted) stopMusic();
}

export function isMuted() {
  return muted;
}

function audioContext() {
  if (muted || !unlocked) return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, dur, type, gain, slideTo, delay) {
  const ac = audioContext();
  if (!ac) return;
  const t0 = ac.currentTime + (delay || 0);
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type || "sine";
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t0 + dur);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain || 0.12, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noiseBurst(dur, gain, delay) {
  const ac = audioContext();
  if (!ac) return;
  const t0 = ac.currentTime + (delay || 0);
  const len = Math.floor(ac.sampleRate * dur);
  const buffer = ac.createBuffer(1, len, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1400;
  const amp = ac.createGain();
  amp.gain.value = gain || 0.15;
  src.connect(filter).connect(amp).connect(ac.destination);
  src.start(t0);
}

export const sfx = {
  click() { tone(660, 0.07, "triangle", 0.06); },
  cardPick() { tone(520, 0.09, "triangle", 0.07, 780); },
  cardPlay() { noiseBurst(0.12, 0.08); tone(440, 0.12, "triangle", 0.06, 660); },
  hit() { noiseBurst(0.16, 0.2); tone(160, 0.18, "square", 0.08, 70); },
  heavyHit() { noiseBurst(0.3, 0.28); tone(110, 0.35, "square", 0.12, 45); },
  block() { tone(320, 0.14, "triangle", 0.1, 240); tone(480, 0.1, "sine", 0.06, 380, 0.03); },
  hurt() { tone(300, 0.22, "sawtooth", 0.09, 140); },
  burn() { noiseBurst(0.25, 0.1); tone(900, 0.2, "sine", 0.04, 300); },
  power() { tone(392, 0.25, "sine", 0.09); tone(523, 0.3, "sine", 0.09, null, 0.09); tone(659, 0.4, "sine", 0.09, null, 0.18); },
  gold() { tone(1180, 0.1, "sine", 0.07); tone(1560, 0.16, "sine", 0.07, null, 0.07); },
  heal() { tone(523, 0.3, "sine", 0.08, 784); },
  enemyDie() { tone(500, 0.4, "triangle", 0.1, 90); noiseBurst(0.3, 0.12); },
  victory() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.45, "triangle", 0.11, null, i * 0.14)); },
  defeat() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.55, "triangle", 0.1, null, i * 0.2)); },
  turnStart() { tone(587, 0.12, "sine", 0.05, 880); },
};

// A slow pentatonic lantern-chime loop, quiet enough to think over.
const MUSIC_NOTES = [262, 330, 392, 494, 587, 494, 392, 330, 294, 370, 440, 554, 440, 370, 330, 262];

export function startMusic() {
  if (muted || musicTimer) return;
  musicTimer = setInterval(() => {
    const note = MUSIC_NOTES[musicStep % MUSIC_NOTES.length];
    musicStep += 1;
    tone(note, 1.4, "sine", 0.028);
    if (musicStep % 4 === 0) tone(note / 2, 2.2, "triangle", 0.022);
  }, 620);
}

export function stopMusic() {
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
}
