// The learner's progress, as pure functions. No React, no storage, so it is easy to test.
import { dayKey, review, strength, streak, type Memory, type Rating } from './srs.ts';
import type { PackId } from '../course/types.ts';

export type Settings = {
  pack: PackId | 'none';
  dailyGoal: number;
  /** Playback rate of the slow button. Clips are already recorded slowly (ElevenLabs speed 0.7). */
  slowRate: number;
  reminder: string;
  /** Answer sounds and vibration. */
  feedback: boolean;
  /** When the verb cheat sheet's first-time note was dismissed. */
  verbIntroSeen?: number;
  /** When the welcome tour was last finished or skipped. */
  tourSeen?: number;
  /** Recorded clips you long-pressed because they sound wrong, to re-record on the Mac. */
  flaggedClips?: { id: string; text: string }[];
};

export type LearnerState = {
  v: 6;
  /** Stop id → when it was finished. */
  stops: Record<string, number>;
  /** Word id → memory. */
  words: Record<string, Memory>;
  /** Sentence id → memory. */
  sentences: Record<string, Memory>;
  /** Day key → XP earned that day. */
  xpByDay: Record<string, number>;
  settings: Settings;
};

export const initialState: LearnerState = {
  v: 6,
  stops: {},
  words: {},
  sentences: {},
  xpByDay: {},
  settings: { pack: 'food', dailyGoal: 30, slowRate: 0.75, reminder: 'off', feedback: true },
};

export const XP = { stop: 15, gymItem: 2 } as const;

/** The daily goal is kept as XP; on screen it's a number of stops. */
export const goalStops = (xp: number) => Math.max(1, Math.round(xp / XP.stop));

/** Version 2 added five building-block stops at the start of Unit 0, so the old 0.1-0.5 became 0.6-0.10. */
const V2_STOPS: Record<string, string> = { '0.1': '0.6', '0.2': '0.7', '0.3': '0.8', '0.4': '0.9', '0.5': '0.10' };

/** Version 3 added the verb-families stop as 0.3, so the old 0.3-0.10 moved up one. */
const V3_STOPS: Record<string, string> = Object.fromEntries(
  [3, 4, 5, 6, 7, 8, 9, 10].map((n) => [`0.${n}`, `0.${n + 1}`]),
);

/**
 * Version 4 reordered Unit 0 into nine stops: describing words merged with "come after",
 * "eu is often dropped" moved next to pronouns, and the whole sentence merged with building it.
 */
const V4_STOPS: Record<string, string> = { '0.6': '0.7', '0.7': '0.9', '0.9': '0.4', '0.10': '0.6', '0.11': '0.9' };

/**
 * Version 5 added 1.3 Question words and 1.7 Numbers 6 to 10, and opened Unit 2 with ser.
 * New stops (1.3, 1.7, 2.1) start not done.
 */
const V5_STOPS: Record<string, string> = {
  '1.3': '1.4', '1.4': '1.5', '1.5': '1.6', '1.6': '1.8',
  '2.1': '2.3', '2.3': '2.5', '2.4': '2.6', '2.5': '2.7', '2.6': '2.4',
};

/** Version 6 split Unit 4: -er and -ir apart, and a stop each for ter, ir, fazer and dar. */
const V6_STOPS: Record<string, string> = { '4.3': '4.4', '4.4': '4.8', '4.5': '4.9', '4.6': '4.10' };

/** Move finished stops to their new ids. Two old stops merged into one keep the earlier finish. */
export function renumber(stops: Record<string, number>, map: Record<string, string>): Record<string, number> {
  const out: Record<string, number> = {};
  for (const [id, t] of Object.entries(stops)) {
    const to = map[id] ?? id;
    out[to] = out[to] === undefined ? t : Math.min(out[to], t);
  }
  return out;
}

