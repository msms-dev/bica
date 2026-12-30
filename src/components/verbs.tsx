// Pieces of the verb cheat sheets: a form with its ending in colour, the tenses on a timeline and as tabs.
import { Pressable, Text, View } from 'react-native';
import { useStore } from '../engine/store.tsx';
import { GuardaSays } from './Guarda.tsx';
import { Button } from './ui.tsx';
import type { Form, Tense } from '../course/verbs.ts';
import { TENSES } from '../course/verbs.ts';
import { colors, fonts, partColor } from '../theme/tokens.ts';

export const ENDING = partColor.verb.bar; // orange: the part that changes
export const IRREG = colors.bad; // red: learn by heart

/** One verb form: stem in ink, the changing ending in orange, irregular forms all in red. */
export function FormText({ form, size = 17 }: { form: Form; size?: number }) {
  if (form.irregular) {
    return (
      <Text style={{ fontFamily: fonts.serif, fontSize: size, color: IRREG }}>
        {form.stem}
        <Text style={{ color: colors.inkSoft }}>{form.tail}</Text>
      </Text>
    );
  }
  return (
    <Text style={{ fontFamily: fonts.serif, fontSize: size, color: colors.ink }}>
      {form.stem}
      <Text style={{ color: ENDING, fontFamily: fonts.sansSemi }}>{form.ending}</Text>
      <Text style={{ color: colors.inkSoft }}>{form.tail}</Text>
    </Text>
  );
}

/** The five tenses in time order, from past to future. */
export const TIMELINE: Tense[] = ['past', 'usedTo', 'present', 'goingTo', 'would'];
export const tenseInfo = (t: Tense) => TENSES.find((x) => x.id === t)!;

/** The tenses as stops on a line from past to future. Tap one to pick it. */
export function TenseLine({ value, onChange }: { value: Tense; onChange: (t: Tense) => void }) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel="Tense" style={{ paddingTop: 6 }}>
      <View style={{ position: 'absolute', left: 30, right: 30, top: 16, height: 6, borderRadius: 3, backgroundColor: colors.border }} />
      <View style={{ flexDirection: 'row' }}>
        {TIMELINE.map((t) => {
          const on = t === value;
          return (
            <Pressable
              key={t}
              accessibilityRole="radio"
              accessibilityState={{ selected: on }}
              accessibilityLabel={`${tenseInfo(t).name}, ${tenseInfo(t).pt}`}
              onPress={() => onChange(t)}
              style={{ flex: 1, alignItems: 'center', gap: 6, minHeight: 56 }}
            >
              <View
                style={{
                  marginTop: on ? 0 : 3,
                  width: on ? 22 : 16,
                  height: on ? 22 : 16,
                  borderRadius: 11,
                  backgroundColor: on ? colors.tram : colors.surface,
                  borderWidth: on ? 0 : 3,
                  borderColor: colors.borderStrong,
                  borderBottomWidth: on ? 3 : 3,
                  borderBottomColor: on ? colors.tramDark : colors.borderStrong,
                }}
              />
              <Text style={{ fontFamily: on ? fonts.bold : fonts.sansSemi, fontSize: 14, color: on ? colors.ink : colors.muted, textAlign: 'center' }}>{tenseInfo(t).name}</Text>
            </Pressable>
          );
        })}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 6, paddingTop: 2 }}>
        <Text style={timeLabel}>← past</Text>
        <Text style={timeLabel}>now</Text>
        <Text style={timeLabel}>future →</Text>
      </View>
    </View>
  );
}
const timeLabel = { fontFamily: fonts.sansSemi, fontSize: 12, color: colors.muted } as const;

/** The tenses as tabs on a verb page, in the order you learn them. */
export function TenseTabs({ value, onChange }: { value: Tense; onChange: (t: Tense) => void }) {
  return (
    <View
      accessibilityRole="tablist"
      style={{ flexDirection: 'row', gap: 2, padding: 4, backgroundColor: colors.surface, borderRadius: 14, borderWidth: 2, borderColor: colors.border }}
    >
      {TENSES.map((t) => {
        const on = t.id === value;
        return (
          <Pressable
            key={t.id}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            onPress={() => onChange(t.id)}
            style={{ flex: 1, minHeight: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? colors.accent : 'transparent' }}
          >
            <Text numberOfLines={1} adjustsFontSizeToFit style={{ fontFamily: fonts.bold, fontSize: 14, color: on ? colors.onAccent : colors.muted }}>
              {t.name}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** Who's who: the person words, with English, so the tables make sense before stop 2.1. */
export const WHO = [
  { pt: 'eu', en: 'I' },
  { pt: 'tu', en: 'you (friend)' },
  { pt: 'ele / ela / você', en: 'he / she / you (polite)' },
  { pt: 'nós', en: 'we' },
  { pt: 'eles / elas / vocês', en: 'they / you all' },
];

/** Shown the first time any cheat sheet opens: what it is and where to find it again. */
export function CheatSheetIntro() {
  const { state, now, updateSettings } = useStore();
  if (state.settings.verbIntroSeen) return null;
  return (
    <View style={{ backgroundColor: colors.tramTint, borderRadius: 16, padding: 14, gap: 10 }}>
      <GuardaSays size={56}>
        <Text style={{ fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.ink }}>
          This is a verb cheat sheet: every form of every verb you'll learn. You can always find it in the Gym tab, or by tapping a verb in a lesson.
        </Text>
      </GuardaSays>
      <Text style={{ fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.ink }}>
        Each row is one person, with its English beside it: eu (I), tu (you) and so on. You'll learn these properly in stop 2.3.
      </Text>
      <Button label="Got it" kind="secondary" onPress={() => updateSettings({ verbIntroSeen: now || Date.now() })} />
    </View>
  );
}
