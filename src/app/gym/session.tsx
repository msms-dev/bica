// A Gym workout: up to 10 drills from what you've learned. Right answers push a word further out,
// wrong ones bring it back soon.
import { useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { sentenceById, wordById } from '../../course/index.ts';
import { useStore } from '../../engine/store.tsx';
import { gymQueue, type GymItem } from '../../engine/learner.ts';
import { Button, Muted, Screen } from '../../components/ui.tsx';
import { Choice, TileBuilder, meaningOptions } from '../../components/bica.tsx';
import { colors, fonts, radius } from '../../theme/tokens.ts';

type Drill =
  | { item: GymItem; kind: 'meaning' }
  | { item: GymItem; kind: 'gender' }
  | { item: GymItem; kind: 'listen' }
  | { item: GymItem; kind: 'build' };

function drillFor(item: GymItem, n: number): Drill {
  if (item.kind === 'sentence') return { item, kind: n % 2 ? 'build' : 'listen' };
  const w = wordById[item.id];
  if (w?.gender && n % 2 === 0) return { item, kind: 'gender' };
  return { item, kind: 'meaning' };
}

export default function GymSession() {
  const router = useRouter();
  const { state, now, rate } = useStore();
  // Fixed for the whole session, even as ratings change the queue.
  const drills = useMemo(() => gymQueue(state, now, 10).map(drillFor), []); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [right, setRight] = useState(0);
  const pool = Object.keys(state.words).length >= 4 ? Object.keys(state.words) : Object.keys(wordById);

  const answer = (d: Drill, ok: boolean) => {
    rate(d.item.kind, d.item.id, ok ? 'good' : 'again');
    if (ok) setRight((r) => r + 1);
    setI((n) => n + 1);
  };

  const d = drills[i];
  const finished = i >= drills.length;

  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Pressable accessibilityRole="button" accessibilityLabel="End workout" onPress={() => router.back()} style={{ width: 44, height: 44, justifyContent: 'center' }}>
          <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={colors.muted} strokeWidth={2} strokeLinecap="round">
            <Path d="M6 6l12 12M18 6 6 18" />
          </Svg>
        </Pressable>
        <View style={{ flex: 1, height: 10, borderRadius: 5, backgroundColor: colors.surfaceInset, overflow: 'hidden' }}>
          <View style={{ width: `${drills.length ? (i / drills.length) * 100 : 100}%`, height: 10, borderRadius: 5, backgroundColor: colors.warn }} />
        </View>
      </View>

      {!finished && d ? (
        <>
          <View style={{ alignSelf: 'flex-start', backgroundColor: colors.warnTint, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 }}>
            <Text style={{ fontFamily: fonts.sansSemi, fontSize: 12, color: colors.warn }}>
              Gym · drill {i + 1} of {drills.length}
            </Text>
          </View>
          {d.kind === 'meaning' ? (
            <Choice
              key={i}
              sub="What does this mean?"
              prompt={wordById[d.item.id].pt}
              speakText={wordById[d.item.id].pt}
              options={meaningOptions(d.item.id, pool)}
              answer={wordById[d.item.id].en}
              onDone={(ok) => answer(d, ok)}
            />
          ) : null}
          {d.kind === 'gender' ? (
            <Choice
              key={i}
              sub={`Gender sprint · ${wordById[d.item.id].en}`}
              prompt={`___ ${wordById[d.item.id].pt}`}
              speakText={wordById[d.item.id].pt}
              options={['o', 'a']}
              answer={wordById[d.item.id].gender === 'f' ? 'a' : 'o'}
              onDone={(ok) => answer(d, ok)}
            />
          ) : null}
          {d.kind === 'listen' || d.kind === 'build' ? (
            <TileBuilder key={i} sentence={sentenceById[d.item.id]} mode={d.kind === 'listen' ? 'listen' : 'english'} onDone={(ok) => answer(d, ok)} />
          ) : null}
        </>
      ) : (
        <View style={{ alignItems: 'center', gap: 14, paddingTop: 30 }}>
          <Text style={{ fontFamily: fonts.serif, fontSize: 32, color: colors.accent }}>{drills.length ? 'Treino feito!' : 'All caught up'}</Text>
          <Muted>{drills.length ? `${right} of ${drills.length} right · +${drills.length * 2} XP` : 'Nothing to practise right now.'}</Muted>
          <View style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: 14, alignSelf: 'stretch' }}>
            <Muted>Words you got wrong come back in 10 minutes. The rest come back in a few days.</Muted>
          </View>
          <Button label="Done" onPress={() => router.back()} style={{ alignSelf: 'stretch' }} />
        </View>
      )}
    </Screen>
  );
}
