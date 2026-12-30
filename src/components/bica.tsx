// Bica's learning components: coloured sentences, word cards, audio buttons, tile building and quick questions.
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, Animated, Easing, Pressable, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { GuardaSays } from './Guarda.tsx';
import { useRouter } from 'expo-router';
import { speak } from '../audio/speak.ts';
import { useSpokenWord } from '../audio/spoken.ts';
import { answerFeedback, feedback } from '../audio/sfx.ts';
import { useClipLoading } from '../audio/cache.ts';
import { CLIPS } from '../content/clips.ts';
import { grammarOf } from '../course/grammar.ts';
import { useStore } from '../engine/store.tsx';
import { tokenText, wordById, type Sentence } from '../course/index.ts';
import type { Part } from '../course/types.ts';
import { tokenOffsets } from '../course/offsets.ts';
import { colors, fonts, partColor, radius } from '../theme/tokens.ts';
import { SpeakerIcon } from './icons.tsx';
import { Button, Muted } from './ui.tsx';
import { Stamp } from './journey.tsx';

const partOf = (wordId: string): Part => wordById[wordId]?.part ?? 'little';

/** What a right answer's Validado stamp says, e.g. "Porto 9.3". The lesson screen sets it. */
export const StampLabel = createContext<string | undefined>(undefined);

/**
 * The panel after an answer: green with the Validado stamp when it's right, red "Not quite" when it isn't,
 * then Continue.
 */
export function Verdict({ ok, children, onContinue, title }: { ok: boolean; children?: React.ReactNode; onContinue: () => void; title?: string }) {
  const stamp = useContext(StampLabel);
  return (
    <View style={{ backgroundColor: ok ? colors.goodTint : colors.badTint, borderRadius: radius.lg, padding: 16, gap: 12, marginHorizontal: -4 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <View style={{ flex: 1, gap: 4 }}>
          <Text accessibilityLiveRegion="polite" style={{ fontFamily: fonts.bold, fontSize: 22, color: ok ? colors.goodInk : colors.badInk }}>
            {title ?? (ok ? 'Muito bem!' : 'Not quite')}
          </Text>
          {children}
        </View>
        {ok ? <Stamp sub={stamp} tilt={-8} /> : null}
      </View>
      <Button kind={ok ? 'good' : 'bad'} label={ok ? 'Continue' : 'Got it'} onPress={onContinue} />
    </View>
  );
}

/** The Portuguese of a sentence written out from its tokens (with hyphens), without punctuation. */
export const tokensOf = (s: Sentence) => s.tokens.map((t) => tokenText(t));

/** A word's part of speech as a small coloured tag. */
export function PartTag({ part, style }: { part: Part | 'sentence' | 'sounds'; style?: StyleProp<ViewStyle> }) {
  if (part === 'sentence' || part === 'sounds') {
    return (
      <View style={[{ flexDirection: 'row', gap: 2, alignItems: 'center' }, style]}>
        {(['little', 'noun', 'verb', 'adjective'] as Part[]).map((p) => (
          <View key={p} style={{ width: 6, height: 14, borderRadius: 2, backgroundColor: partColor[p].bar }} />
        ))}
        <Text style={{ fontFamily: fonts.sansMedium, fontSize: 11, color: colors.muted, marginLeft: 4 }}>
          {part === 'sounds' ? 'sounds' : 'whole sentence'}
        </Text>
      </View>
    );
  }
  const c = partColor[part];
  return (
    <View style={[{ backgroundColor: c.fill, borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2, alignSelf: 'flex-start' }, style]}>
      <Text style={{ fontFamily: fonts.sansSemi, fontSize: 11, color: c.ink }}>{c.label}</Text>
    </View>
  );
}

/**
 * A sentence as coloured bricks. `highlight` is a token index: that word stays coloured and
 * outlined, the others go grey. `gloss` shows the English under each word.
 */
export function SentenceView({
  sentence,
  highlight,
  gloss = true,
  size = 22,
  onPressWord,
}: {
  sentence: Sentence;
  /** A token index, or several (every verb in the sentence, say). */
  highlight?: number | number[];
  gloss?: boolean;
  size?: number;
  onPressWord?: (index: number) => void;
}) {
  const spoken = useSpokenWord(sentence.id);
  // Each word exactly as written in the sentence, capitals and all.
  const spans = useMemo(() => tokenOffsets(sentence), [sentence]);
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, rowGap: 10 }}>
      {sentence.tokens.map((t, i) => {
        const c = partColor[partOf(t.w)];
        const saying = spoken === i;
        const lit = highlight === undefined ? false : Array.isArray(highlight) ? highlight.includes(i) : highlight === i;
        const dim = highlight !== undefined && !lit && !saying;
        const on = lit || saying;
        // Punctuation written straight after this word (a full stop, comma or ?), shown beside its brick.
        // A full stop at the very end isn't shown (? and ! are).
        const raw = sentence.pt.slice(spans[i].end, spans[i + 1]?.start ?? sentence.pt.length).replace(/[^.,?!;:]/g, '');
        const after = i === spans.length - 1 ? raw.replace(/\./g, '') : raw;
        return (
          <View key={i} style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
          <Pressable
            disabled={!onPressWord}
            onPress={() => onPressWord?.(i)}
            accessibilityRole={onPressWord ? 'button' : undefined}
            style={{ alignItems: 'center', gap: 4 }}
          >
            <View
              style={{
                backgroundColor: dim ? colors.surfaceInset : c.fill,
                borderRadius: 8,
                paddingHorizontal: 9,
                paddingVertical: 5,
                borderWidth: on ? 3 : 0,
                borderColor: colors.tram,
                transform: [{ scale: saying ? 1.08 : 1 }],
              }}
            >
              <Text style={{ fontFamily: fonts.serif, fontSize: size, color: dim ? '#8A8F9C' : c.ink }}>
                {t.hyphen ? '-' : ''}
                {sentence.pt.slice(spans[i].start, spans[i].end)}
              </Text>
            </View>
            {gloss ? (
              <Text style={{ fontFamily: fonts.sansMedium, fontSize: 11, color: dim ? '#8A8F9C' : c.ink }}>{t.gloss}</Text>
            ) : null}
          </Pressable>
          {after ? (
            <Text style={{ fontFamily: fonts.serif, fontSize: size, color: colors.inkSoft, paddingTop: 5, marginLeft: 2 }}>{after}</Text>
          ) : null}
          </View>
        );
      })}
    </View>
  );
}

