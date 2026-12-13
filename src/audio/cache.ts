// Keeps Bica's voice clips on the phone, so a tap plays straight away.
//
// The first time a clip is needed it's downloaded from R2 into the app's cache folder; after that it
// plays from the phone. Lessons fetch their clips in the background as soon as they open, so even
// the first tap is usually instant. On the web the browser does its own caching.
import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';
import { Directory, File, Paths } from 'expo-file-system';
import { AUDIO_VERSION, audioUrl } from '../content/audioConfig.ts';
import { CLIPS } from '../content/clips.ts';

const inflight = new Map<string, Promise<string>>();
const ready = new Map<string, string>();
let dir: Directory | null = null;

function folder(): Directory | null {
  if (Platform.OS === 'web') return null;
  if (dir) return dir;
  try {
    dir = new Directory(Paths.cache, `bica-audio-v${AUDIO_VERSION}`);
    if (!dir.exists) dir.create({ intermediates: true, idempotent: true });
    return dir;
  } catch {
    return null;
  }
}

/** Where a clip lives on the phone, if it's already there (no waiting). */
export function cachedUri(clipId: string): string | null {
  const path = CLIPS[clipId];
  if (!path) return null;
  const hit = ready.get(path);
  if (hit) return hit;
  const d = folder();
  if (!d) return audioUrl(path);
  try {
    const f = new File(d, path.replace(/\//g, '_'));
    if (f.exists) {
      ready.set(path, f.uri);
      return f.uri;
    }
  } catch {
    // fall through to a download
  }
  return null;
}

/** The clip on the phone, downloading it first if needed. Falls back to streaming from R2. */
export function localClip(clipId: string): Promise<string | null> {
  const path = CLIPS[clipId];
  if (!path) return Promise.resolve(null);
  const hit = cachedUri(clipId);
  if (hit) return Promise.resolve(hit);
  const running = inflight.get(path);
  if (running) return running;
  const d = folder()!;
  const job = File.downloadFileAsync(audioUrl(path), new File(d, path.replace(/\//g, '_')), { idempotent: true })
    .then((f) => {
      ready.set(path, f.uri);
      return f.uri;
    })
    .catch(() => audioUrl(path))
    .finally(() => inflight.delete(path));
  inflight.set(path, job);
  return job;
}

/** Fetch clips in the background, a few at a time. Already-cached ones are skipped. */
export function prefetch(clipIds: (string | undefined)[]) {
  const todo = [...new Set(clipIds.filter((id): id is string => !!id && !!CLIPS[id] && !cachedUri(id)))];
  let next = 0;
  const worker = async () => {
    while (next < todo.length) {
      const id = todo[next++];
      await localClip(id);
    }
  };
  for (let n = 0; n < Math.min(3, todo.length); n++) void worker();
}

// Which clip is being fetched right now, so its button can show that it's loading.
let loading: string | null = null;
const listeners = new Set<() => void>();
export function setLoadingClip(id: string | null) {
  if (loading === id) return;
  loading = id;
  listeners.forEach((l) => l());
}
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export function useClipLoading(clipId?: string): boolean {
  return useSyncExternalStore(
    subscribe,
    () => !!clipId && loading === clipId,
    () => false,
  );
}

/** Every clip a stop can play: its sentences and its words. */
export function stopClipIds(stop: {
  anchor: string;
  swaps: string[];
  build: string[];
  focus: string[];
  lines?: { sentence: string }[];
  concept?: { spot: string[] };
}, extra: string[] = [], wordsOf: (sentenceId: string) => string[] = () => []): string[] {
  const sentences = [stop.anchor, ...stop.swaps, ...stop.build, ...(stop.lines ?? []).map((l) => l.sentence), ...(stop.concept?.spot ?? []), ...extra];
  return [...sentences, ...stop.focus, ...sentences.flatMap(wordsOf)];
}
