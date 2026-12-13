// Pieces of the verb cheat sheets: a form with its ending in colour, and the row of tense chips.
import { ScrollView, Pressable, Text, View } from 'react-native';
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
