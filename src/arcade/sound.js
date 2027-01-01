import { getState } from "./store";

let context;
let master;
let unlocked = false;

function ensure() {
  if (!context) {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return null;

    context = new Context();

    // a gentle compressor, so a volley of loud bangs never distorts
    const compressor = context.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.knee.value = 24;
    compressor.ratio.value = 6;
    compressor.attack.value = 0.003;
    compressor.release.value = 0.25;

    master = context.createGain();
    master.gain.value = 0.9;
    master.connect(compressor);
    compressor.connect(context.destination);
  }

  if (context.state === "suspended") context.resume();
  return { ctx: context, out: master };
}

// Browsers only allow sound after a tap. The first tap anywhere on the site unlocks it,
// and that same tap creates the audio context, so the very first sound still plays.
if (typeof window !== "undefined") {
  const unlock = () => {
    unlocked = true;
    try {
      ensure();
    } catch {
      // no audio on this device
    }
  };
  window.addEventListener("pointerdown", unlock, { capture: true });
  window.addEventListener("keydown", unlock, { capture: true });
}

// null when sound is muted, not yet allowed by the browser, or not supported
export function getAudio() {
  if (getState().muted || !unlocked) return null;

  try {
    const audio = ensure();
    return audio && audio.ctx.state === "running" ? audio : null;
  } catch {
    return null;
  }
}

export function tone(freq, ms = 200, type = "sine", volume = 0.15) {
  const audio = getAudio();
  if (!audio) return;

  try {
    const { ctx, out } = audio;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;

    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + ms / 1000);

    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + ms / 1000 + 0.05);
  } catch {
    // no audio on this device, and that is fine
  }
}

export const good = () => tone(660, 140, "triangle");

export const bad = () => {
  tone(150, 280, "sawtooth", 0.1);
  navigator.vibrate?.(60);
};

export const win = () => {
  tone(523, 140, "triangle");
  setTimeout(() => tone(659, 140, "triangle"), 90);
  setTimeout(() => tone(784, 220, "triangle"), 180);
};
