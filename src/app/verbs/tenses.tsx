// What are tenses? The five tenses Bica teaches, in time order from past to future, each with
// its Portuguese name, what it's for, an example and the unit where you learn it.
import { Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { conjugate, englishFor, TENSES } from '../../course/verbs.ts';
import { useStore } from '../../engine/store.tsx';
import { Screen } from '../../components/ui.tsx';
import { FormText, TIMELINE, tenseInfo } from '../../components/verbs.tsx';
import { colors, fonts, radius } from '../../theme/tokens.ts';

export default function TensesScreen() {
  const router = useRouter();
  const { state } = useStore();
  const comer = conjugate('comer');
  return (
    <Screen grid>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
        <Pressable accessibilityRole="button" onPress={() => router.back()} hitSlop={10} style={{ minHeight: 40, justifyContent: 'center' }}>
          <Text style={{ fontFamily: fonts.bold, fontSize: 16, color: colors.accent }}>Done</Text>
        </Pressable>
      </View>
      <View style={{ gap: 6 }}>
        <Text accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 28, lineHeight: 34, color: colors.ink }}>
          Tenses: when it happens
        </Text>
        <Text style={{ fontFamily: fonts.sans, fontSize: 16, lineHeight: 22, color: colors.inkSoft }}>
          A verb changes its form to say when. Bica teaches {TENSES.length}, from past to future.
        </Text>
      </View>

      <View style={{ paddingLeft: 30, gap: 10 }}>
        <View style={{ position: 'absolute', left: 9, top: 26, bottom: 36, width: 5, borderRadius: 3, backgroundColor: colors.border }} />
        <Text style={{ fontFamily: fonts.cond, fontSize: 14, color: colors.muted }}>past</Text>
        {TIMELINE.map((t) => {
          const info = tenseInfo(t);
          const now = t === 'present';
          const reached = now || !!state.stops[info.unlock];
          const f = comer.forms[t][0];
          return (
            <View key={t}>
              <View
                style={{
                  position: 'absolute',
                  left: now ? -31 : -29,
                  top: 18,
                  width: now ? 20 : 16,
                  height: now ? 20 : 16,
                  borderRadius: 10,
                  backgroundColor: now ? colors.tram : colors.surface,
                  borderWidth: now ? 0 : 3,
                  borderColor: colors.borderStrong,
                }}
              />
              <View style={{ backgroundColor: colors.surface, borderRadius: radius.lg, borderBottomWidth: 3, borderColor: colors.ledge, paddingHorizontal: 14, paddingVertical: 12, gap: 3 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                  <Text style={{ flex: 1, fontFamily: fonts.bold, fontSize: 18, color: colors.ink }}>
                    {info.name} <Text style={{ fontFamily: fonts.sans, fontSize: 14, color: colors.muted }}>{info.pt}</Text>
                  </Text>
                  <Text style={{ fontFamily: fonts.cond, fontSize: 14, color: reached ? colors.good : colors.muted }}>
                    {now ? 'From the start' : reached ? `Unit ${info.unit} ✓` : `Unit ${info.unit}`}
                  </Text>
                </View>
                <Text style={{ fontFamily: fonts.sans, fontSize: 15, lineHeight: 21, color: colors.inkSoft }}>{info.note}</Text>
                {f ? (
                  <Text style={{ fontFamily: fonts.sans, fontSize: 16, color: colors.muted }}>
                    <FormText form={f} size={17} />
                    {'  '}
                    {englishFor('comer', t, 0)}
                  </Text>
                ) : null}
              </View>
            </View>
          );
        })}
        <Text style={{ fontFamily: fonts.cond, fontSize: 14, color: colors.muted }}>future</Text>
      </View>
    </Screen>
  );
}
