// A lesson: the whole sentence first, then each word in its place, then build it, say it and lock it in.
import { useEffect, useMemo, useState } from 'react';
import { feedback } from '../../audio/sfx.ts';
import { Pressable, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ALL_STOPS, sentenceById, stopById, wordById, wordsOfStop } from '../../course/index.ts';
import { useStore } from '../../engine/store.tsx';
import { streakDays, XP } from '../../engine/learner.ts';
import { Button, Muted, Screen } from '../../components/ui.tsx';
import { Choice, PartTag, PlayButtons, SentenceView, SpotPart, TileBuilder, WordCard, meaningOptions, quizzable } from '../../components/bica.tsx';
import { GuardaSays } from '../../components/Guarda.tsx';
import type { Concept, Part } from '../../course/types.ts';
import { SayIt } from '../../components/SayIt.tsx';
import { PACK_NAMES, packSwaps } from '../../course/packs.ts';
import { colors, fonts, partColor, radius } from '../../theme/tokens.ts';
import Svg, { Path } from 'react-native-svg';

type Step =
  | { kind: 'concept' }
  | { kind: 'spot'; sentenceId: string }
  | { kind: 'sentence' }
  | { kind: 'word'; wordId: string; last: boolean }
  | { kind: 'build'; sentenceId: string }
  | { kind: 'say' }
  | { kind: 'lock'; wordId: string }
  | { kind: 'done' };

const STEP_NAMES: Record<Step['kind'], string> = { concept: 'Idea', spot: 'Spot it', sentence: 'Sentence', word: 'Words', build: 'Build', say: 'Say', lock: 'Lock', done: 'Done' };