export function migrate(raw: unknown): LearnerState {
  const s = (raw ?? {}) as Partial<Omit<LearnerState, 'v'>> & { v?: number };
  let stops = s.stops ?? {};
  if ((s.v ?? 1) < 2) {
    stops = Object.fromEntries(Object.entries(stops).map(([id, t]) => [V2_STOPS[id] ?? id, t]));
  }
  if ((s.v ?? 1) < 3) {
    stops = Object.fromEntries(Object.entries(stops).map(([id, t]) => [V3_STOPS[id] ?? id, t]));
  }
  if ((s.v ?? 1) < 4) stops = renumber(stops, V4_STOPS);
  if ((s.v ?? 1) < 5) stops = renumber(stops, V5_STOPS);
  if ((s.v ?? 1) < 6) stops = renumber(stops, V6_STOPS);
  return {
    ...initialState,
    ...s,
    stops,
    v: 6,
    settings: { ...initialState.settings, ...(s.settings ?? {}) },
  };
}

function addXp(state: LearnerState, amount: number, now: number): LearnerState {
  const k = dayKey(now);
  return { ...state, xpByDay: { ...state.xpByDay, [k]: (state.xpByDay[k] ?? 0) + amount } };
}

/** Finishing a stop marks it done and puts its words and sentences into the Gym. */
export function completeStop(state: LearnerState, stopId: string, wordIds: string[], sentenceIds: string[], now: number): LearnerState {
  const words = { ...state.words };
  for (const w of wordIds) if (!words[w]) words[w] = review(undefined, 'good', now);
  const sentences = { ...state.sentences };
  for (const id of sentenceIds) if (!sentences[id]) sentences[id] = review(undefined, 'good', now);
  const first = !state.stops[stopId];
  const next = { ...state, stops: { ...state.stops, [stopId]: state.stops[stopId] ?? now }, words, sentences };
  return first ? addXp(next, XP.stop, now) : next;
}

export type ItemKind = 'word' | 'sentence';

export function rateItem(state: LearnerState, kind: ItemKind, id: string, rating: Rating, now: number): LearnerState {
  const key = kind === 'word' ? 'words' : 'sentences';
  const next = { ...state, [key]: { ...state[key], [id]: review(state[key][id], rating, now) } };
  return addXp(next, XP.gymItem, now);
}

export const xpToday = (s: LearnerState, now: number) => s.xpByDay[dayKey(now)] ?? 0;
export const xpTotal = (s: LearnerState) => Object.values(s.xpByDay).reduce((a, b) => a + b, 0);
export const streakDays = (s: LearnerState, now: number) =>
  streak(new Set(Object.keys(s.xpByDay).filter((k) => s.xpByDay[k] > 0)), now);

export type GymItem = { kind: ItemKind; id: string; strength: number };

/** Items for today's Gym: everything due, then the weakest, up to `max`. */
export function gymQueue(s: LearnerState, now: number, max = 10): GymItem[] {
  const all: (GymItem & { due: boolean })[] = [
    ...Object.entries(s.words).map(([id, m]) => ({ kind: 'word' as const, id, strength: strength(m, now), due: m.due <= now })),
    ...Object.entries(s.sentences).map(([id, m]) => ({ kind: 'sentence' as const, id, strength: strength(m, now), due: m.due <= now })),
  ];
  const due = all.filter((i) => i.due).sort((a, b) => a.strength - b.strength);
  const rest = all.filter((i) => !i.due).sort((a, b) => a.strength - b.strength);
  return [...due, ...rest].slice(0, max).map(({ kind, id, strength: st }) => ({ kind, id, strength: st }));
}

export const dueCount = (s: LearnerState, now: number) =>
  Object.values(s.words).filter((m) => m.due <= now).length + Object.values(s.sentences).filter((m) => m.due <= now).length;

/** The first stop, in course order, that isn't finished yet. */
export function nextStop<T extends { id: string }>(s: LearnerState, stops: T[]): T | undefined {
  return stops.find((st) => !s.stops[st.id]);
}
