// Plays Portuguese audio and lights up each word as it is spoken.
//
// When a clip has been made with the Bica voice and uploaded to R2, it is listed in CLIPS and
// played from there, with word start times from TIMINGS. Until then, the phone's own European
// Portuguese voice reads the text and reports each word as it reaches it.
import { Platform } from 'react-native';
import * as Speech from 'expo-speech';
import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import { CLIPS } from '../content/clips.ts';
import { TIMINGS } from '../content/timings.ts';
import { sentenceById } from '../course/index.ts';
import { tokenAtChar, tokenAtTime, tokenOffsets } from '../course/offsets.ts';
import { setSpoken } from './spoken.ts';
import { cachedUri, localClip, prefetch, setLoadingClip } from './cache.ts';

let current: AudioPlayer | null = null;
let mode: Promise<void> | null = null;
/** Bumped on every new request, so a slow download can't start playing over a newer tap. */
let request = 0;

// iPhones mute app audio when the side switch is on silent unless the app opts out. A language
// app should always be heard, so ask once, and wait for it before the first sound (otherwise the
// very first tap can be silent).
export function ensureAudioMode(): Promise<void> {
  if (!mode) {
    mode = setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'duckOthers' }).catch(() => {
      mode = null;
    });
  }
  return mode;
}

function stop() {
  request++;
  setLoadingClip(null);
  Speech.stop();
  if (current) {
    try {
      current.pause();
      current.remove();
    } catch {
      // already released
    }
    current = null;
  }
  setSpoken(null);
}

/**
 * Says `text` aloud. `clipId` is the word or sentence id; `slowRate` (e.g. 0.75) slows playback.
 */
export async function speak(text: string, clipId?: string, slowRate?: number) {
  stop();
  const mine = request;
  const rate = slowRate ?? 1;
  const sentence = clipId ? sentenceById[clipId] : undefined;
  const path = clipId ? CLIPS[clipId] : undefined;

  if (path && clipId) {
    let uri = cachedUri(clipId);
    if (!uri) {
      setLoadingClip(clipId);
      uri = await localClip(clipId);
      if (mine === request) setLoadingClip(null);
    }
    await ensureAudioMode();
    if (mine !== request || !uri) return;
    const player = createAudioPlayer(uri, { updateInterval: 50 });
    current = player;
    const timed = sentence ? TIMINGS[sentence.id] : undefined;
    const spans = sentence ? tokenOffsets(sentence) : null;
    player.addListener('playbackStatusUpdate', (status) => {
      if (current !== player) return;
      if (status.didJustFinish) {
        setSpoken(null);
        return;
      }
      if (!sentence || !spans || !status.playing) return;
      // Real word timings when the clip has them; otherwise spread the words over the clip by length.
      const starts =
        timed ?? (status.duration > 0 ? spans.map((sp) => (sp.start / sentence.pt.length) * status.duration * 1000) : null);
      if (starts) setSpoken({ sentenceId: sentence.id, index: tokenAtTime(starts, status.currentTime * 1000) });
    });
    player.setPlaybackRate(rate, 'high');
    player.play();
    return;
  }

  await ensureAudioMode();
  if (mine !== request) return;
  // Phone voice: 1 is normal speed. Bica's recorded clips are slow (0.7), so the stand-in is slowed to match.
  const base = Platform.OS === 'ios' ? 0.42 : 0.75;
  const spans = sentence ? tokenOffsets(sentence) : null;
  const clear = () => setSpoken(null);
  Speech.speak(sentence ? sentence.pt : text, {
    language: 'pt-PT',
    rate: base * rate,
    onBoundary: spans
      ? (ev: { charIndex: number }) => setSpoken({ sentenceId: sentence!.id, index: tokenAtChar(spans, ev.charIndex) })
      : undefined,
    onDone: clear,
    onStopped: clear,
    onError: clear,
  });
}

/**
 * Says several short things one after another, such as all the forms of a verb in one tense.
 * Uses the recorded clips when every item has one; otherwise the phone voice reads them all.
 */
export async function speakAll(items: { text: string; clipId: string }[], slowRate?: number) {
  stop();
  const mine = request;
  if (!items.length) return;
  await ensureAudioMode();
  if (mine !== request) return;
  const rate = slowRate ?? 1;
  if (!items.every((it) => CLIPS[it.clipId])) {
    const base = Platform.OS === 'ios' ? 0.42 : 0.75;
    Speech.speak(items.map((it) => it.text).join(', '), { language: 'pt-PT', rate: base * rate });
    return;
  }
  prefetch(items.map((it) => it.clipId));
  const playFrom = async (n: number) => {
    if (n >= items.length || mine !== request) return;
    const uri = await localClip(items[n].clipId);
    if (mine !== request || !uri) return;
    const player = createAudioPlayer(uri);
    current = player;
    player.addListener('playbackStatusUpdate', (status) => {
      if (current !== player || !status.didJustFinish) return;
      try {
        player.remove();
      } catch {
        // already released
      }
      current = null;
      setTimeout(() => {
        if (current === null) void playFrom(n + 1);
      }, 250);
    });
    player.setPlaybackRate(rate, 'high');
    player.play();
  };
  void playFrom(0);
}

export const stopSpeaking = stop;
