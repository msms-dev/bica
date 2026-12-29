// Little sounds and vibrations: a chime for a right answer (climbing a scale through a stop), a soft
// low note for a wrong one, the tram's "ding-ding" when you finish a stop, a tiny click when you place
// a tile, and the guarda-freio's own bell when you tap him.
// Switched off with "Sounds and vibration" in Me.
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { createAudioPlayer, type AudioPlayer } from 'expo-audio';
import { ensureAudioMode } from './speak.ts';

export type Sfx = 'right' | 'wrong' | 'done' | 'tap';
type Clip = Sfx | `right${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9}` | 'bell';

// Right answers climb a major scale, ten notes from G5 to B6. The screen says how many questions are
// left (setQuestionsLeft), and the notes are lined up so the LAST question always gets the top note:
// a stop with 7 questions plays notes 4 to 10, one with 5 plays notes 6 to 10. Elsewhere (no count
// given) right answers in a row climb from the bottom; a wrong answer or a finish starts again.
const LADDER: Clip[] = ['right', 'right1', 'right2', 'right3', 'right4', 'right5', 'right6', 'right7', 'right8', 'right9'];
let inARow = 0;
let questionsLeft = 0;

/** How many questions are left on this screen, counting the one showing now. 0 when it isn't a quiz. */
export function setQuestionsLeft(n: number) {
  questionsLeft = n;
}

const SOURCES: Record<Clip, number> = {
  right: require('../../assets/sounds/right0.mp3'),
  right1: require('../../assets/sounds/right1.mp3'),
  right2: require('../../assets/sounds/right2.mp3'),
  right3: require('../../assets/sounds/right3.mp3'),
  right4: require('../../assets/sounds/right4.mp3'),
  right5: require('../../assets/sounds/right5.mp3'),
  right6: require('../../assets/sounds/right6.mp3'),
  right7: require('../../assets/sounds/right7.mp3'),
  right8: require('../../assets/sounds/right8.mp3'),
  right9: require('../../assets/sounds/right9.mp3'),
  bell: require('../../assets/sounds/bell.mp3'),
  wrong: require('../../assets/sounds/wrong.mp3'),
  done: require('../../assets/sounds/done.mp3'),
  tap: require('../../assets/sounds/tap.mp3'),
};
const VOLUME: Partial<Record<Clip, number>> = { wrong: 0.4, done: 0.55, tap: 0.25, bell: 0.4 };

let enabled = true;
const players: Partial<Record<Clip, AudioPlayer>> = {};

function player(kind: Clip): AudioPlayer {
  let p = players[kind];
  if (!p) {
    p = createAudioPlayer(SOURCES[kind]);
    p.volume = VOLUME[kind] ?? 0.45;
    players[kind] = p;
  }
  return p;
}

/** Set from the learner's settings. Also loads every sound, so the first one isn't lost while loading. */
export function setFeedbackEnabled(on: boolean) {
  enabled = on;
  if (on) {
    try {
      for (const k of Object.keys(SOURCES) as Clip[]) player(k);
    } catch {
      // sounds are a nicety
    }
  }
}

function sound(kind: Clip) {
  try {
    void ensureAudioMode();
    const p = player(kind);
    // A player that has played to the end stays there: rewind first, THEN play. Playing before the
    // rewind lands plays nothing, which is why a repeated note (or the finish) was sometimes silent.
    p.pause();
    p.seekTo(0).then(
      () => p.play(),
      () => p.play(),
    );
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
    const step = questionsLeft > 0 ? LADDER.length - questionsLeft : inARow;
    clip = LADDER[Math.max(0, Math.min(step, LADDER.length - 1))];
    inARow++;
  } else if (kind === 'wrong' || kind === 'done') inARow = 0;
  if (kind === 'done') questionsLeft = 0;
  if (!enabled) return;
  buzz(kind);
  sound(clip);
}

/** The guarda-freio's own bell, when he is tapped: not an answer, so it leaves the scale alone. */
export function guardaBell() {
  if (!enabled) return;
  buzz('tap');
  sound('bell');
}

/** Right or wrong, from a quiz answer. */
export const answerFeedback = (correct: boolean) => feedback(correct ? 'right' : 'wrong');
