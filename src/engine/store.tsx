// Loads and saves the learner's progress on the phone, and shares it with every screen.
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Rating } from './srs.ts';
import { setFeedbackEnabled } from '../audio/sfx.ts';
import { completeStop, initialState, migrate, rateItem, type ItemKind, type LearnerState, type Settings } from './learner.ts';

const KEY = 'bica/state/v1';

type Ctx = {
  state: LearnerState;
  ready: boolean;
  now: number;
  finishStop: (stopId: string, wordIds: string[], sentenceIds: string[]) => void;
  rate: (kind: ItemKind, id: string, rating: Rating) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  resetAll: () => void;
};

const StoreContext = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LearnerState>(initialState);
  const [ready, setReady] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) setState(migrate(JSON.parse(raw)));
      })
      .catch(() => {})
      .finally(() => setReady(true));
    const tick = setInterval(() => setNow(Date.now()), 60 * 1000);
    return () => clearInterval(tick);
  }, []);

  useEffect(() => {
    setFeedbackEnabled(state.settings.feedback);
  }, [state.settings.feedback]);

  useEffect(() => {
    if (!ready) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
    }, 300);
  }, [state, ready]);

  const finishStop = useCallback((stopId: string, wordIds: string[], sentenceIds: string[]) => {
    const t = Date.now();
    setNow(t);
    setState((s) => completeStop(s, stopId, wordIds, sentenceIds, t));
  }, []);

  const rate = useCallback((kind: ItemKind, id: string, rating: Rating) => {
    const t = Date.now();
    setNow(t);
    setState((s) => rateItem(s, kind, id, rating, t));
  }, []);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setState((s) => ({ ...s, settings: { ...s.settings, ...patch } }));
  }, []);

  const resetAll = useCallback(() => setState({ ...initialState, settings: state.settings }), [state.settings]);

  const value = useMemo(
    () => ({ state, ready, now, finishStop, rate, updateSettings, resetAll }),
    [state, ready, now, finishStop, rate, updateSettings, resetAll],
  );
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Ctx {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