export default function StopScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { state, now, finishStop } = useStore();
  const stop = stopById[id] ?? ALL_STOPS[0];
  const anchor = sentenceById[stop.anchor];
  const pack = state.settings.pack;
  const themed = packSwaps(stop.id, pack);
  const swaps = [...stop.swaps, ...themed];
  const gymSentences = [stop.anchor, ...stop.build, ...themed];

  const steps: Step[] = useMemo(() => {
    const words: Step[] = stop.focus.map((w, i) => ({ kind: 'word' as const, wordId: w, last: i === stop.focus.length - 1 }));
    const builds: Step[] = stop.build.map((sid) => ({ kind: 'build' as const, sentenceId: sid }));
    const locks: Step[] = wordsOfStop(stop)
      .filter(quizzable)
      .slice(0, 3)
      .map((w) => ({ kind: 'lock' as const, wordId: w }));
    if (stop.concept) {
      const spots: Step[] = stop.concept.spot.map((sid) => ({ kind: 'spot' as const, sentenceId: sid }));
      return [{ kind: 'concept' }, { kind: 'sentence' }, ...words, ...spots, ...locks, { kind: 'done' }];
    }
    return [{ kind: 'sentence' }, ...words, ...builds, { kind: 'say' }, ...locks, { kind: 'done' }];
  }, [stop]);

  const [i, setI] = useState(0);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const step = steps[i];
  const next = () => setI((n) => Math.min(n + 1, steps.length - 1));
  const answered = (ok: boolean) => {
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
    if (steps[i + 1]?.kind === 'done') {
      finishStop(stop.id, wordsOfStop(stop).filter(quizzable), gymSentences);
    }
    next();
  };
  const advance = () => {
    if (steps[i + 1]?.kind === 'done') finishStop(stop.id, wordsOfStop(stop).filter(quizzable), gymSentences);
    next();
  };

  useEffect(() => {
    if (step.kind === 'done') feedback('done');
  }, [step.kind]);

  const kinds = [...new Set(steps.map((s) => s.kind))].filter((k) => k !== 'done');
  const progress = i / (steps.length - 1);
  const stopIndex = ALL_STOPS.findIndex((s) => s.id === stop.id);
  const following = ALL_STOPS[stopIndex + 1];
  const pool = Object.keys(wordById);
  /** The anchor, or for building-block stops the first example that uses the word. */
  const homeSentence = (wordId: string) =>
    [anchor, ...(stop.concept?.spot ?? []).map((sid) => sentenceById[sid])].find((x) => x.tokens.some((t) => t.w === wordId)) ?? anchor;

  return (
    <Screen
      footer={
        step.kind === 'concept' || step.kind === 'sentence' || step.kind === 'word' || step.kind === 'say' ? (
          <Button label={step.kind === 'say' ? 'Continue' : 'Next'} onPress={advance} />
        ) : undefined
      }
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close lesson" onPress={() => router.back()} style={{ width: 44, height: 44, justifyContent: 'center' }}>
          <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={colors.muted} strokeWidth={2} strokeLinecap="round">
            <Path d="M6 6l12 12M18 6 6 18" />
          </Svg>
        </Pressable>
        <View style={{ flex: 1, height: 10, borderRadius: 5, backgroundColor: colors.surfaceInset, overflow: 'hidden' }}>
          <View style={{ width: `${progress * 100}%`, height: 10, borderRadius: 5, backgroundColor: colors.tram }} />
        </View>
      </View>
      {step.kind !== 'done' ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {kinds.map((k) => {
            const on = k === step.kind;
            return (
              <View key={k} style={{ borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4, backgroundColor: on ? colors.accent : 'transparent', borderWidth: 1, borderColor: on ? colors.accent : colors.border }}>
                <Text style={{ fontFamily: fonts.sansSemi, fontSize: 12, color: on ? colors.onAccent : colors.muted }}>{STEP_NAMES[k]}</Text>
              </View>
            );
          })}
        </View>
      ) : null}

      {step.kind === 'concept' && stop.concept ? <ConceptCard stopId={stop.id} concept={stop.concept} /> : null}

      {step.kind === 'spot' && stop.concept ? (
        <SpotPart key={step.sentenceId} sentence={sentenceById[step.sentenceId]} part={stop.concept.part} onDone={answered} />
      ) : null}

      {step.kind === 'sentence' ? (
        <>
          <View style={{ gap: 4 }}>
            <Text style={{ fontFamily: fonts.sansSemi, fontSize: 12, letterSpacing: 0.6, color: colors.accent }}>
              STOP {stop.id} · {stop.title.toUpperCase()}
            </Text>
            <Text style={{ fontFamily: fonts.serif, fontSize: 24, color: colors.ink }}>
              {stop.lines
                ? stop.lines[0].speaker
                  ? 'The conversation'
                  : 'Read it through'
                : stop.concept
                  ? `Now see it in a sentence`
                  : stop.adds === 'sounds'
                    ? 'Listen first'
                    : 'First, the whole sentence'}
            </Text>
          </View>
          {stop.lines ? (
            <Conversation lines={stop.lines} />
          ) : (
            <View style={card}>
              <SentenceView
                sentence={anchor}
                size={24}
                highlight={stop.concept ? anchor.tokens.map((t, n) => (wordById[t.w].part === stop.concept!.part ? n : -1)).filter((n) => n >= 0) : undefined}
              />
              <Text style={{ fontFamily: fonts.sans, fontSize: 16, color: colors.muted }}>{anchor.en}</Text>
              {anchor.formal ? <Muted>Polite form, for o senhor / a senhora.</Muted> : null}
              <PlayButtons text={anchor.pt} clipId={anchor.id} />
            </View>
          )}
          <View style={{ backgroundColor: colors.accentTint, borderRadius: radius.md, padding: 14, gap: 8 }}>
            {stop.points.map((p, n) => (
              <Text key={n} style={{ fontFamily: fonts.sans, fontSize: 15, lineHeight: 22, color: colors.ink }}>
                {p}
              </Text>
            ))}
          </View>
          {stop.focus.length === 0 && swaps.length ? <Swaps ids={swaps} themed={themed} theme={pack} /> : null}
          {stop.focus.length ? <Muted>Next, each word in its place.</Muted> : null}
        </>
      ) : null}

      {step.kind === 'word' ? (
        <>
          {(() => {
            const home = homeSentence(step.wordId);
            return (
              <>
                <View style={card}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Muted>Where it sits</Muted>
                    <PartTag part={wordById[step.wordId].part} />
                  </View>
                  <SentenceView sentence={home} highlight={home.tokens.findIndex((t) => t.w === step.wordId)} size={19} />
                  {home.id !== anchor.id ? <Muted>{home.en}</Muted> : null}
                </View>
                <WordCard wordId={step.wordId} form={home.tokens.find((t) => t.w === step.wordId)?.t} />
              </>
            );
          })()}
          {step.last && swaps.length ? <Swaps ids={swaps} themed={themed} theme={pack} /> : null}
        </>
      ) : null}

      {step.kind === 'build' ? (
        <TileBuilder key={step.sentenceId + i} sentence={sentenceById[step.sentenceId]} onDone={answered} />
      ) : null}

      {step.kind === 'say' ? <SayIt sentence={anchor.pt} english={anchor.en} /> : null}

      {step.kind === 'lock' ? (
        <Choice
          key={step.wordId}
          sub="Lock it in · what does this mean?"
          prompt={wordById[step.wordId].pt}
          speakText={wordById[step.wordId].pt}
          options={meaningOptions(step.wordId, pool)}
          answer={wordById[step.wordId].en}
          onDone={answered}
        />
      ) : null}

      {step.kind === 'done' ? (
        <View style={{ alignItems: 'center', gap: 14, paddingTop: 20 }}>
          <Svg width={160} height={84} viewBox="0 0 160 84">
            <Path d="M8 78H152" stroke={colors.border} strokeWidth={3} strokeLinecap="round" />
            <Path d="M80 2v12" stroke={colors.accent} strokeWidth={2.5} />
            <Path d="M36 14h88a10 10 0 0 1 10 10v36a10 10 0 0 1-10 10H36a10 10 0 0 1-10-10V24a10 10 0 0 1 10-10z" fill={colors.tram} />
            <Path d="M26 50h108v8H26z" fill={colors.bg} />
            <Path d="M36 22h20v20H36zM62 22h20v20H62zM88 22h20v20H88zM114 22h12v20h-12z" fill={colors.accent} />
            <Path d="M50 72a6 6 0 1 0 0.01 0M110 72a6 6 0 1 0 0.01 0" fill={colors.ink} />
          </Svg>
          <Text style={{ fontFamily: fonts.serif, fontSize: 32, color: colors.accent }}>Muito bem!</Text>
          <Muted>Stop {stop.id} reached · {stop.title}</Muted>
          <View style={{ flexDirection: 'row', gap: 10, alignSelf: 'stretch' }}>
            <Stat label="XP" value={`+${XP.stop}`} color={colors.tramDark} />
            <Stat label="Right" value={score.total ? `${score.right}/${score.total}` : '–'} color={colors.good} />
            <Stat label="Streak" value={`${streakDays(state, now)} day${streakDays(state, now) === 1 ? '' : 's'}`} color={colors.warn} />
          </View>
          <View style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: 14, alignSelf: 'stretch', gap: 4 }}>
            <Muted>Added to your Gym</Muted>
            <Text style={{ fontFamily: fonts.serif, fontSize: 17, color: colors.ink }}>
              {wordsOfStop(stop).filter(quizzable).map((w) => wordById[w].pt).join(' · ')}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 10, alignSelf: 'stretch' }}>
            <Button kind="secondary" label="Done for now" onPress={() => router.back()} style={{ flex: 1, minHeight: 52 }} />
            {following ? (
              <Button label="Next stop" onPress={() => router.replace({ pathname: '/stop/[id]', params: { id: following.id } })} style={{ flex: 1 }} />
            ) : null}
          </View>
        </View>
      ) : null}
    </Screen>
  );
}

