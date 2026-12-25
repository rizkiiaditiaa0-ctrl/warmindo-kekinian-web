import fs from "node:fs";
import path from "node:path";

const SR = 44100;
const OUT_DIR = path.resolve(process.cwd(), "public/sfx");
fs.mkdirSync(OUT_DIR, { recursive: true });

function writeWav(filename, samples) {
  const numSamples = samples.length;
  const buf = Buffer.alloc(44 + numSamples * 2);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + numSamples * 2, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(numSamples * 2, 40);
  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }
  fs.writeFileSync(path.join(OUT_DIR, filename), buf);
}

// Deterministic pseudo-random noise
let seed = 4219;
function rand() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return (seed / 0xffffffff) * 2 - 1;
}

// 1. click.wav (35ms tactile keystroke / tap click)
{
  const n = Math.floor(SR * 0.035);
  const s = new Float32Array(n);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const freq = 1400 - 900 * Math.min(1, t / 0.02);
    phase += (2 * Math.PI * freq) / SR;
    const env = Math.exp(-t * 140);
    s[i] = (0.55 * Math.sin(phase) + 0.35 * rand() * Math.exp(-t * 320)) * env * 0.65;
  }
  writeWav("click.wav", s);
}

// 2. pop.wav (80ms warm bubble pop)
{
  const n = Math.floor(SR * 0.08);
  const s = new Float32Array(n);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const p = t / 0.08;
    const freq = 280 + 480 * Math.pow(p, 0.7);
    phase += (2 * Math.PI * freq) / SR;
    const attack = Math.min(1, t / 0.004);
    const env = attack * Math.exp(-t * 38);
    s[i] = Math.sin(phase) * env * 0.62;
  }
  writeWav("pop.wav", s);
}

// 3. tick.wav (24ms crisp wheel tick)
{
  const n = Math.floor(SR * 0.024);
  const s = new Float32Array(n);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const freq = 2200 - 1300 * (t / 0.024);
    phase += (2 * Math.PI * freq) / SR;
    const env = Math.exp(-t * 210);
    s[i] = (0.68 * Math.sin(phase) + 0.25 * rand() * Math.exp(-t * 420)) * env * 0.55;
  }
  writeWav("tick.wav", s);
}

// 4. whoosh.wav (240ms smooth camera/transition air swoosh)
{
  const n = Math.floor(SR * 0.24);
  const s = new Float32Array(n);
  let lp = 0;
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const u = t / 0.24;
    const env = Math.sin(u * Math.PI) ** 1.3;
    const cutoff = 0.04 + 0.22 * Math.sin(u * Math.PI);
    lp = lp + cutoff * (rand() - lp);
    const freq = 180 + 340 * Math.sin(u * Math.PI);
    phase += (2 * Math.PI * freq) / SR;
    s[i] = (0.58 * lp + 0.16 * Math.sin(phase)) * env * 0.72;
  }
  writeWav("whoosh.wav", s);
}

// 5. ping.wav (210ms clean glass chat ping: E6 -> B6)
{
  const n = Math.floor(SR * 0.21);
  const s = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const attack = Math.min(1, t / 0.004);
    const tone1 = t < 0.08 ? Math.sin(2 * Math.PI * 1318.5 * t) * Math.exp(-t * 22) : 0;
    const t2 = Math.max(0, t - 0.055);
    const tone2 = t >= 0.055 ? Math.sin(2 * Math.PI * 1975.5 * t2) * Math.exp(-t2 * 18) : 0;
    s[i] = (0.55 * tone1 + 0.6 * tone2) * attack * 0.55;
  }
  writeWav("ping.wav", s);
}

// 6. chime.wav (480ms warm Cmaj9 confirmation chord)
{
  const n = Math.floor(SR * 0.48);
  const s = new Float32Array(n);
  const notes = [
    { f: 523.25, delay: 0.0, g: 0.30 },
    { f: 659.25, delay: 0.03, g: 0.26 },
    { f: 783.99, delay: 0.06, g: 0.24 },
    { f: 1174.66, delay: 0.09, g: 0.20 },
  ];
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let sum = 0;
    for (const note of notes) {
      if (t >= note.delay) {
        const dt = t - note.delay;
        const env = Math.min(1, dt / 0.006) * Math.exp(-dt * 6.5);
        sum += (Math.sin(2 * Math.PI * note.f * dt) + 0.2 * Math.sin(4 * Math.PI * note.f * dt)) * env * note.g;
      }
    }
    s[i] = sum * 0.72;
  }
  writeWav("chime.wav", s);
}

// 7. thump.wav (200ms subtle warm bass impact)
{
  const n = Math.floor(SR * 0.2);
  const s = new Float32Array(n);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const freq = 44 + 66 * Math.exp(-t * 28);
    phase += (2 * Math.PI * freq) / SR;
    const attack = Math.min(1, t / 0.004);
    const env = attack * Math.exp(-t * 14);
    s[i] = Math.sin(phase) * env * 0.68;
  }
  writeWav("thump.wav", s);
}

console.log("Generated 7 SFX files in", OUT_DIR);
