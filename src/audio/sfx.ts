// Little sounds and vibrations: a bell ding for a right answer, a soft low note for a wrong one,
// the tram's "ding-ding" when you finish a stop, and a tiny click when you place a tile.
// Switched off with "Sounds and vibration" in Me.
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { createAudioPlayer, type AudioPlayer } from 'expo-audio';
import { ensureAudioMode } from './speak.ts';

export type Sfx = 'right' | 'wrong' | 'done' | 'tap';

const SOURCES: Record<Sfx, number> = {
  right: require('../../assets/sounds/right.mp3'),
  wrong: require('../../assets/sounds/wrong.mp3'),
  done: require('../../assets/sounds/done.mp3'),
  tap: require('../../assets/sounds/tap.mp3'),
};
const VOLUME: Record<Sfx, number> = { right: 0.45, wrong: 0.4, done: 0.55, tap: 0.25 };

let enabled = true;
const players: Partial<Record<Sfx, AudioPlayer>> = {};

/** Set from the learner's settings. */
export function setFeedbackEnabled(on: boolean) {
  enabled = on;
}

function sound(kind: Sfx) {
  try {
    void ensureAudioMode();
    let p = players[kind];
    if (!p) {
      p = createAudioPlayer(SOURCES[kind]);
      p.volume = VOLUME[kind];
      players[kind] = p;
    }
    p.seekTo(0).catch(() => {});
    p.play();
  } catch {
    // sound is a nicety; never break a lesson over it
  }
}

function buzz(kind: Sfx) {
  if (Platform.OS === 'web') return;
  const run =
    kind === 'right' || kind === 'done'
      ? Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
      : kind === 'wrong'
        ? Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
        : Haptics.selectionAsync();
  run.catch(() => {});
}

type Listener = (kind: Sfx) => void;
const listeners = new Set<Listener>();

/** Hear about answers as they happen (the Guarda-freio reacts to them). */
export function onFeedback(fn: Listener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function feedback(kind: Sfx) {
  for (const fn of listeners) fn(kind);
  if (!enabled) return;
  buzz(kind);
  sound(kind);
}

/** Right or wrong, from a quiz answer. */
export const answerFeedback = (correct: boolean) => feedback(correct ? 'right' : 'wrong');
