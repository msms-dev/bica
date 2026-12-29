// Little sounds and vibrations: a bell ding for a right answer, a soft low note for a wrong one,
// the tram's "ding-ding" when you finish a stop, and a tiny click when you place a tile.
// Switched off with "Sounds and vibration" in Me.
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { createAudioPlayer, type AudioPlayer } from 'expo-audio';
import { ensureAudioMode } from './speak.ts';

export type Sfx = 'right' | 'wrong' | 'done' | 'tap';
type Clip = Sfx | 'right1' | 'right2' | 'right3' | 'right4' | 'right5';

// Right answers in a row climb a semitone each, up to six steps; a wrong answer or a finish starts again.
const LADDER: Clip[] = ['right', 'right1', 'right2', 'right3', 'right4', 'right5'];
let inARow = 0;

const SOURCES: Record<Clip, number> = {
  right: require('../../assets/sounds/right0.mp3'),
  right1: require('../../assets/sounds/right1.mp3'),
  right2: require('../../assets/sounds/right2.mp3'),
  right3: require('../../assets/sounds/right3.mp3'),
  right4: require('../../assets/sounds/right4.mp3'),
  right5: require('../../assets/sounds/right5.mp3'),
  wrong: require('../../assets/sounds/wrong.mp3'),
  done: require('../../assets/sounds/done.mp3'),
  tap: require('../../assets/sounds/tap.mp3'),
};
const VOLUME: Record<Clip, number> = { right: 0.45, right1: 0.45, right2: 0.45, right3: 0.45, right4: 0.45, right5: 0.45, wrong: 0.4, done: 0.55, tap: 0.25 };

let enabled = true;
const players: Partial<Record<Clip, AudioPlayer>> = {};

/** Set from the learner's settings. */
export function setFeedbackEnabled(on: boolean) {
  enabled = on;
}

function sound(kind: Clip) {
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
  let clip: Clip = kind;
  if (kind === 'right') {
    clip = LADDER[Math.min(inARow, LADDER.length - 1)];
    inARow++;
  } else if (kind === 'wrong' || kind === 'done') inARow = 0;
  if (!enabled) return;
  buzz(kind);
  sound(clip);
}

/** Right or wrong, from a quiz answer. */
export const answerFeedback = (correct: boolean) => feedback(correct ? 'right' : 'wrong');
