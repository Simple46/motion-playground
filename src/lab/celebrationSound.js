import { getAudio, tone } from "../arcade/sound";
import { getState } from "../arcade/store";

let noise;

const rand = (min, max) => min + Math.random() * (max - min);

// sound is a bonus, so a problem here must never break the page
const safe =
  (fn) =>
  (...args) => {
    try {
      fn(...args);
    } catch {
      // ignore
    }
  };

function noiseBuffer(ctx) {
  if (!noise || noise.sampleRate !== ctx.sampleRate) {
    const length = ctx.sampleRate * 2;
    noise = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
  }
  return noise;
}

// a quick rise and a fall, which is what stops every sound from clicking
function envelope(param, t, peak, attack, decay) {
  param.setValueAtTime(0.0001, t);
  param.exponentialRampToValueAtTime(peak, t + attack);
  param.exponentialRampToValueAtTime(0.0001, t + attack + decay);
}

// everything for one sound goes through here, panned from left (-1) to right (1)
function bus(ctx, out, pan) {
  const input = ctx.createGain();

  if (ctx.createStereoPanner) {
    const panner = ctx.createStereoPanner();
    panner.pan.value = Math.max(-0.85, Math.min(0.85, pan));
    input.connect(panner);
    panner.connect(out);
  } else {
    input.connect(out);
  }

  return input;
}

// a short slice of filtered noise: the building block of every bang, hiss and click
function noiseHit(
  ctx,
  dest,
  { at, length, type, freq, sweepTo, peak, attack = 0.001, decay }
) {
  const source = ctx.createBufferSource();
  source.buffer = noiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.setValueAtTime(freq, at);
  if (sweepTo) filter.frequency.exponentialRampToValueAtTime(sweepTo, at + length);

  const gain = ctx.createGain();
  envelope(gain.gain, at, peak, attack, decay);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  source.start(at, rand(0, 2 - length - 0.05));
  source.stop(at + length);
}

// a sine that falls quickly in pitch: the deep "thump" in the chest
function thump(ctx, dest, { at, from, to, peak, length }) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(from, at);
  osc.frequency.exponentialRampToValueAtTime(to, at + length * 0.7);
  envelope(gain.gain, at, peak, 0.005, length - 0.005);

  osc.connect(gain);
  gain.connect(dest);
  osc.start(at);
  osc.stop(at + length + 0.05);
}

/* ---------- fireworks ---------- */

// the rocket: a whistle that climbs, and the hiss of the fuse
function rocket(pan = 0) {
  const audio = getAudio();
  if (!audio) return;

  const { ctx, out } = audio;
  const t = ctx.currentTime;
  const dest = bus(ctx, out, pan);
  const length = 0.8;

  const osc = ctx.createOscillator();
  const whistle = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(rand(520, 640), t);
  osc.frequency.exponentialRampToValueAtTime(rand(1700, 2100), t + length);
  envelope(whistle.gain, t, 0.035, 0.12, length - 0.12);
  osc.connect(whistle);
  whistle.connect(dest);
  osc.start(t);
  osc.stop(t + length + 0.1);

  noiseHit(ctx, dest, {
    at: t,
    length,
    type: "bandpass",
    freq: 3200,
    peak: 0.05,
    attack: 0.1,
    decay: length - 0.1,
  });
}

// the burst: boom, crack, roar and the crackle of falling sparks
function burst(pan = 0, size = 1, delay = 0.08) {
  const audio = getAudio();
  if (!audio) return;

  const { ctx, out } = audio;
  const t = ctx.currentTime + delay; // the sound arrives a moment after the light, like in real life
  const dest = bus(ctx, out, pan);
  const power = 0.7 + Math.min(size, 2) * 0.3;

  // 1. the boom
  thump(ctx, dest, {
    at: t,
    from: rand(130, 170),
    to: 38,
    peak: 0.7 * power,
    length: 0.6,
  });

  // 2. the crack: a very short, bright burst. This is what makes it sharp.
  noiseHit(ctx, dest, {
    at: t,
    length: 0.3,
    type: "highpass",
    freq: rand(1400, 2200),
    peak: 0.9 * power,
    decay: 0.16,
  });

  // 3. the roar: low noise that fades slowly, like the bang bouncing off the sky
  noiseHit(ctx, dest, {
    at: t,
    length: 1,
    type: "lowpass",
    freq: 1200,
    sweepTo: 220,
    peak: 0.38 * power,
    attack: 0.01,
    decay: 0.9,
  });

  // 4. the crackle: tiny sharp clicks as the sparks fall, more at the start and fewer at the end
  const clicks = Math.round(10 + 8 * Math.min(size, 1.6));
  for (let i = 0; i < clicks; i += 1) {
    noiseHit(ctx, dest, {
      at: t + 0.18 + Math.pow(Math.random(), 1.6) * 1.3,
      length: 0.05,
      type: "highpass",
      freq: rand(3500, 6000),
      peak: rand(0.08, 0.22) * power,
      attack: 0.0005,
      decay: rand(0.01, 0.025),
    });
  }
}

/* ---------- party sounds ---------- */

// a party popper: a sharp snap and a short low thump
function pop(pan = 0, power = 1) {
  const audio = getAudio();
  if (!audio) return;

  const { ctx, out } = audio;
  const t = ctx.currentTime;
  const dest = bus(ctx, out, pan);

  noiseHit(ctx, dest, {
    at: t,
    length: 0.2,
    type: "highpass",
    freq: 900,
    peak: 0.7 * power,
    decay: 0.09,
  });
  thump(ctx, dest, { at: t, from: 220, to: 70, peak: 0.5 * power, length: 0.14 });
}

// a soft puff of air, as the candles go out
function whoosh() {
  const audio = getAudio();
  if (!audio) return;

  const { ctx, out } = audio;
  noiseHit(ctx, out, {
    at: ctx.currentTime,
    length: 0.55,
    type: "lowpass",
    freq: 1800,
    sweepTo: 300,
    peak: 0.18,
    attack: 0.04,
    decay: 0.45,
  });
}

const tick = (last = false) => tone(last ? 1175 : 880, 70, "triangle", 0.08);

/* ---------- the voice ---------- */

function pickVoice(synth) {
  const english = synth.getVoices().filter((v) => v.lang.toLowerCase().startsWith("en"));
  return (
    english.find((v) => /natural|google|samantha|aria|jenny|daniel/i.test(v.name)) ??
    english[0] ??
    null
  );
}

// The browser's own voice, which is free and needs no files. Muting silences it too.
function speak(text, { rate = 0.95, pitch = 1.1 } = {}) {
  if (getState().muted || !("speechSynthesis" in window)) return;

  const synth = window.speechSynthesis;
  synth.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  const voice = pickVoice(synth);
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang ?? "en-US";
  utterance.rate = rate;
  utterance.pitch = pitch;
  synth.speak(utterance);
}

function stopSpeaking() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

export const launchSound = safe(rocket);
export const burstSound = safe(burst);
export const popSound = safe(pop);
export const whooshSound = safe(whoosh);
export const tickSound = safe(tick);
export const speak_ = safe(speak);
export { speak_ as speak };
export const stopSpeaking_ = safe(stopSpeaking);
export { stopSpeaking_ as stopSpeaking };