const PART_ORDER: Part[] = ['noun', 'verb', 'adjective', 'pronoun', 'little'];

/** A building block explained in English first: what this kind of word does, with examples, in its colour. */
function ConceptCard({ stopId, concept }: { stopId: string; concept: Concept }) {
  const c = partColor[concept.part];
  const pieces = concept.english.split(/(\[[^\]]+\])/).filter(Boolean);
  return (
    <>
      <View style={{ gap: 4 }}>
        <Text style={{ fontFamily: fonts.sansSemi, fontSize: 12, letterSpacing: 0.6, color: colors.accent }}>STOP {stopId} · BUILDING BLOCK</Text>
        <Text style={{ fontFamily: fonts.serif, fontSize: 26, color: colors.ink }}>{concept.question}</Text>
      </View>
      <GuardaSays size={64}>
        <Text style={{ fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.ink }}>
          Every sentence is built from five kinds of word. Each has its own colour, and this one is{' '}
          <Text style={{ fontFamily: fonts.sansSemi, color: c.ink }}>{c.label}</Text>.
        </Text>
      </GuardaSays>
      <View style={{ ...card, borderColor: c.bar, borderWidth: 2 }}>
        <View style={{ alignSelf: 'flex-start', backgroundColor: c.fill, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 }}>
          <Text style={{ fontFamily: fonts.sansSemi, fontSize: 15, color: c.ink }}>{c.label}</Text>
        </View>
        <Text style={{ fontFamily: fonts.sans, fontSize: 17, lineHeight: 25, color: colors.ink }}>{concept.what}</Text>
        <View style={{ backgroundColor: colors.surfaceInset, borderRadius: radius.md, padding: 12, gap: 6 }}>
          <Muted>In English</Muted>
          <Text style={{ fontFamily: fonts.serif, fontSize: 20, lineHeight: 32, color: colors.ink }}>
            {pieces.map((p, n) =>
              p.startsWith('[') ? (
                <Text key={n} style={{ backgroundColor: c.fill, color: c.ink }}>
                  {' '}
                  {p.slice(1, -1)}{' '}
                </Text>
              ) : (
                <Text key={n}>{p}</Text>
              ),
            )}
          </Text>
          <Text style={{ fontFamily: fonts.sans, fontSize: 14, color: colors.muted }}>More: {concept.examples.join(' · ')}</Text>
        </View>
      </View>
      <View style={{ gap: 8 }}>
        <Muted>The five kinds of word</Muted>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {PART_ORDER.map((p) => (
            <View key={p} style={{ opacity: p === concept.part ? 1 : 0.45, transform: [{ scale: p === concept.part ? 1.08 : 1 }] }}>
              <PartTag part={p} />
            </View>
          ))}
        </View>
      </View>
    </>
  );
}