/** Hear it and Slow buttons for a piece of Portuguese. */
/**
 * Long-press any Hear it (or a verb form) to flag a recorded clip that sounds wrong. The list is in
 * Me → Sounds to fix, ready to send to the Mac for re-recording. Long-press again to unflag.
 */
/** Portuguese text as shown: no full stop at the end (a final ? or ! stays). */
export const noFullStop = (t: string) => t.replace(/(?<!\.)\.\s*$/, '');

export function useFlagClip() {
  const { state, updateSettings } = useStore();
  const list = state.settings.flaggedClips;
  return useCallback(
    (clipId: string | undefined, text: string) => {
      if (!clipId || !CLIPS[clipId]) return;
      const flagged = list ?? [];
      const on = flagged.some((f) => f.id === clipId);
      updateSettings({ flaggedClips: on ? flagged.filter((f) => f.id !== clipId) : [...flagged, { id: clipId, text }] });
      feedback('tap');
      Alert.alert(
        on ? 'Taken off the list' : 'Sound flagged',
        on ? `“${text}” is no longer marked to re-record.` : `“${text}” is on your list to re-record (Me → Sounds to fix). Long-press again to take it off.`,
      );
    },
    [list, updateSettings],
  );
}

export function PlayButtons({ text, clipId, compact }: { text: string; clipId?: string; compact?: boolean }) {
  const { state } = useStore();
  const loading = useClipLoading(clipId);
  const flag = useFlagClip();
  return (
    <View style={{ flexDirection: 'row', gap: 10 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Hear ${text}`}
        onPress={() => speak(text, clipId)}
        onLongPress={() => flag(clipId, text)}
        style={({ pressed }) => ({
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
          height: compact ? 40 : 48,
          paddingHorizontal: compact ? 14 : 18,
          borderRadius: 24,
          backgroundColor: colors.accent,
          opacity: pressed ? 0.85 : 1,
        })}
      >
        {loading ? <ActivityIndicator size="small" color={colors.onAccent} /> : <SpeakerIcon color={colors.onAccent} />}
        <Text style={{ fontFamily: fonts.sansSemi, fontSize: 15, color: colors.onAccent }}>Hear it</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Hear ${text} slowly`}
        onPress={() => speak(text, clipId, state.settings.slowRate)}
        onLongPress={() => flag(clipId, text)}
        style={({ pressed }) => ({
          height: compact ? 40 : 48,
          paddingHorizontal: 16,
          borderRadius: 24,
          borderWidth: 1,
          borderColor: colors.border,
          backgroundColor: colors.bg,
          justifyContent: 'center',
          opacity: pressed ? 0.85 : 1,
        })}
      >
        <Text style={{ fontFamily: fonts.sansSemi, fontSize: 15, color: colors.accent }}>Slow</Text>
      </Pressable>
    </View>
  );
}

/** A small round speaker button. */
export function SpeakButton({ text, clipId }: { text: string; clipId?: string }) {
  const loading = useClipLoading(clipId);
  const flag = useFlagClip();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Hear ${text}`}
      onPress={() => speak(text, clipId)}
      onLongPress={() => flag(clipId, text)}
      style={{ width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' }}
    >
      {loading ? <ActivityIndicator size="small" color={colors.accent} /> : <SpeakerIcon color={colors.accent} />}
    </Pressable>
  );
}

/** The big card for one word: its kind, gender, meaning and sound. */
export function WordCard({ wordId, form }: { wordId: string; form?: string }) {
  const w = wordById[wordId];
  if (!w) return null;
  const c = partColor[w.part];
  const article = w.gender === 'f' ? 'a' : w.gender === 'm' ? 'o' : null;
  const head = article ? `${article} ${w.pt}` : w.pt;
  return (
    <View style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, padding: 18, alignItems: 'center', gap: 8 }}>
      <View style={{ flexDirection: 'row', gap: 6 }}>
        <View style={{ backgroundColor: c.fill, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4 }}>
          <Text style={{ fontFamily: fonts.sansSemi, fontSize: 12, color: c.ink }}>
            {c.label}
            {grammarOf(w.id, w.part) ? ` (${grammarOf(w.id, w.part)})` : ''}
            {w.gender ? ` · ${w.gender === 'f' ? 'feminine (a)' : 'masculine (o)'}` : ''}
          </Text>
        </View>
      </View>
      <Text style={{ fontFamily: fonts.serif, fontSize: 40, color: colors.ink, textAlign: 'center' }}>{head}</Text>
      {form && form.toLowerCase() !== w.pt.toLowerCase() ? (
        <Muted>
          In this sentence: <Text style={{ fontFamily: fonts.sansSemi, color: colors.ink }}>{form}</Text>
        </Muted>
      ) : null}
      <Text style={{ fontFamily: fonts.sans, fontSize: 16, color: colors.inkSoft, textAlign: 'center' }}>{w.en}</Text>
      {article ? (
        <Muted style={{ textAlign: 'center' }}>
          {article} = &quot;the&quot; for a {w.gender === 'f' ? 'feminine' : 'masculine'} word
        </Muted>
      ) : null}
      {w.feminine || w.plural ? (
        <Muted style={{ textAlign: 'center' }}>
          {[w.feminine ? `feminine: ${w.feminine}` : '', w.plural ? `plural: ${w.plural}` : ''].filter(Boolean).join(' · ')}
        </Muted>
      ) : null}
      <PlayButtons text={head} clipId={w.id} compact />
      {w.part === 'verb' ? <CheatSheetLink verbId={w.id} /> : null}
      {w.note ? (
        <View style={{ backgroundColor: colors.accentTint, borderRadius: radius.sm, padding: 12, alignSelf: 'stretch' }}>
          <Text style={{ fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.ink }}>{w.note}</Text>
        </View>
      ) : null}
    </View>
  );
}

/** Changes each time the app opens, so answers don't sit in the same place every time. */
const SALT = Math.floor(Math.random() * 100000);

export function shuffle<T>(xs: T[], seed: number): T[] {
  const a = [...xs];
  let s = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const seedOf = (s: string) => [...s].reduce((a, ch) => a + ch.charCodeAt(0), 0);

/**
 * Build a sentence from shuffled tiles. `mode` "english" shows the English to translate,
 * "listen" only plays the Portuguese.
 */
export function TileBuilder({
  sentence,
  mode = 'english',
  onDone,
}: {
  sentence: Sentence;
  mode?: 'english' | 'listen';
  onDone: (correct: boolean) => void;
}) {
  const target = tokensOf(sentence);
  // Show a final ? or ! after the tiles, but not a full stop.
  const ending = (sentence.pt.trim().match(/[?!.]+$/) ?? [''])[0].replace(/\./g, '');
  const tiles = useMemo(() => {
    const t = target.map((text, i) => ({ text, i }));
    const sh = shuffle(t, seedOf(sentence.id) + SALT);
    // Never start already in order.
    return sh.every((x, k) => x.i === k) && sh.length > 1 ? [...sh.slice(1), sh[0]] : sh;
  }, [sentence.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState<null | boolean>(null);

  const answer = picked.map((k) => tiles[k].text);
  const check = () => {
    const ok = answer.join(' ').toLowerCase() === target.join(' ').toLowerCase();
    setChecked(ok);
    answerFeedback(ok);
    if (ok) speak(sentence.pt, sentence.id);
  };

  return (
    <View style={{ gap: 14 }}>
      {mode === 'english' ? (
        <View style={{ gap: 4 }}>
          <Text style={{ fontFamily: fonts.sansSemi, fontSize: 14, color: colors.muted }}>Build it in Portuguese</Text>
          <Text style={{ fontFamily: fonts.bold, fontSize: 22, color: colors.ink }}>{sentence.en}</Text>
        </View>
      ) : (
        <View style={{ gap: 8 }}>
          <Muted>Tap what you hear</Muted>
          <PlayButtons text={sentence.pt} clipId={sentence.id} />
        </View>
      )}
      <View style={{ minHeight: 56, borderTopWidth: 2, borderBottomWidth: 2, borderStyle: 'dashed', borderColor: colors.borderStrong, flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingVertical: 10 }}>
        {picked.map((k, n) => (
          <Pressable key={n} onPress={() => checked === null && setPicked(picked.filter((_, m) => m !== n))} style={tileStyle(false, partOf(sentence.tokens[tiles[k].i].w))}>
            <Text style={[tileText, { color: partColor[partOf(sentence.tokens[tiles[k].i].w)].ink }]}>{tiles[k].text}</Text>
          </Pressable>
        ))}
        {/* The sentence's own ending (? ! .) sits fixed at the end, so a question looks like one. */}
        {ending ? (
          <View style={{ justifyContent: 'center', minHeight: 44, paddingHorizontal: 2, marginLeft: picked.length ? -4 : 'auto' }}>
            <Text style={[tileText, { color: colors.muted }]}>{ending}</Text>
          </View>
        ) : null}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
        {tiles.map((t, k) => {
          const used = picked.includes(k);
          return (
            <Pressable
              key={k}
              disabled={used || checked !== null}
              onPress={() => {
                feedback('tap');
                setPicked([...picked, k]);
              }}
              accessibilityRole="button"
              accessibilityLabel={used ? `${t.text}, used` : t.text}
              style={tileStyle(used, partOf(sentence.tokens[t.i].w))}
            >
              <Text style={[tileText, { color: used ? colors.surfaceInset : partColor[partOf(sentence.tokens[t.i].w)].ink }]}>{t.text}</Text>
            </Pressable>
          );
        })}
      </View>
      {checked === null ? (
        <Button label="Check" disabled={picked.length !== tiles.length} onPress={check} />
      ) : (
        <Verdict ok={checked} onContinue={() => onDone(checked)}>
          <Text style={{ fontFamily: fonts.bold, fontSize: 18, color: colors.ink }}>{noFullStop(sentence.pt)}</Text>
          <Text style={{ fontFamily: fonts.sans, fontSize: 14, color: checked ? colors.goodInk : colors.badInk }}>{sentence.en}</Text>
        </Verdict>
      )}
    </View>
  );
}

/** Tiles keep their word's colour, so building a sentence shows its structure. */
const tileStyle = (used: boolean, part: Part): ViewStyle => ({
  backgroundColor: used ? colors.surfaceInset : partColor[part].fill,
  borderWidth: 0,
  borderColor: used ? colors.surfaceInset : partColor[part].bar + '66',
  borderBottomWidth: used ? 0 : 4,
  borderRadius: 12,
  paddingHorizontal: 14,
  paddingVertical: 8,
  minHeight: 46,
  justifyContent: 'center',
});
const tileText = { fontFamily: fonts.bold, fontSize: 19, color: colors.ink } as const;

/** A multiple-choice question. Calls onDone once an option is picked and Continue is pressed. */
export function Choice({
  prompt,
  sub,
  options,
  answer,
  speakText,
  header,
  reveal,
  onDone,
}: {
  prompt: string;
  sub?: string;
  options: string[];
  answer: string;
  speakText?: string;
  /** Shown in place of the prompt, e.g. play buttons for a listening question. */
  header?: React.ReactNode;
  /** Shown once an answer is picked, e.g. the Portuguese that was heard. */
  reveal?: React.ReactNode;
  onDone: (correct: boolean) => void;
}) {
  const [chosen, setChosen] = useState<string | null>(null);
  // Never show the same option twice, whatever built the list.
  const shown = [...new Set(options)];
  return (
    <View style={{ gap: 12 }}>
      {sub ? <Text style={{ fontFamily: fonts.sansSemi, fontSize: 14, color: colors.muted }}>{sub}</Text> : null}
      {header ?? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Text style={{ fontFamily: fonts.bold, fontSize: 30, color: colors.ink, flexShrink: 1 }}>{prompt}</Text>
          {speakText ? <SpeakButton text={speakText} /> : null}
        </View>
      )}
      {shown.map((o) => {
        const isAnswer = o === answer;
        const isChosen = o === chosen;
        const bg = chosen === null ? colors.surface : isAnswer ? colors.goodTint : isChosen ? colors.badTint : colors.surface;
        const border = chosen === null ? colors.border : isAnswer ? colors.good : isChosen ? colors.bad : colors.border;
        const ink = chosen === null ? colors.ink : isAnswer ? colors.goodInk : isChosen ? colors.badInk : colors.muted;
        return (
          <Pressable
            key={o}
            disabled={chosen !== null}
            onPress={() => {
              setChosen(o);
              answerFeedback(o === answer);
            }}
            accessibilityRole="button"
            style={({ pressed }) => ({
              minHeight: 56,
              borderRadius: radius.lg,
              borderWidth: 2,
              borderBottomWidth: pressed ? 2 : 5,
              marginTop: pressed ? 3 : 0,
              borderColor: border,
              backgroundColor: bg,
              paddingHorizontal: 16,
              justifyContent: 'center',
            })}
          >
            <Text style={{ fontFamily: fonts.bold, fontSize: 17, color: ink }}>{o}</Text>
          </Pressable>
        );
      })}
      {chosen !== null && reveal ? reveal : null}
      {chosen !== null ? (
        <Verdict ok={chosen === answer} onContinue={() => onDone(chosen === answer)}>
          {chosen !== answer ? (
            <Text style={{ fontFamily: fonts.sans, fontSize: 15, lineHeight: 21, color: colors.badInk }}>
              The answer is <Text style={{ fontFamily: fonts.bold }}>{answer}</Text>.
            </Text>
          ) : null}
        </Verdict>
      ) : null}
    </View>
  );
}

/** Up to three wrong answers for "what does this word mean?", preferring words of the same kind. */
export function meaningOptions(wordId: string, pool: string[]): string[] {
  const w = wordById[wordId];
  // Two words can share an English meaning (tu and te are both "you (to a friend)"): offer each meaning once.
  const seenEn = new Set([w.en.toLowerCase()]);
  const others = pool
    .map((id) => wordById[id])
    .filter((o) => o && o.id !== w.id && !o.en.startsWith('('))
    .sort((a, b) => Number(b.part === w.part) - Number(a.part === w.part))
    .filter((o) => !seenEn.has(o.en.toLowerCase()) && !!seenEn.add(o.en.toLowerCase()));
  const picks = shuffle(others.slice(0, 6), seedOf(wordId) + SALT).slice(0, 3).map((o) => o.en);
  return shuffle([w.en, ...picks], seedOf(wordId) + 7 + SALT);
}

/** Words that can be quizzed: not names. */
export const quizzable = (wordId: string) => {
  const w = wordById[wordId];
  return !!w && !w.en.startsWith('(') && !/^[A-Z]/.test(w.pt);
};

/** Other forms of an adjective, for "fix the ending": masculine, feminine, and their plurals. */
export function adjectiveForms(wordId: string): string[] | null {
  const w = wordById[wordId];
  if (!w || w.part !== 'adjective' || !w.feminine) return null;
  const mPl = w.plural ?? `${w.pt}s`;
  const fPl = `${w.feminine}s`;
  return [...new Set([w.pt, w.feminine, mPl, fPl])];
}

/**
 * Spot the part: the sentence as plain grey words, and you tap the noun (or verb, ...).
 * Once answered, the sentence shows in full colour so you can see every word's job.
 */
export function SpotPart({ sentence, part, onDone }: { sentence: Sentence; part: Part; onDone: (correct: boolean) => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  const spans = useMemo(() => tokenOffsets(sentence), [sentence]);
  const label = partColor[part].label;
  const targets = sentence.tokens.map((t, i) => (partOf(t.w) === part ? i : -1)).filter((i) => i >= 0);
  const right = picked !== null && targets.includes(picked);
  const word = (i: number) => sentence.pt.slice(spans[i].start, spans[i].end);
  return (
    <View style={{ gap: 14 }}>
      <Text style={{ fontFamily: fonts.bold, fontSize: 24, color: colors.ink }}>
        Tap {targets.length > 1 ? 'a' : 'the'} {label}
      </Text>
      <View style={{ backgroundColor: colors.surface, borderWidth: 2, borderColor: colors.border, borderRadius: radius.lg, padding: 16, gap: 12 }}>
        {picked === null ? (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {sentence.tokens.map((t, i) => (
              <Pressable
                key={i}
                accessibilityRole="button"
                accessibilityLabel={word(i)}
                onPress={() => {
                  setPicked(i);
                  answerFeedback(targets.includes(i));
                }}
                style={({ pressed }) => ({
                  backgroundColor: pressed ? colors.accentTint : colors.surfaceInset,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: colors.border,
                  paddingHorizontal: 12,
                  minHeight: 46,
                  justifyContent: 'center',
                })}
              >
                <Text style={{ fontFamily: fonts.serif, fontSize: 22, color: colors.ink }}>
                  {t.hyphen ? '-' : ''}
                  {word(i)}
                </Text>
              </Pressable>
            ))}
          </View>
        ) : (
          <SentenceView sentence={sentence} highlight={targets} size={22} />
        )}
        <Text style={{ fontFamily: fonts.sans, fontSize: 15, color: colors.muted }}>{sentence.en}</Text>
        <PlayButtons text={sentence.pt} clipId={sentence.id} compact />
      </View>
      {picked !== null ? (
        <Verdict ok={right} onContinue={() => onDone(right)}>
          <Text style={{ fontFamily: fonts.sans, fontSize: 15, lineHeight: 21, color: right ? colors.goodInk : colors.badInk }}>
            {right
              ? `${word(picked)} is ${aOrAn(label)} ${label}.`
              : `${word(picked)} is ${aOrAn(partColor[partOf(sentence.tokens[picked].w)].label)} ${partColor[partOf(sentence.tokens[picked].w)].label}. The ${label} here: ${targets.map(word).join(', ')}.`}
          </Text>
        </Verdict>
      ) : null}
    </View>
  );
}

/**
 * "See all its forms on the cheat sheet". Until a cheat sheet has been opened once, the guarda-freio
 * points at it and the arrow pulses, so it isn't missed.
 */
function CheatSheetLink({ verbId }: { verbId: string }) {
  const router = useRouter();
  const { state } = useStore();
  const fresh = !state.settings.verbIntroSeen;
  const [pulse] = useState(() => new Animated.Value(0));
  useEffect(() => {
    if (!fresh) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 520, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0, duration: 520, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [fresh, pulse]);
  const open = () => router.push({ pathname: '/verbs/[id]', params: { id: verbId } });
  const link = (
    <Pressable
      accessibilityRole="button"
      onPress={open}
      style={{
        minHeight: 44,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 14,
        borderRadius: 999,
        backgroundColor: fresh ? partColor.verb.fill : 'transparent',
      }}
    >
      <Text style={{ fontFamily: fonts.sansSemi, fontSize: 14, color: partColor.verb.ink }}>See all its forms on the cheat sheet</Text>
      <Animated.Text
        style={{
          fontFamily: fonts.sansSemi,
          fontSize: 18,
          color: partColor.verb.ink,
          transform: [{ translateX: pulse.interpolate({ inputRange: [0, 1], outputRange: [0, 5] }) }, { scale: pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.35] }) }],
        }}
      >
        ›
      </Animated.Text>
    </Pressable>
  );
  if (!fresh) return link;
  return (
    <View style={{ alignSelf: 'stretch', alignItems: 'center', gap: 6 }}>
      <GuardaSays size={44}>
        <Text style={{ fontFamily: fonts.sans, fontSize: 13, lineHeight: 18, color: colors.ink }}>Tap here to see every form of this verb, with what each one means.</Text>
      </GuardaSays>
      {link}
    </View>
  );
}

/** "a" or "an" before a word: an adjective, a noun. */
export const aOrAn = (w: string) => (/^[aeiou]/i.test(w) ? 'an' : 'a');
