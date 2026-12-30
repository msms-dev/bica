// A lesson: the whole sentence first, then each word in its place, then build it, say it and lock it in.
import { useEffect, useMemo, useState } from 'react';
import { feedback, setQuestionsLeft } from '../../audio/sfx.ts';
import { speak } from '../../audio/speak.ts';
import { prefetch, stopClipIds } from '../../audio/cache.ts';
import { EnglishLine, FamilyQuiz, IdeaPageView, IdeaVisual, Peeks, StepIntro, visualClips } from '../../components/ideas.tsx';
import { GRAMMAR_NAME } from '../../course/grammar.ts';
import { FormText } from '../../components/verbs.tsx';
import { conjQuestion, conjugate, englishFor, formClipId, PERSONS, TENSES, VERB_IDS, type ConjQuestion, type Tense } from '../../course/verbs.ts';

import { Pressable, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ALL_STOPS, sentenceById, shownWords, stopById, wordById, wordsOfStop } from '../../course/index.ts';
import { useStore } from '../../engine/store.tsx';
import { streakDays, XP } from '../../engine/learner.ts';
import { Button, Muted, Screen } from '../../components/ui.tsx';
import { Guarda, GuardaSays, LessonGuarda } from '../../components/Guarda.tsx';
import { Choice, StampLabel, PartTag, useFlagClip, PlayButtons, SentenceView, SpotPart, TileBuilder, WordCard, meaningOptions, quizzable } from '../../components/bica.tsx';
import type { Concept, Part, Stop } from '../../course/types.ts';
import { SayIt } from '../../components/SayIt.tsx';
import { PACK_NAMES, packSwaps } from '../../course/packs.ts';
import { colors, fonts, partColor, radius } from '../../theme/tokens.ts';
import Svg, { Path } from 'react-native-svg';
import { PunchHoles, Stamp, type Hole } from '../../components/journey.tsx';
import { PLACES, placeOfUnit, unitsOfPlace } from '../../course/places.ts';
import { Fact } from '../../components/Postcard.tsx';

type Step =
  | { kind: 'concept' }
  | { kind: 'idea'; page: number }
  | { kind: 'spot'; sentenceId: string }
  | { kind: 'family'; verbId: string }
  | { kind: 'sentence' }
  | { kind: 'word'; wordId: string; last: boolean }
  | { kind: 'build'; sentenceId: string }
  | { kind: 'say' }
  | { kind: 'lock'; wordId: string }
  | { kind: 'forms'; verbId: string; tense: Tense }
  | { kind: 'conj'; q: ConjQuestion }
  | { kind: 'done' };

