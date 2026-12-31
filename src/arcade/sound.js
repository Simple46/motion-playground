import { getState } from "./store";

let context;

// One soft tone. Browsers only allow sound after a tap, and every game starts with one.
export function tone(freq, ms = 200, type = "sine", volume = 0.15) {
  if (getState().muted) return;

  try {
    context ??= new (window.AudioContext || window.webkitAudioContext)();
    if (context.state === "suspended") context.resume();

    const osc = context.createOscillator();
    const gain = context.createGain();
    const now = context.currentTime;

    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + ms / 1000);

    osc.connect(gain).connect(context.destination);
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
