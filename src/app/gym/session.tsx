// A Gym workout: up to 10 drills from what you've learned. Right answers push a word further out,
// wrong ones bring it back soon.
import { useEffect, useMemo, useState } from 'react';
import { feedback, setQuestionsLeft } from '../../audio/sfx.ts';
import { prefetch } from '../../audio/cache.ts';
import { Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { SENTENCES, sentenceById, wordById } from '../../course/index.ts';
import { tokenOffsets } from '../../course/offsets.ts';
import { useStore } from '../../engine/store.tsx';
import { gymQueue, type GymItem } from '../../engine/learner.ts';
import { Button, Muted, Screen } from '../../components/ui.tsx';
import { SayIt } from '../../components/SayIt.tsx';
import { sayItAvailable } from '../../engine/features.ts';
import { PunchHoles } from '../../components/journey.tsx';
import { Guarda, LessonGuarda } from '../../components/Guarda.tsx';
import { shuffle, Choice, PlayButtons, SentenceView, TileBuilder, adjectiveForms, meaningOptions } from '../../components/bica.tsx';
import { colors, fonts, partColor, radius } from '../../theme/tokens.ts';
import { conjQuestion, conjugate, formClipId, PERSONS, reachedTenses, TENSES, type ConjQuestion, type Tense } from '../../course/verbs.ts';

type Drill =
  | { item: GymItem; kind: 'meaning' }
  | { item: GymItem; kind: 'gender' }
  | { item: GymItem; kind: 'listen' }
  | { item: GymItem; kind: 'build' }
  | { item: GymItem; kind: 'hear' }
  | { item: GymItem; kind: 'say' }
  | { item: GymItem; kind: 'agree'; token: number; forms: string[] }
  | { item: GymItem; kind: 'conj'; q: ConjQuestion };

/** The first describing word in a sentence whose ending can change, for "fix the ending". */
function agreeTarget(sentenceId: string): { token: number; forms: string[] } | null {
  const s = sentenceById[sentenceId];
  for (let i = 0; i < s.tokens.length; i++) {
    const forms = adjectiveForms(s.tokens[i].w);
    if (forms && forms.length > 2) return { token: i, forms };
  }
  return null;
}

function drillFor(item: GymItem, n: number, tenses: Tense[]): Drill {
  if (item.kind === 'sentence') {
    const agree = agreeTarget(item.id);
    const turn = n % 4;
    // Speaking practice, every other time a sentence would be "listen and tap", in Bica's own build.
    if (sayItAvailable && turn === 0 && Math.floor(n / 4) % 2 === 1) return { item, kind: 'say' };
    if (turn === 3 && agree) return { item, kind: 'agree', ...agree };
    if (turn === 2) return { item, kind: 'hear' };
    return { item, kind: turn === 1 ? 'build' : 'listen' };
  }
  const w = wordById[item.id];
  if (w?.part === 'verb' && n % 3 !== 0) {
    const seed = [...item.id].reduce((a, c) => a + c.charCodeAt(0), 0) + n * 7 + new Date().getDate();
    const q = conjQuestion(item.id, tenses, seed);
    if (q) return { item, kind: 'conj', q };
  }
  if (w?.gender && n % 2 === 0) return { item, kind: 'gender' };
  return { item, kind: 'meaning' };
}

/** Always the same length, whatever is missing, so the blank gives nothing away. */
const BLANK = '________';

/** The sentence as written, with one word replaced by a blank. */
function blankOut(sentenceId: string, token: number): string {
  const s = sentenceById[sentenceId];
  const span = tokenOffsets(s)[token];
  return `${s.pt.slice(0, span.start)}${BLANK}${s.pt.slice(span.end)}`;
}

/** Three English meanings to choose from for a sentence heard aloud. */
function hearOptions(sentenceId: string, learned: string[]): string[] {
  const right = sentenceById[sentenceId].en;
  const pool = [...learned, ...SENTENCES.map((x) => x.id)].map((id) => sentenceById[id]?.en).filter((en) => en && en !== right);
  const seed = [...sentenceId].reduce((a, c) => a + c.charCodeAt(0), 0);
  const others = [...new Set(pool)].sort((a, b) => ((a.length * 31 + seed) % 17) - ((b.length * 31 + seed) % 17)).slice(0, 2);
  const all = [right, ...others];
  return all.map((_, i) => all[(i + seed) % all.length]);
}

export default function GymSession() {
  const router = useRouter();
  const { state, now, rate } = useStore();
  // Fixed for the whole session, even as ratings change the queue.
  const drills = useMemo(() => {
    const tenses = reachedTenses(state.stops);
    const ds = gymQueue(state, now, 10).map((item, n) => drillFor(item, n, tenses));
    return shuffle(ds, Math.floor(now / 60000));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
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
  // The right-answer chime climbs so the session's last drill gets the top note.
  useEffect(() => setQuestionsLeft(Math.max(0, drills.length - i)), [i, drills.length]);
  useEffect(() => () => setQuestionsLeft(0), []);
  useEffect(() => {
    prefetch(
      drills.flatMap((d) =>
        d.kind === 'conj' ? [formClipId(d.q.answer)] : d.item.kind === 'sentence' ? [d.item.id, ...(sentenceById[d.item.id]?.tokens.map((t) => t.w) ?? [])] : [d.item.id],
      ),
    );
  }, [drills]);
  useEffect(() => {
    if (finished && drills.length) feedback('done');
  }, [finished, drills.length]);

  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Pressable accessibilityRole="button" accessibilityLabel="End practice" onPress={() => router.back()} style={{ width: 44, height: 44, justifyContent: 'center' }}>
          <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={colors.muted} strokeWidth={2} strokeLinecap="round">
            <Path d="M6 6l12 12M18 6 6 18" />
          </Svg>
        </Pressable>
        <PunchHoles
          holes={drills.map((_, n) => (n < i || finished ? 'done' : n === i ? 'now' : 'todo'))}
          size={drills.length > 16 ? 9 : drills.length > 12 ? 12 : 16}
          style={{ flex: 1 }}
        />
        {!finished ? <LessonGuarda size={40} /> : null}
      </View>

      {!finished && d ? (
        <>
          <Text style={{ fontFamily: fonts.cond, fontSize: 15, color: colors.muted }}>
            Gym, drill {i + 1} of {drills.length}
          </Text>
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
          {d.kind === 'conj' ? (
            <Choice
              key={i}
              sub={`Verb forms, ${TENSES.find((t) => t.id === d.q.tense)!.name.toLowerCase()}: ${wordById[d.item.id].en}`}
              prompt=""
              header={
                <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <View style={{ backgroundColor: partColor.pronoun.fill, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 }}>
                    <Text style={{ fontFamily: fonts.serif, fontSize: 24, color: partColor.pronoun.ink }}>{conjugate(d.item.id).impersonal ? 'it' : PERSONS[d.q.person]}</Text>
                  </View>
                  <Text style={{ fontFamily: fonts.sans, fontSize: 22, color: colors.muted }}>+</Text>
                  <View style={{ backgroundColor: partColor.verb.fill, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 }}>
                    <Text style={{ fontFamily: fonts.serif, fontSize: 24, color: partColor.verb.ink }}>{wordById[d.item.id].pt}</Text>
                  </View>
                </View>
              }
              options={d.q.options}
              answer={d.q.answer}
              reveal={<PlayButtons text={d.q.answer} clipId={formClipId(d.q.answer)} compact />}
              onDone={(ok) => answer(d, ok)}
            />
          ) : null}
          {d.kind === 'gender' ? (
            <Choice
              key={i}
              sub={`Gender sprint · ${wordById[d.item.id].en}`}
              prompt={`${BLANK} ${wordById[d.item.id].pt}`}
              speakText={wordById[d.item.id].pt}
              options={['o', 'a']}
              answer={wordById[d.item.id].gender === 'f' ? 'a' : 'o'}
              onDone={(ok) => answer(d, ok)}
            />
          ) : null}
          {d.kind === 'hear' ? (
            <Choice
              key={i}
              sub="Listen only · what does it mean?"
              prompt=""
              header={<PlayButtons text={sentenceById[d.item.id].pt} clipId={d.item.id} />}
              options={hearOptions(d.item.id, Object.keys(state.sentences))}
              answer={sentenceById[d.item.id].en}
              reveal={<SentenceView sentence={sentenceById[d.item.id]} gloss={false} size={18} />}
              onDone={(ok) => answer(d, ok)}
            />
          ) : null}
          {d.kind === 'agree' ? (
            <Choice
              key={i}
              sub={`Fix the ending · ${sentenceById[d.item.id].en}`}
              prompt=""
              header={
                <Text style={{ fontFamily: fonts.serif, fontSize: 24, lineHeight: 34, color: colors.ink }}>
                  {blankOut(d.item.id, d.token)}
                </Text>
              }
              options={shuffle(d.forms, i * 31 + 7)}
              answer={sentenceById[d.item.id].tokens[d.token].t ?? wordById[sentenceById[d.item.id].tokens[d.token].w].pt}
              reveal={<SentenceView sentence={sentenceById[d.item.id]} gloss={false} size={18} />}
              onDone={(ok) => answer(d, ok)}
            />
          ) : null}
          {d.kind === 'say' ? <SayDrill key={i} sentenceId={d.item.id} onDone={(ok) => answer(d, ok)} onSkip={() => setI((n) => n + 1)} /> : null}
          {d.kind === 'listen' || d.kind === 'build' ? (
            <TileBuilder key={i} sentence={sentenceById[d.item.id]} mode={d.kind === 'listen' ? 'listen' : 'english'} onDone={(ok) => answer(d, ok)} />
          ) : null}
        </>
      ) : (
        <View style={{ alignItems: 'center', gap: 14, paddingTop: 30 }}>
          <Guarda size={120} mood={drills.length ? 'cheer' : 'happy'} />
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

/** Say a sentence you've built before. Continue counts the last try; Skip moves on without marking it. */
function SayDrill({ sentenceId, onDone, onSkip }: { sentenceId: string; onDone: (ok: boolean) => void; onSkip: () => void }) {
  const [last, setLast] = useState<boolean | null>(null);
  const s = sentenceById[sentenceId];
  return (
    <View style={{ gap: 12 }}>
      <Text style={{ fontFamily: fonts.bold, fontSize: 24, color: colors.ink }}>Say this sentence</Text>
      <SayIt sentence={s.pt} english={s.en} clipId={s.id} onDone={setLast} />
      {last !== null ? <Button kind={last ? 'good' : 'primary'} label="Continue" onPress={() => onDone(last)} /> : null}
      <Button kind="ghost" label="Can't speak now: skip" onPress={onSkip} />
    </View>
  );
}
