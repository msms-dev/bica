// Route: the unit you're on, drawn as a tram track up a hillside in the place you're in. The
// guarda-freio waits at your next stop, and its ticket sits at the bottom. Tap any stop for its ticket.
import { useCallback, useEffect, useRef, useState } from 'react';
import { Text, View, type ScrollViewInstance } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ALL_STOPS, UNITS, sentenceById, stopById, unitById } from '../../course/index.ts';
import { placeOfUnit } from '../../course/places.ts';
import { prefetch, stopClipIds } from '../../audio/cache.ts';
import { useStore } from '../../engine/store.tsx';
import { nextStop, streakDays, xpToday } from '../../engine/learner.ts';
import { Screen } from '../../components/ui.tsx';
import { RouteTop, type TopLook } from '../../components/RouteTop.tsx';
import { RouteScene } from '../../components/RouteScene.tsx';
import { StopSwiper } from '../../components/StopSwiper.tsx';
import type { Mood } from '../../components/Guarda.tsx';
import { colors, fonts, radius } from '../../theme/tokens.ts';

const greeting = (now: number) => {
  const h = new Date(now).getHours();
  return h < 12 ? 'Bom dia' : h < 20 ? 'Boa tarde' : 'Boa noite';
};

export default function RouteScreen() {
  const router = useRouter();
  const { state, now, ready } = useStore();
  const [selected, setSelected] = useState<string | null>(null);
  const scroller = useRef<ScrollViewInstance>(null);
  const next = nextStop(state, ALL_STOPS);

  // Get the next stop's voice clips onto the phone ahead of time.
  const nextId = next?.id;
  useEffect(() => {
    const st = nextId ? stopById[nextId] : null;
    if (st) prefetch(stopClipIds(st, [], (sid) => sentenceById[sid]?.tokens.map((t) => t.w) ?? []));
  }, [nextId]);

  // First open: the welcome tour.
  const needsTour = ready && !state.settings.tourSeen;
  useEffect(() => {
    if (needsTour) router.push('/tour');
  }, [needsTour, router]);

  const unitId = next?.unit ?? Math.max(...UNITS.filter((u) => u.stops.length).map((u) => u.id));
  const unit = unitById[unitId];
  const following = unitById[unitId + 1];
  const place = placeOfUnit(unit.id);
  const today = xpToday(state, now);
  const streak = streakDays(state, now);
  const doneCount = ALL_STOPS.filter((s) => state.stops[s.id]).length;
  const picked = selected && selected !== next?.id ? stopById[selected] : null;

  // The guarda-freio only speaks when he has something to say.
  let mood: Mood = 'idle';
  let says: string | null = null;
  if (doneCount === 0) {
    says = 'Olá! I’m your guarda-freio. Tap the yellow stop to start the journey.';
  } else if (!next) {
    mood = 'cheer';
    says = 'Fim da linha! You’ve reached the end of the line. The Gym keeps it all fresh.';
  } else if (today >= state.settings.dailyGoal) {
    mood = 'happy';
  } else if (streak > 0 && today === 0) {
    mood = 'sleepy';
    says = `${greeting(now)}! One stop today keeps your ${streak}-day streak going.`;
  }

  // Start the view with the yellow stop in sight.
  const [sceneTop, setSceneTop] = useState(0);
  const focusedFor = useRef<string | null>(null);
  const focus = useCallback(
    (y: number) => {
      // Once for each next stop, so it doesn't jump while you're scrolling around.
      const key = `${unitId}:${nextId ?? 'end'}`;
      if (focusedFor.current === key) return;
      focusedFor.current = key;
      requestAnimationFrame(() => scroller.current?.scrollTo({ y: Math.max(0, sceneTop + y - 240), animated: false }));
    },
    [sceneTop, unitId, nextId],
  );

  // The ticket shows the picked stop, or the next one; swipe it for the others in this unit.
  const shown = picked?.id ?? next?.id ?? null;
  const footer = shown ? (
    <StopSwiper
      unit={unit}
      stopId={shown}
      nextId={next?.id ?? null}
      onChange={(id) => setSelected(id === next?.id ? null : id)}
      onClose={picked ? () => setSelected(null) : undefined}
    />
  ) : undefined;

  // Comparing looks for the top: /?top=sky|glass|sign (sky by default).
  const { top } = useLocalSearchParams<{ top?: string }>();
  const look: TopLook = top === 'glass' || top === 'sign' ? top : 'sky';
  const header = <RouteTop look={look} unitId={unit.id} place={place.name} title={unit.title} streak={streak} onOpenMap={() => router.navigate('/map')} />;

  return (
    <Screen grid scrollRef={scroller} footer={footer} header={header} floatHeader={look === 'glass'}>
      {says ? (
        <View style={{ alignSelf: 'flex-start', maxWidth: '86%', backgroundColor: colors.surface, borderRadius: radius.lg, borderBottomWidth: 3, borderColor: colors.ledge, paddingHorizontal: 14, paddingVertical: 10 }}>
          <Text style={{ fontFamily: fonts.sansMedium, fontSize: 15, lineHeight: 21, color: colors.ink }}>{says}</Text>
        </View>
      ) : null}

      <View onLayout={(e) => setSceneTop(e.nativeEvent.layout.y)} style={{ marginBottom: -32 }}>
      <RouteScene
        unit={unit}
        onNextY={sceneTop ? focus : undefined}
        mood={mood}
        selected={picked ? picked.id : null}
        onSelect={(id) => setSelected((cur) => (id === next?.id || cur === id ? null : id))}
        onEnd={following ? () => router.push({ pathname: '/unit/[id]', params: { id: String(following.id) } }) : undefined}
      />
      </View>
    </Screen>
  );
}

