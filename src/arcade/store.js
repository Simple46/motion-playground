import { useSyncExternalStore } from "react";

const KEY = "mp-arcade-v1";
const blank = () => ({ games: {}, streak: { count: 0, last: "" }, muted: false });

function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved && saved.games ? { ...blank(), ...saved } : blank();
  } catch {
    return blank();
  }
}

let state = read();
const listeners = new Set();

function write(next) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // storage is blocked (some private windows), so scores last until the page closes
  }
  listeners.forEach((listener) => listener());
}

export const getState = () => state;
export const useArcade = () =>
  useSyncExternalStore((listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }, getState);

export const dayKey = (date = new Date()) => date.toLocaleDateString("en-CA"); // 2026-12-30
const yesterdayKey = () => dayKey(new Date(Date.now() - 864e5));

// A streak only counts if you played today or yesterday
export const currentStreak = (s) =>
  s.streak.last === dayKey() || s.streak.last === yesterdayKey() ? s.streak.count : 0;

export function recordResult(id, score) {
  const today = dayKey();
  const before = state.games[id] ?? { best: 0, plays: 0 };

  let streak = state.streak;
  if (streak.last !== today) {
    streak = {
      count: streak.last === yesterdayKey() ? streak.count + 1 : 1,
      last: today,
    };
  }

  const best = Math.max(before.best, score);
  write({
    ...state,
    games: { ...state.games, [id]: { best, plays: before.plays + 1, last: today } },
    streak,
  });

  return { isBest: score > before.best, best, streak: streak.count };
}

export const setMuted = (muted) => write({ ...state, muted });
