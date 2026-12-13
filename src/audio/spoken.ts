// Which word is being spoken right now, shared with every SentenceView.
import { useSyncExternalStore } from 'react';

type Spoken = { sentenceId: string; index: number } | null;

let current: Spoken = null;
const listeners = new Set<() => void>();

export function setSpoken(next: Spoken) {
  if (current?.sentenceId === next?.sentenceId && current?.index === next?.index) return;
  current = next;
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** The index of the word being spoken in this sentence, or -1. */
export function useSpokenWord(sentenceId: string): number {
  return useSyncExternalStore(
    subscribe,
    () => (current?.sentenceId === sentenceId ? current.index : -1),
    () => -1,
  );
}
