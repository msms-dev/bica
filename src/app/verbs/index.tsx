// The verb cheat sheet: the three regular patterns at a glance, then every verb in the course.
import { useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { conjugate, endings, englishFor, TENSES, VERB_IDS, type Tense } from '../../course/verbs.ts';
import { useStore } from '../../engine/store.tsx';
import { ALL_STOPS, shownWords } from '../../course/index.ts';
import { BackHeader, Muted, Screen } from '../../components/ui.tsx';
import { CheatSheetIntro, ENDING, FormText, TenseChips, VerbLegend, WhoStrip } from '../../components/verbs.tsx';
import { ChevronIcon } from '../../components/icons.tsx';
import { colors, fonts, radius } from '../../theme/tokens.ts';

const SHORT = ['eu', 'tu', 'ele', 'nós', 'eles'];
const SHORT_EN = ['I', 'you', 'he', 'we', 'they'];

export default function VerbsScreen() {
  const router = useRouter();
  const { state } = useStore();
  const [tense, setTense] = useState<Tense>('present');
  const unlocked = (t: Tense) => t === 'present' || !!state.stops[TENSES.find((x) => x.id === t)!.unlock];
  const info = TENSES.find((t) => t.id === tense)!;
  const sheets = useMemo(() => VERB_IDS.map(conjugate), []);
  // A verb counts as met once any finished stop has shown it.
  const met = useMemo(() => new Set(ALL_STOPS.filter((s) => state.stops[s.id]).flatMap(shownWords)), [state.stops]);
  const groups: { title: string; note: string; ids: typeof sheets }[] = [
    { title: 'Irregular', note: 'The most used verbs break the pattern. Learn these by heart.', ids: sheets.filter((v) => v.irregular) },
    { title: '-ar verbs', note: 'The biggest group. Same endings as falar.', ids: sheets.filter((v) => !v.irregular && !v.reflexive && v.group === 'ar') },
    { title: '-er and -ir verbs', note: 'Same endings as comer.', ids: sheets.filter((v) => !v.irregular && !v.reflexive && v.group !== 'ar') },
    { title: 'Verbs with -se', note: 'The little word moves round the verb: chamo-me, chama-se.', ids: sheets.filter((v) => !v.irregular && v.reflexive) },
  ];

  return (
    <Screen>
      <BackHeader crumb="Verbs" />
      <View style={{ gap: 2 }}>
        <Text style={{ fontFamily: fonts.serif, fontSize: 28, color: colors.ink }}>Verb cheat sheet</Text>
        <Muted>Every verb in Bica, in every form you'll learn.</Muted>
      </View>

      <CheatSheetIntro />
      <WhoStrip />

      <TenseChips value={tense} onChange={setTense} unlocked={unlocked} />

      <View style={sheet}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <Text style={{ fontFamily: fonts.sansSemi, fontSize: 16, color: colors.ink }}>
            {info.name} <Text style={{ fontFamily: fonts.sans, color: colors.muted, fontSize: 13 }}>· {info.pt}</Text>
          </Text>
          <Text style={{ fontFamily: fonts.sansSemi, fontSize: 11, color: unlocked(tense) ? colors.good : colors.muted }}>
            {tense === 'present' ? 'FROM THE START' : unlocked(tense) ? `UNIT ${info.unit} ✓` : `UNIT ${info.unit}`}
          </Text>
        </View>
        <Muted>{info.note}</Muted>
        <View style={{ flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.surfaceInset, paddingTop: 8 }}>
          <View style={{ width: 62, gap: 6, paddingTop: 22 }}>
            {SHORT.map((p, n) => (
              <Text key={p} style={cellPerson}>
                {p} <Text style={{ fontSize: 10, color: colors.muted }}>{SHORT_EN[n]}</Text>
              </Text>
            ))}
          </View>
          {(['ar', 'er', 'ir'] as const).map((g) => (
            <View key={g} style={{ flex: 1, gap: 6 }}>
              <Text style={{ fontFamily: fonts.sansSemi, fontSize: 13, color: colors.ink, height: 16 }}>-{g}</Text>
              {endings(g, tense).map((e, n) => (
                <Text key={n} style={{ fontFamily: fonts.sansSemi, fontSize: tense === 'goingTo' ? 12 : 15, color: ENDING, height: 20 }} numberOfLines={1}>
                  {e}
                </Text>
              ))}
            </View>
          ))}
        </View>
        {tense === 'goingTo' ? <Muted>Just the present of ir, then the verb unchanged: vou comer, vamos falar.</Muted> : null}
      </View>

      <VerbLegend />

      {groups.map((g) =>
        g.ids.length ? (
          <View key={g.title} style={{ gap: 8 }}>
            <View>
              <Text style={{ fontFamily: fonts.sansSemi, fontSize: 12, letterSpacing: 0.6, color: colors.accent }}>{g.title.toUpperCase()}</Text>
              <Muted>{g.note}</Muted>
            </View>
            <View style={sheet}>
              {g.ids.map((v, n) => {
                const learned = !!state.words[v.id] || met.has(v.id);
                const eu = v.forms[tense][v.impersonal ? 2 : 0];
                return (
                  <Pressable
                    key={v.id}
                    accessibilityRole="button"
                    accessibilityLabel={`${v.infinitive}, ${v.en}`}
                    onPress={() => router.push({ pathname: '/verbs/[id]', params: { id: v.id } })}
                    style={({ pressed }) => ({
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 10,
                      minHeight: 52,
                      borderTopWidth: n ? 1 : 0,
                      borderTopColor: colors.surfaceInset,
                      opacity: pressed ? 0.6 : 1,
                    })}
                  >
                    <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: learned ? colors.good : 'transparent', borderWidth: learned ? 0 : 1, borderColor: colors.border }} />
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontFamily: fonts.serif, fontSize: 18, color: colors.ink }}>{v.infinitive}</Text>
                      <Text style={{ fontFamily: fonts.sans, fontSize: 12, color: colors.muted }} numberOfLines={1}>
                        {v.en}
                      </Text>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                      <Text style={{ fontFamily: fonts.sans, fontSize: 11, color: colors.muted }}>{v.impersonal ? 'it' : 'eu'}</Text>
                      {eu ? <FormText form={eu} size={16} /> : null}
                      <Text style={{ fontFamily: fonts.sans, fontSize: 11, color: colors.muted }}>{englishFor(v.id, tense, v.impersonal ? 2 : 0)}</Text>
                    </View>
                    <ChevronIcon color={colors.muted} size={16} />
                  </Pressable>
                );
              })}
            </View>
          </View>
        ) : null,
      )}
      <Muted>A green dot means you've met the verb in a lesson.</Muted>
    </Screen>
  );
}

const sheet = { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, paddingHorizontal: 14, paddingVertical: 10, gap: 8 } as const;
const cellPerson = { fontFamily: fonts.sansMedium, fontSize: 13, color: colors.muted, height: 20 } as const;
