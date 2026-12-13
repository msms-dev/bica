// Pieces of the verb cheat sheets: a form with its ending in colour, and the row of tense chips.
import { ScrollView, Pressable, Text, View } from 'react-native';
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

/** Now · Going to · Did · Used to · Would, as tappable chips. Tenses not reached yet are dimmed. */
export function TenseChips({ value, onChange, unlocked }: { value: Tense; onChange: (t: Tense) => void; unlocked: (t: Tense) => boolean }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
      {TENSES.map((t) => {
        const on = t.id === value;
        return (
          <Pressable
            key={t.id}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            onPress={() => onChange(t.id)}
            style={{
              borderRadius: 999,
              paddingHorizontal: 14,
              minHeight: 36,
              justifyContent: 'center',
              backgroundColor: on ? colors.accent : colors.surface,
              borderWidth: 1,
              borderColor: on ? colors.accent : colors.border,
              opacity: unlocked(t.id) || on ? 1 : 0.6,
            }}
          >
            <Text style={{ fontFamily: fonts.sansSemi, fontSize: 13, color: on ? colors.onAccent : colors.ink }}>{t.name}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

/** The little legend that explains the colours. */
export function VerbLegend() {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
      <Text style={{ fontFamily: fonts.sans, fontSize: 12, color: colors.muted }}>
        <Text style={{ color: ENDING, fontFamily: fonts.sansSemi }}>orange</Text> = the ending that changes
      </Text>
      <Text style={{ fontFamily: fonts.sans, fontSize: 12, color: colors.muted }}>
        <Text style={{ color: IRREG, fontFamily: fonts.sansSemi }}>red</Text> = irregular, learn by heart
      </Text>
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

export function WhoStrip() {
  return (
    <View style={{ backgroundColor: partColor.pronoun.fill, borderRadius: 12, padding: 12, gap: 6 }}>
      <Text style={{ fontFamily: fonts.sansSemi, fontSize: 11, letterSpacing: 0.6, color: partColor.pronoun.ink }}>WHO'S WHO</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 14, rowGap: 4 }}>
        {WHO.map((w) => (
          <Text key={w.pt} style={{ fontFamily: fonts.sans, fontSize: 13, color: colors.ink }}>
            <Text style={{ fontFamily: fonts.sansSemi, color: partColor.pronoun.ink }}>{w.pt}</Text> {w.en}
          </Text>
        ))}
      </View>
    </View>
  );
}

/** Shown the first time any cheat sheet opens: what it is and where to find it again. */
export function CheatSheetIntro() {
  const { state, now, updateSettings } = useStore();
  if (state.settings.verbIntroSeen) return null;
  return (
    <View style={{ backgroundColor: colors.tramTint, borderWidth: 1, borderColor: colors.tram, borderRadius: 12, padding: 12, gap: 10 }}>
      <GuardaSays size={56}>
        <Text style={{ fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.ink }}>
          This is a verb cheat sheet: every form of every verb you'll learn. You can always find it in the Gym tab, or by tapping a verb in a lesson.
        </Text>
      </GuardaSays>
      <Text style={{ fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.ink }}>
        Each row is one person: eu (I), tu (you) and so on. You'll learn these properly in stop 2.1. For now, use the Who's who box as a reminder.
      </Text>
      <Button label="Got it" kind="secondary" onPress={() => updateSettings({ verbIntroSeen: now || Date.now() })} />
    </View>
  );
}