const STEP_NAMES: Record<Step['kind'], string> = { concept: 'Idea', idea: 'Idea', spot: 'Spot it', family: 'Families', conj: 'Verb forms', forms: 'Verb forms', sentence: 'Sentence', word: 'Words', build: 'Build', say: 'Say', lock: 'Lock', done: 'Done' };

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

  const [salt] = useState(() => Math.floor(Math.random() * 1000));
  const steps: Step[] = useMemo(() => {
    const words: Step[] = stop.focus.map((w, i) => ({ kind: 'word' as const, wordId: w, last: i === stop.focus.length - 1 }));
    const builds: Step[] = stop.build.map((sid) => ({ kind: 'build' as const, sentenceId: sid }));
    const locks: Step[] = shuffleSteps(lockWords(stop, state.words).map((w) => ({ kind: 'lock' as const, wordId: w })), salt);
    const round = verbRound(stop, salt);
    // Show each verb's forms before asking about them.
    const tables: Step[] = [...new Set(round.map((q) => q.verbId))].map((v) => ({ kind: 'forms' as const, verbId: v, tense: round[0].tense }));
    const conjs: Step[] = [...tables, ...round.map((q) => ({ kind: 'conj' as const, q }))];
    if (stop.concept) {
      const c = stop.concept;
      const ideas: Step[] = (c.pages ?? []).map((_, n) => ({ kind: 'idea' as const, page: n }));
      const practice: Step[] =
        c.quiz?.kind === 'family'
          ? c.quiz.verbs.map((v) => ({ kind: 'family' as const, verbId: v }))
          : c.spot.map((sid) => ({ kind: 'spot' as const, sentenceId: sid }));
      return [{ kind: 'concept' }, ...ideas, { kind: 'sentence' }, ...words, ...shuffleSteps(practice, salt), ...locks, { kind: 'done' }];
    }
    const ideas: Step[] = (stop.ideas ?? []).map((_, n) => ({ kind: 'idea' as const, page: n }));
    return [...ideas, { kind: 'sentence' }, ...words, ...builds, { kind: 'say' }, ...conjs, ...locks, { kind: 'done' }];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stop, salt]);

  const [i, setI] = useState(0);
  const [score, setScore] = useState({ right: 0, total: 0 });
  /** Answers given so far, by step: going back shows them, read-only, so nothing is scored twice. */
  const [given, setGiven] = useState<Record<number, boolean>>({});
  const step = steps[i];
  const reviewing = QUESTION_KINDS.includes(step.kind) && given[i] !== undefined;
  const next = () => setI((n) => Math.min(n + 1, steps.length - 1));
  const back = () => setI((n) => Math.max(0, n - 1));
  const backToIdea = (() => {
    for (let k = i - 1; k >= 0; k--) if (!QUESTION_KINDS.includes(steps[k].kind)) return k;
    return -1;
  })();
  const finishIfLast = () => {
    if (steps[i + 1]?.kind === 'done') finishStop(stop.id, taughtWords(stop), gymSentences);
  };
  const answered = (ok: boolean) => {
    setGiven((g) => ({ ...g, [i]: ok }));
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
    finishIfLast();
    next();
  };
  const advance = () => {
    finishIfLast();
    next();
  };

  useEffect(() => {
    if (step.kind === 'done') feedback('done');
  }, [step.kind]);

  // The right-answer chime climbs so the stop's last question gets the top note.
  useEffect(() => {
    let left = 0;
    for (let k = i; k < steps.length; k++) if (QUESTION_KINDS.includes(steps[k].kind) && given[k] === undefined) left++;
    setQuestionsLeft(left);
  }, [i, steps, given]);
  useEffect(() => () => setQuestionsLeft(0), []);

  // Fetch this stop's clips now, so every Hear it plays straight away.
  useEffect(() => {
    const c = stop.concept;
    const visuals = [...(c ? [c.visual, ...(c.pages ?? []).map((p) => p.visual)] : []), ...(stop.ideas ?? []).map((p) => p.visual)].flatMap(visualClips);
    const families = c?.quiz?.kind === 'family' ? c.quiz.verbs.map((v) => formClipId(conjugate(v).forms.present[0]!.text)) : [];
    prefetch([...stopClipIds(stop, themed, (sid) => sentenceById[sid]?.tokens.map((t) => t.w) ?? []), ...visuals, ...families]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stop.id]);

  const chip = (k: Step['kind']) => (k === 'idea' ? 'concept' : k);
  const sameKind = steps.map((s, n) => ({ s, n })).filter(({ s }) => chip(s.kind) === chip(step.kind));
  const kindPos = sameKind.findIndex(({ n }) => n === i) + 1;
  const firstOfKind = kindPos === 1 && step.kind !== 'idea';
  const intro = introFor(stop, step.kind, sameKind.length);
  const place = placeOfUnit(stop.unit);
  const allDone = (stops: { id: string }[]) => stops.every((x) => state.stops[x.id]);
  const unitStops = ALL_STOPS.filter((x) => x.unit === stop.unit);
  // Was the unit, or the whole place, already finished before this stop? Then finishing it again isn't news.
  const [before] = useState(() => ({ unit: allDone(unitStops), place: unitsOfPlace(place).every((u) => allDone(u.stops)) }));
  const unitJustDone = step.kind === 'done' && !before.unit && allDone(unitStops);
  const placeJustDone = step.kind === 'done' && !before.place && unitsOfPlace(place).every((u) => allDone(u.stops));
  const nextPlace = PLACES[PLACES.indexOf(place) + 1];
  // A fact now and then: when a unit is finished, one about where you are.
  const fact = unitJustDone && !placeJustDone ? place.facts[(place.units.indexOf(stop.unit) + 1) % Math.max(1, place.facts.length)] : undefined;
  // One punch hole per step: punched once passed (red if that answer was wrong), yellow for where you are.
  const holes: Hole[] = steps
    .slice(0, -1)
    .map((_, n) => (n < i ? (given[n] === false ? 'wrong' : 'done') : n === i ? 'now' : 'todo'));
  const holeSize = holes.length > 16 ? 9 : holes.length > 12 ? 12 : 16;
  const stopIndex = ALL_STOPS.findIndex((s) => s.id === stop.id);
  const following = ALL_STOPS[stopIndex + 1];
  const pool = Object.keys(wordById);
  /** The anchor, or for building-block stops the first example that uses the word. */
  const homeSentence = (wordId: string) =>
    [anchor, ...(stop.concept?.spot ?? []), ...stop.swaps].map((x) => (typeof x === 'string' ? sentenceById[x] : x)).find((x) => x.tokens.some((t) => t.w === wordId)) ?? anchor;

  return (
    <StampLabel.Provider value={`${place.name} ${stop.id}`}>
    <Screen
      footer={
        (!QUESTION_KINDS.includes(step.kind) || reviewing) && step.kind !== 'done' ? (
          <View style={{ flexDirection: 'row', gap: 10 }}>
            {i > 0 ? <Button kind="secondary" label="Back" onPress={back} style={{ flex: 1 }} /> : null}
            <Button label={step.kind === 'say' ? 'Continue' : 'Next'} onPress={advance} style={{ flex: 2 }} />
          </View>
        ) : undefined
      }
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close lesson" onPress={() => router.back()} style={{ width: 36, height: 44, justifyContent: 'center' }}>
          <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={colors.muted} strokeWidth={2.5} strokeLinecap="round">
            <Path d="M6 6l12 12M18 6 6 18" />
          </Svg>
        </Pressable>
        {step.kind !== 'done' ? (
          <>
            <PunchHoles holes={holes} size={holeSize} style={{ flex: 1 }} />
            <LessonGuarda size={40} />
          </>
        ) : (
          <View style={{ flex: 1 }} />
        )}
      </View>
      {step.kind !== 'done' ? (
        <Text accessibilityLabel={`${STEP_NAMES[chip(step.kind)]}${sameKind.length > 1 ? `, ${kindPos} of ${sameKind.length}` : ''}`} style={{ fontFamily: fonts.cond, fontSize: 15, color: colors.muted }}>
          {place.name}, stop {stop.id}
        </Text>
      ) : null}
      {firstOfKind && intro ? <StepIntro text={intro} /> : null}
      {QUESTION_KINDS.includes(step.kind) && !reviewing && i > 0 ? (
        <View style={{ flexDirection: 'row', gap: 18 }}>
          <Pressable accessibilityRole="button" onPress={back} hitSlop={8} style={{ minHeight: 32, justifyContent: 'center' }}>
            <Text style={{ fontFamily: fonts.sansSemi, fontSize: 14, color: colors.accent }}>‹ Back</Text>
          </Pressable>
          {backToIdea >= 0 && backToIdea !== i - 1 ? (
            <Pressable accessibilityRole="button" onPress={() => setI(backToIdea)} hitSlop={8} style={{ minHeight: 32, justifyContent: 'center' }}>
              <Text style={{ fontFamily: fonts.sansSemi, fontSize: 14, color: colors.accent }}>Back to the explanation</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}
      {reviewing ? <Answered step={step} ok={given[i]} /> : null}

      {step.kind === 'concept' && stop.concept ? <ConceptCard stopId={stop.id} concept={stop.concept} pages={(stop.concept.pages?.length ?? 0) + 1} /> : null}

      {step.kind === 'idea' && stop.concept?.pages ? (
        <IdeaPageView stopId={stop.id} page={stop.concept.pages[step.page]} n={step.page + 2} of={stop.concept.pages.length + 1} />
      ) : null}
      {step.kind === 'idea' && !stop.concept && stop.ideas ? (
        <IdeaPageView stopId={stop.id} page={stop.ideas[step.page]} n={step.page + 1} of={stop.ideas.length} />
      ) : null}

      {!reviewing && step.kind === 'family' ? <FamilyQuiz key={step.verbId} verbId={step.verbId} onDone={answered} /> : null}

      {!reviewing && step.kind === 'spot' && stop.concept ? (
        <SpotPart key={step.sentenceId} sentence={sentenceById[step.sentenceId]} part={stop.concept.part} onDone={answered} />
      ) : null}

      {step.kind === 'sentence' ? (
        <>
          <View style={{ gap: 4 }}>
            <Text style={{ fontFamily: fonts.bold, fontSize: 17, color: colors.accent }}>{stop.title}</Text>
            <Text style={{ fontFamily: fonts.bold, fontSize: 26, color: colors.ink }}>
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
          {stop.peeks?.length ? <Peeks peeks={stop.peeks} /> : null}
          {stop.focus.length === 0 && swaps.length ? <Swaps ids={swaps} themed={themed} theme={pack} /> : null}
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

      {!reviewing && step.kind === 'build' ? (
        <TileBuilder key={step.sentenceId + i} sentence={sentenceById[step.sentenceId]} onDone={answered} />
      ) : null}

      {step.kind === 'say' ? <SayIt sentence={anchor.pt} english={anchor.en} clipId={anchor.id} /> : null}

      {step.kind === 'forms' ? <FormsTable verbId={step.verbId} tense={step.tense} /> : null}

      {!reviewing && step.kind === 'conj' ? (
        <Choice
          key={`conj${i}`}
          sub={`Verb forms, ${TENSES.find((t) => t.id === step.q.tense)!.name.toLowerCase()}: ${wordById[step.q.verbId].en}`}
          prompt=""
          header={<ConjPrompt q={step.q} />}
          options={step.q.options}
          answer={step.q.answer}
          reveal={<PlayButtons text={step.q.answer} clipId={formClipId(step.q.answer)} compact />}
          onDone={answered}
        />
      ) : null}

      {!reviewing && step.kind === 'lock' ? (
        <Choice
          key={step.wordId}
          sub="What does this mean?"
          prompt={wordById[step.wordId].pt}
          speakText={wordById[step.wordId].pt}
          options={meaningOptions(step.wordId, pool)}
          answer={wordById[step.wordId].en}
          onDone={answered}
        />
      ) : null}

      {step.kind === 'done' ? (
        <View style={{ alignItems: 'center', gap: 14, paddingTop: 20 }}>
          <Guarda size={130} mood="cheer" />
          <Text style={{ fontFamily: fonts.bold, fontSize: 32, color: colors.accent }}>Muito bem!</Text>
          <Text style={{ fontFamily: fonts.sansSemi, fontSize: 16, color: colors.inkSoft, textAlign: 'center' }}>{stop.title}</Text>
          <Stamp sub={`${place.name} ${stop.id}`} tilt={-5} />
          <View style={{ flexDirection: 'row', gap: 10, alignSelf: 'stretch' }}>
            <Stat label="XP" value={`+${XP.stop}`} color={colors.tramDark} />
            <Stat label="Right" value={score.total ? `${score.right}/${score.total}` : '–'} color={colors.good} />
            <Stat label="Streak" value={`${streakDays(state, now)} day${streakDays(state, now) === 1 ? '' : 's'}`} color={colors.warn} />
          </View>
          {fact ? (
            <View style={{ alignSelf: 'stretch' }}>
              <Fact text={fact.text} />
            </View>
          ) : null}
          {placeJustDone ? (
            <Text style={{ fontFamily: fonts.bold, fontSize: 17, color: colors.good, textAlign: 'center' }}>That's all of {place.called}. Validado!</Text>
          ) : null}
          <View style={{ backgroundColor: colors.surface, borderWidth: 2, borderColor: colors.border, borderRadius: radius.lg, padding: 14, alignSelf: 'stretch', gap: 4 }}>
            <Muted>Added to your Gym</Muted>
            <Text style={{ fontFamily: fonts.bold, fontSize: 17, color: colors.ink }}>
              {wordsOfStop(stop).filter(quizzable).map((w) => wordById[w].pt).join(', ')}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 10, alignSelf: 'stretch' }}>
            <Button kind="secondary" label="Done for now" onPress={() => router.back()} style={{ flex: 1, minHeight: 52 }} />
            {placeJustDone && nextPlace ? (
              <Button kind="go" label={`On to ${nextPlace.name}`} onPress={() => router.replace({ pathname: '/arrive/[id]', params: { id: nextPlace.id } })} style={{ flex: 1 }} />
            ) : following ? (
              <Button label="Next stop" onPress={() => router.replace({ pathname: '/stop/[id]', params: { id: following.id } })} style={{ flex: 1 }} />
            ) : null}
          </View>
        </View>
      ) : null}
    </Screen>
    </StampLabel.Provider>
  );
}

const QUESTION_KINDS: Step['kind'][] = ['spot', 'family', 'build', 'lock', 'conj'];

/** Little words that come up everywhere: Lock asks about at most one, and only when the stop is about it. */
const COMMON_LITTLE = new Set(['me', 'te', 'se', 'o', 'a', 'de', 'e', 'um', 'eu', 'nao', 'em', 'que', 'ser', 'bom', 'cafe']);

function shuffleSteps<T>(xs: T[], salt: number): T[] {
  const a = [...xs];
  let s = salt + 17;
  for (let k = a.length - 1; k > 0; k--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (k + 1));
    [a[k], a[j]] = [a[j], a[k]];
  }
  return a;
}

/**
 * Up to three words to lock in: the stop's new words first (ones you haven't met), at most one of the
 * very common little words, and none of those unless the stop itself teaches them.
 */
function lockWords(stop: Stop, known: Record<string, unknown>): string[] {
  const cands = wordsOfStop(stop).filter(quizzable);
  const fresh = cands.filter((w) => !known[w] && !COMMON_LITTLE.has(w));
  const rest = cands.filter((w) => !fresh.includes(w) && !COMMON_LITTLE.has(w));
  const little = cands.filter((w) => COMMON_LITTLE.has(w) && stop.focus.includes(w));
  const out = [...fresh, ...rest].slice(0, 3);
  if (out.length < 3 && little.length) out.push(little[0]);
  // Earlier words this stop builds on get a look in too.
  for (const w of stop.review ?? []) if (out.length < 5 && quizzable(w) && !out.includes(w)) out.push(w);
  return out.length ? out : cands.slice(0, 2);
}

const TENSE_OF_UNIT: Record<number, Tense> = { 8: 'goingTo', 9: 'past', 10: 'usedTo', 11: 'would' };

/** Two "who + verb = ?" questions for each verb a stop teaches, in the tense the unit is about. */
function verbRound(stop: Stop, salt: number): ConjQuestion[] {
  // Build-only stops and sayings are for putting things together, not new verb practice.
  if (!stop.focus.length) return [];
  const unit = ALL_STOPS.find((s) => s.id === stop.id)?.unit ?? 0;
  const tense = TENSE_OF_UNIT[unit] ?? 'present';
  const verbs = [...new Set([...stop.focus, ...stop.build.flatMap((b) => sentenceById[b].tokens.map((t) => t.w))])].filter(
    (w) => wordById[w]?.part === 'verb' && VERB_IDS.includes(w),
  );
  const out: ConjQuestion[] = [];
  for (const v of verbs.slice(0, 2)) {
    for (let k = 0; k < 2; k++) {
      const q = conjQuestion(v, [tense], salt + k * 3 + v.length);
      if (q && !out.some((o) => o.answer === q.answer)) out.push({ ...q, verbId: v });
    }
  }
  return out.slice(0, 3);
}

const taughtWords = (stop: Stop) => shownWords(stop).filter(quizzable);

/** One verb in one tense: every person, the ending in colour, the English beside it. */
function FormsTable({ verbId, tense }: { verbId: string; tense: Tense }) {
  const flag = useFlagClip();
  const v = conjugate(verbId);
  const t = TENSES.find((x) => x.id === tense)!;
  return (
    <View style={{ ...card, gap: 4 }}>
      <Text style={{ fontFamily: fonts.serif, fontSize: 24, color: colors.ink }}>
        {v.infinitive} <Text style={{ fontFamily: fonts.sans, fontSize: 14, color: colors.muted }}>  {wordById[verbId].en}, {t.name.toLowerCase()}</Text>
      </Text>
      {v.irregular ? <Text style={{ fontFamily: fonts.sansSemi, fontSize: 12, color: colors.bad }}>Irregular: learn these by heart</Text> : null}
      {v.forms[tense].map((f, p) =>
        f ? (
          <Pressable
            key={p}
            accessibilityRole="button"
            accessibilityLabel={`${PERSONS[p]} ${f.text}`}
            onPress={() => void speak(f.text, formClipId(f.text))}
            onLongPress={() => flag(formClipId(f.text), f.text)}
            style={{ flexDirection: 'row', alignItems: 'center', minHeight: 44, borderTopWidth: 1, borderTopColor: colors.surfaceInset }}
          >
            <Text style={{ width: 120, fontFamily: fonts.sansMedium, fontSize: 13, color: colors.muted }}>{v.impersonal ? 'it' : PERSONS[p]}</Text>
            <View style={{ flex: 1 }}>
              <FormText form={f} size={19} />
              <Text style={{ fontFamily: fonts.sans, fontSize: 12, color: colors.muted }}>{englishFor(verbId, tense, p)}</Text>
            </View>
          </Pressable>
        ) : null,
      )}
    </View>
  );
}

function ConjPrompt({ q }: { q: ConjQuestion }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
      <View style={{ backgroundColor: partColor.pronoun.fill, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 }}>
        <Text style={{ fontFamily: fonts.serif, fontSize: 24, color: partColor.pronoun.ink }}>{conjugate(q.verbId).impersonal ? 'it' : PERSONS[q.person]}</Text>
      </View>
      <Text style={{ fontFamily: fonts.sans, fontSize: 22, color: colors.muted }}>+</Text>
      <View style={{ backgroundColor: partColor.verb.fill, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 }}>
        <Text style={{ fontFamily: fonts.serif, fontSize: 24, color: partColor.verb.ink }}>{wordById[q.verbId].pt}</Text>
      </View>
    </View>
  );
}

/** A question you've already answered, shown again when you go back: your result and the right answer. */
function Answered({ step, ok }: { step: Step; ok: boolean }) {
  let body: React.ReactNode = null;
  if (step.kind === 'spot' || step.kind === 'build') {
    const s = sentenceById[step.sentenceId];
    body = (
      <>
        <SentenceView sentence={s} size={20} />
        <Muted>{s.en}</Muted>
      </>
    );
  } else if (step.kind === 'lock') {
    body = (
      <Text style={{ fontFamily: fonts.serif, fontSize: 24, color: colors.ink }}>
        {wordById[step.wordId].pt} <Text style={{ fontFamily: fonts.sans, fontSize: 16, color: colors.muted }}>= {wordById[step.wordId].en}</Text>
      </Text>
    );
  } else if (step.kind === 'family') {
    const v = conjugate(step.verbId);
    body = <Text style={{ fontFamily: fonts.serif, fontSize: 24, color: colors.ink }}>{v.infinitive} → -{v.group}</Text>;
  } else if (step.kind === 'conj') {
    body = (
      <>
        <ConjPrompt q={step.q} />
        <Text style={{ fontFamily: fonts.serif, fontSize: 24, color: colors.ink }}>= {step.q.answer}</Text>
      </>
    );
  }
  return (
    <View style={{ ...card, gap: 10 }}>
      <Text style={{ fontFamily: fonts.sansSemi, fontSize: 14, color: ok ? colors.good : colors.bad }}>
        {ok ? 'You got this one right ✓' : 'You missed this one. The answer:'}
      </Text>
      {body}
    </View>
  );
}

/** What the guarda-freio says the first time each kind of step comes up. */
function introFor(stop: Stop, kind: Step['kind'], count: number): string | null {
  const label = stop.concept ? partColor[stop.concept.part].label : '';
  const n = (one: string, many: string) => (count === 1 ? one : many.replace('#', String(count)));
  switch (kind) {
    case 'sentence':
      return stop.concept ? 'Now let’s see it in a real Portuguese sentence.' : null;
    case 'word':
      return n('Now the new word, in its place in the sentence.', 'Now # words from the sentence, one at a time, each in its place.');
    case 'spot':
      return n(`Your turn: find the ${label} in a new sentence.`, `Your turn: find the ${label} in # new sentences.`);
    case 'family':
      return `Your turn: put ${count} verbs into their families.`;
    case 'build':
      return n('Now build the sentence yourself from tiles.', 'Now build # sentences yourself from tiles.');
    case 'say':
      return 'Now say it out loud.';
    case 'forms':
      return 'Here are this verb’s forms. Tap one to hear it, then you’ll practise them.';
    case 'conj':
      return n('Now practise the verb: who + verb = ?', 'Now practise the verbs: # quick “who + verb = ?” questions.');
    case 'lock':
      return n('Last bit: one quick question to lock it in.', 'Last bit: # quick questions to lock it in.');
    default:
      return null;
  }
}

const PART_ORDER: Part[] = ['noun', 'verb', 'adjective', 'pronoun', 'little'];

/** A building block explained in English first: what this kind of word does, with examples, in its colour. */
function ConceptCard({ stopId, concept, pages }: { stopId: string; concept: Concept; pages: number }) {
  const c = partColor[concept.part];
  return (
    <>
      <View style={{ gap: 4 }}>
        <Text style={{ fontFamily: fonts.bold, fontSize: 17, color: colors.accent }}>
          Building block{pages > 1 ? `, idea 1 of ${pages}` : ''}
        </Text>
        <Text style={{ fontFamily: fonts.bold, fontSize: 28, lineHeight: 34, color: colors.ink }}>{concept.question}</Text>
      </View>
      <GuardaSays size={64}>
        <Text style={{ fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.ink }}>
          Every sentence is built from five kinds of word. Each has its own colour, and this one is{' '}
          <Text style={{ fontFamily: fonts.sansSemi, color: c.ink }}>{c.label}</Text>.
        </Text>
      </GuardaSays>
      <View style={{ ...card, borderColor: c.bar, borderWidth: 2 }}>
        <View style={{ alignSelf: 'flex-start', backgroundColor: c.fill, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 }}>
          <Text style={{ fontFamily: fonts.sansSemi, fontSize: 15, color: c.ink }}>
            {c.label}
            {GRAMMAR_NAME[concept.part] !== c.label ? <Text style={{ fontFamily: fonts.sans }}> · grammar name: {GRAMMAR_NAME[concept.part]}</Text> : null}
          </Text>
        </View>
        <Text style={{ fontFamily: fonts.sans, fontSize: 17, lineHeight: 25, color: colors.ink }}>{concept.what}</Text>
        {concept.english ? (
          <View style={{ backgroundColor: colors.surfaceInset, borderRadius: radius.md, padding: 12, gap: 8 }}>
            <Muted>In English</Muted>
            <EnglishLine text={concept.english} part={concept.part} />
            {concept.examples?.length ? (
              <Text style={{ fontFamily: fonts.sans, fontSize: 14, color: colors.muted }}>More: {concept.examples.join(' · ')}</Text>
            ) : null}
          </View>
        ) : null}
        {concept.visual ? <IdeaVisual visual={concept.visual} /> : null}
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
              <Text style={{ fontFamily: fonts.bold, fontSize: 14, color: right ? colors.warn : colors.accent }}>{l.speaker}</Text>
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
      <Text style={{ fontFamily: fonts.bold, fontSize: 16, color: colors.ink }}>Swap a word in</Text>
      <Muted>Tap to hear each one.</Muted>
      {ids.map((sid) => {
        const s = sentenceById[sid];
        const isThemed = themed.includes(sid) && theme && theme in PACK_NAMES;
        return (
          <View key={sid} style={{ gap: 6, paddingVertical: 6, borderTopWidth: 1, borderTopColor: colors.surfaceInset }}>
            {isThemed ? (
              <Text style={{ fontFamily: fonts.bold, fontSize: 14, color: colors.good }}>
                {PACK_NAMES[theme as keyof typeof PACK_NAMES]} words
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
    <View style={{ flex: 1, backgroundColor: colors.surface, borderWidth: 2, borderColor: colors.border, borderRadius: radius.lg, padding: 12, alignItems: 'center', gap: 2 }}>
      <Text style={{ fontFamily: fonts.condBold, fontSize: 22, color }}>{value}</Text>
      <Muted>{label}</Muted>
    </View>
  );
}

const card = { backgroundColor: colors.surface, borderWidth: 2, borderColor: colors.border, borderRadius: radius.lg, padding: 16, gap: 12 } as const;