/** A conversation or short text: each line in colour with its speaker and its own play buttons. */
function Conversation({ lines }: { lines: { speaker: string; sentence: string }[] }) {
  const speakers = [...new Set(lines.map((l) => l.speaker).filter(Boolean))];
  return (
    <View style={card}>
      {lines.map((l, n) => {
        const s = sentenceById[l.sentence];
        const right = speakers.length > 1 && l.speaker === speakers[1];
        return (
          <View key={n} style={{ gap: 6, paddingVertical: 6, borderTopWidth: n ? 1 : 0, borderTopColor: colors.surfaceInset, alignItems: right ? 'flex-end' : 'flex-start' }}>
            {l.speaker ? (
              <Text style={{ fontFamily: fonts.sansSemi, fontSize: 11, letterSpacing: 0.6, color: right ? colors.warn : colors.accent }}>{l.speaker.toUpperCase()}</Text>
            ) : null}
            <SentenceView sentence={s} gloss={false} size={18} />
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, alignSelf: 'stretch', justifyContent: 'space-between' }}>
              <Muted style={{ flex: 1 }}>{s.en}</Muted>
              <PlayButtons text={s.pt} clipId={s.id} compact />
            </View>
          </View>
        );
      })}
    </View>
  );
}

function Swaps({ ids, themed = [], theme }: { ids: string[]; themed?: string[]; theme?: string }) {
  return (
    <View style={card}>
      <Muted>Swap it in · tap to hear</Muted>
      {ids.map((sid) => {
        const s = sentenceById[sid];
        const isThemed = themed.includes(sid) && theme && theme in PACK_NAMES;
        return (
          <View key={sid} style={{ gap: 6, paddingVertical: 6, borderTopWidth: 1, borderTopColor: colors.surfaceInset }}>
            {isThemed ? (
              <Text style={{ fontFamily: fonts.sansSemi, fontSize: 11, letterSpacing: 0.6, color: colors.good }}>
                {PACK_NAMES[theme as keyof typeof PACK_NAMES].toUpperCase()} WORDS
              </Text>
            ) : null}
            <SentenceView sentence={s} gloss={false} size={17} />
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <Muted style={{ flex: 1 }}>{s.en}</Muted>
              <PlayButtons text={s.pt} clipId={s.id} compact />
            </View>
          </View>
        );
      })}
    </View>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <View style={{ flex: 1, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: 12, alignItems: 'center', gap: 2 }}>
      <Muted>{label}</Muted>
      <Text style={{ fontFamily: fonts.sansSemi, fontSize: 18, color }}>{value}</Text>
    </View>
  );
}

const card = { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, padding: 16, gap: 12 } as const;
