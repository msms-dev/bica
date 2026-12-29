// Route: the Guarda-freio and your progress at the top, the next stop's card, then the tram line
// for the unit you're on. Tap any stop on the line to see what it teaches and start it.
import { useEffect, useRef, useState } from 'react';
import { Pressable, Text, View, type ScrollViewInstance } from 'react-native';
import { useRouter } from 'expo-router';
import { ALL_STOPS, UNITS, sentenceById, stopById, unitById } from '../../course/index.ts';
import { prefetch, stopClipIds } from '../../audio/cache.ts';
import { useStore } from '../../engine/store.tsx';
import { dueCount, nextStop, streakDays, xpToday } from '../../engine/learner.ts';
import { Muted, Screen } from '../../components/ui.tsx';
import { FlameIcon, GymIcon } from '../../components/icons.tsx';
import { TramLine } from '../../components/TramLine.tsx';
import { StopCard } from '../../components/StopCard.tsx';
import { GuardaSays, type Mood } from '../../components/Guarda.tsx';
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
  const prev = unitById[unitId - 1];
  const following = unitById[unitId + 1];
  const due = dueCount(state, now);
  const today = xpToday(state, now);
  const goal = state.settings.dailyGoal;
  const streak = streakDays(state, now);
  const doneCount = ALL_STOPS.filter((s) => state.stops[s.id]).length;
  const unitDone = unit.stops.filter((s) => state.stops[s.id]).length;
  const picked = selected && selected !== next?.id ? stopById[selected] : null;

  let mood: Mood = 'idle';
  let says: string;
  if (doneCount === 0) {
    says = 'Olá! I’m your guarda-freio, your tram driver. First stop: the building blocks of every sentence.';
  } else if (!next) {
    mood = 'cheer';
    says = 'Fim da linha! You’ve reached the end of the line. The Gym keeps it all fresh.';
  } else if (today >= goal) {
    mood = 'happy';
    says = `Muito bem! Today’s goal is done. Fancy one more stop?`;
  } else if (due > 0) {
    says = `${greeting(now)}! ${due} ${due === 1 ? 'thing is' : 'things are'} ready in the Gym, and stop ${next.id} is next.`;
  } else if (streak > 0 && today === 0) {
    mood = 'sleepy';
    says = `${greeting(now)}! One stop today keeps your ${streak}-day streak going.`;
  } else {
    says = `${greeting(now)}! Next stop: ${next.title}.`;
  }

  return (
    <Screen grid scrollRef={scroller} footer={picked ? <StopCard stop={picked} isNext={false} onClose={() => setSelected(null)} /> : undefined}>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginBottom: -6 }}>
        {due > 0 ? (
          <Pressable onPress={() => router.navigate('/gym')} accessibilityRole="button" accessibilityLabel={`Gym, ${due} ready`} style={[pill, { backgroundColor: colors.warnTint, borderColor: colors.warnTint }]}>
            <GymIcon color={colors.warn} size={18} />
            <Text style={[pillText, { color: colors.warn }]}>{due}</Text>
          </Pressable>
        ) : null}
        <View style={[pill, { paddingHorizontal: 12, paddingVertical: 7, gap: 6 }]} accessibilityLabel={`Daily streak, ${streak} day${streak === 1 ? '' : 's'}`}>
          <FlameIcon color={colors.warn} size={20} />
          <Text style={{ fontFamily: fonts.sansSemi, fontSize: 18, color: colors.warn }}>{streak}</Text>
          <Text style={{ fontFamily: fonts.sansMedium, fontSize: 13, color: colors.inkSoft }}>Daily streak</Text>
        </View>
      </View>

      <GuardaSays mood={mood} size={88}>
        {says}
      </GuardaSays>

      {next ? <StopCard stop={next} isNext /> : null}

      {prev ? (
        <Pressable onPress={() => router.push({ pathname: '/unit/[id]', params: { id: String(prev.id) } })} style={sideBar}>
          <Text style={{ color: colors.good, fontFamily: fonts.sansSemi }}>✓</Text>
          <Text style={{ fontFamily: fonts.sansMedium, fontSize: 13, color: colors.muted, flex: 1 }} numberOfLines={1}>
            Unit {prev.id} · {prev.title}
          </Text>
        </Pressable>
      ) : null}

      <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 8, paddingTop: 4 }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: fonts.sansSemi, fontSize: 11, letterSpacing: 0.6, color: colors.accent }}>
            UNIT {unit.id} · {unit.section.toUpperCase()}
          </Text>
          <Text style={{ fontFamily: fonts.serif, fontSize: 20, color: colors.ink }}>{unit.title}</Text>
        </View>
        <Muted>
          {unitDone} of {unit.stops.length} stops
        </Muted>
      </View>
      <Muted>Tap a stop to see what it teaches.</Muted>
      <TramLine unit={unit} selected={picked ? picked.id : null} onSelect={(id) => {
          // The current stop's card is at the top: scroll up to it rather than open a second one.
          if (id === next?.id) {
            setSelected(null);
            scroller.current?.scrollTo({ y: 0, animated: true });
          } else setSelected((cur) => (cur === id ? null : id));
        }} />

      {following ? (
        <Pressable onPress={() => router.push({ pathname: '/unit/[id]', params: { id: String(following.id) } })} style={[sideBar, { borderStyle: 'dashed' }]}>
          <Text style={{ fontFamily: fonts.sansMedium, fontSize: 13, color: colors.muted, flex: 1 }} numberOfLines={1}>
            Next line · Unit {following.id} · {following.title}
          </Text>
        </Pressable>
      ) : null}
    </Screen>
  );
}

const pill = { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 4, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5 };
const pillText = { fontFamily: fonts.sansSemi, fontSize: 13 };
const sideBar = {
  flexDirection: 'row' as const,
  alignItems: 'center' as const,
  gap: 8,
  minHeight: 44,
  paddingHorizontal: 14,
  borderRadius: radius.md,
  borderWidth: 1,
  borderColor: colors.border,
  backgroundColor: colors.surface,
};
