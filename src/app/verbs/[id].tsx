// One verb's cheat sheet: every person in every tense, endings in orange, irregular forms in red,
// with a speaker on each form.
import { useEffect } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { conjugate, englishFor, formClipId, PERSONS, TENSES, VERB_IDS } from '../../course/verbs.ts';
import { useStore } from '../../engine/store.tsx';
import { speak, speakAll } from '../../audio/speak.ts';
import { prefetch } from '../../audio/cache.ts';
import { BackHeader, Muted, Screen } from '../../components/ui.tsx';
import { SpeakButton, useFlagClip } from '../../components/bica.tsx';
import { CheatSheetIntro, FormText, IRREG, VerbLegend, WHO, WhoStrip } from '../../components/verbs.tsx';
import { SpeakerIcon } from '../../components/icons.tsx';
import { colors, fonts, partColor, radius } from '../../theme/tokens.ts';

export default function VerbScreen() {
  const flag = useFlagClip();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state } = useStore();
  const v = conjugate(VERB_IDS.includes(id) ? id : VERB_IDS[0]);
  const c = partColor.verb;
  useEffect(() => {
    const v2 = conjugate(VERB_IDS.includes(id) ? id : VERB_IDS[0]);
    prefetch([v2.id, ...TENSES.flatMap((t) => v2.forms[t.id].map((f) => (f ? formClipId(f.text) : undefined)))]);
  }, [id]);

  return (
    <Screen>
      <BackHeader crumb="Verb cheat sheet" />
      <View style={{ gap: 6 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Text style={{ fontFamily: fonts.serif, fontSize: 38, color: colors.ink }}>{v.infinitive}</Text>
          <SpeakButton text={v.infinitive} clipId={v.id} />
        </View>
        <Text style={{ fontFamily: fonts.sans, fontSize: 16, color: colors.inkSoft }}>{v.en}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          <Badge bg={c.fill} ink={c.ink} label={`-${v.group} verb`} />
          {v.irregular ? <Badge bg={colors.badTint} ink={IRREG} label="irregular" /> : <Badge bg={colors.goodTint} ink={colors.good} label="regular" />}
          {v.reflexive ? <Badge bg={partColor.pronoun.fill} ink={partColor.pronoun.ink} label="with se" /> : null}
        </View>
      </View>

      {v.note ? (
        <View style={{ backgroundColor: colors.accentTint, borderRadius: radius.md, padding: 12 }}>
          <Text style={{ fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.ink }}>{v.note}</Text>
        </View>
      ) : null}

      <CheatSheetIntro />
      <WhoStrip />
      <VerbLegend />

      <View style={sheet}>
        <Text style={{ fontFamily: fonts.sansSemi, fontSize: 12, letterSpacing: 0.6, color: colors.accent }}>AT A GLANCE</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={{ flexDirection: 'row', gap: 14 }}>
            <View style={{ gap: 6 }}>
              <Text style={glanceHead}> </Text>
              {(v.impersonal ? ['it'] : ['eu', 'tu', 'ele', 'nós', 'eles']).map((p) => (
                <Text key={p} style={glancePerson}>
                  {p}
                </Text>
              ))}
            </View>
            {TENSES.map((t) => (
              <View key={t.id} style={{ gap: 6, opacity: state.stops[t.unlock] || t.id === 'present' ? 1 : 0.55 }}>
                <Text style={glanceHead}>{t.name}</Text>
                {v.forms[t.id].map((f, p) =>
                  f ? (
                    <View key={p} style={{ height: 22, justifyContent: 'center' }}>
                      <FormText form={f} size={15} />
                    </View>
                  ) : null,
                )}
              </View>
            ))}
          </View>
        </ScrollView>
      </View>

      {TENSES.map((t) => {
        const reached = t.id === 'present' || !!state.stops[t.unlock];
        const rows = v.forms[t.id];
        const all = rows.filter((f) => f !== null).map((f) => ({ text: f.text, clipId: formClipId(f.text) }));
        return (
          <View key={t.id} style={[sheet, !reached && { opacity: 0.75 }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: fonts.sansSemi, fontSize: 16, color: colors.ink }}>
                  {t.name} <Text style={{ fontFamily: fonts.sans, fontSize: 13, color: colors.muted }}>· {t.pt}</Text>
                </Text>
                <Text style={{ fontFamily: fonts.sansSemi, fontSize: 11, color: reached ? colors.good : colors.muted }}>
                  {t.id === 'present' ? 'FROM THE START' : reached ? `UNIT ${t.unit} ✓` : `COMING IN UNIT ${t.unit}`}
                </Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Hear all ${t.name} forms`}
                onPress={() => speakAll(all)}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 6, borderRadius: 999, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, minHeight: 36 }}
              >
                <SpeakerIcon color={colors.accent} size={16} />
                <Text style={{ fontFamily: fonts.sansSemi, fontSize: 13, color: colors.accent }}>Hear all</Text>
              </Pressable>
            </View>
            {rows.map((f, p) =>
              f ? (
                <Pressable
                  key={p}
                  accessibilityRole="button"
                  accessibilityLabel={`${PERSONS[p]}, ${f.text}`}
                  onPress={() => speak(f.text, formClipId(f.text))}
                  onLongPress={() => flag(formClipId(f.text), f.text)}
                  style={({ pressed }) => ({
                    flexDirection: 'row',
                    alignItems: 'center',
                    minHeight: 40,
                    borderTopWidth: 1,
                    borderTopColor: colors.surfaceInset,
                    backgroundColor: pressed ? colors.accentTint : 'transparent',
                  })}
                >
                  <View style={{ width: 128 }}>
                    <Text style={{ fontFamily: fonts.sansMedium, fontSize: 13, color: colors.muted }}>{v.impersonal ? 'it' : PERSONS[p]}</Text>
                    {!v.impersonal ? <Text style={{ fontFamily: fonts.sans, fontSize: 11, color: colors.muted }}>{WHO[p].en}</Text> : null}
                  </View>
                  <View style={{ flex: 1 }}>
                    <FormText form={f} size={18} />
                    <Text style={{ fontFamily: fonts.sans, fontSize: 12, color: colors.muted }}>{englishFor(v.id, t.id, p)}</Text>
                  </View>
                  <SpeakerIcon color={colors.border} size={16} />
                </Pressable>
              ) : null,
            )}
            <Muted>{t.note}</Muted>
          </View>
        );
      })}
    </Screen>
  );
}

function Badge({ bg, ink, label }: { bg: string; ink: string; label: string }) {
  return (
    <View style={{ backgroundColor: bg, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 }}>
      <Text style={{ fontFamily: fonts.sansSemi, fontSize: 12, color: ink }}>{label}</Text>
    </View>
  );
}

const sheet = { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, paddingHorizontal: 14, paddingVertical: 12, gap: 6 } as const;
const glanceHead = { fontFamily: fonts.sansSemi, fontSize: 12, color: colors.muted, height: 18 } as const;
const glancePerson = { fontFamily: fonts.sansMedium, fontSize: 13, color: colors.muted, height: 22, lineHeight: 22 } as const;
