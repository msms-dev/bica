// One verb: one tense at a time, with tabs to switch. Each row is a person with its English, the form
// (ending in orange, irregular forms in red) and its English, and you can tap any row to hear it.
import { useEffect, useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { conjugate, englishFor, formClipId, PERSONS, TENSES, VERB_IDS, type Tense } from '../../course/verbs.ts';
import { useStore } from '../../engine/store.tsx';
import { speak, speakAll } from '../../audio/speak.ts';
import { prefetch } from '../../audio/cache.ts';
import { BackHeader, Screen } from '../../components/ui.tsx';
import { SpeakButton, useFlagClip } from '../../components/bica.tsx';
import { ENDING, FormText, TenseTabs, TIMELINE, tenseInfo, WHO } from '../../components/verbs.tsx';
import { SpeakerIcon } from '../../components/icons.tsx';
import { colors, fonts, partColor, radius } from '../../theme/tokens.ts';

export default function VerbScreen() {
  const flag = useFlagClip();
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string; tense?: string }>();
  const { state } = useStore();
  const id = VERB_IDS.includes(params.id) ? params.id : VERB_IDS[0];
  const v = useMemo(() => conjugate(id), [id]);
  const [tense, setTense] = useState<Tense>(TENSES.some((t) => t.id === params.tense) ? (params.tense as Tense) : 'present');
  const info = tenseInfo(tense);
  const reached = tense === 'present' || !!state.stops[info.unlock];
  const rows = v.forms[tense];
  const anyIrregular = rows.some((f) => f?.irregular);
  const sameEndings = useMemo(
    () => VERB_IDS.map(conjugate).filter((o) => o.id !== v.id && !o.irregular && !o.reflexive && !o.impersonal && o.group === v.group),
    [v],
  );

  useEffect(() => {
    prefetch([v.id, ...TENSES.flatMap((t) => v.forms[t.id].map((f) => (f ? formClipId(f.text) : undefined)))]);
  }, [v]);

  const all = rows.filter((f) => f !== null).map((f) => ({ text: f.text, clipId: formClipId(f.text) }));

  return (
    <Screen>
      <BackHeader crumb="Verbs" />
      <View style={{ gap: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Text style={{ fontFamily: fonts.bold, fontSize: 38, color: colors.ink }}>{v.infinitive}</Text>
          <SpeakButton text={v.infinitive} clipId={v.id} />
        </View>
        <Text style={{ fontFamily: fonts.sans, fontSize: 17, color: colors.muted }}>{v.en}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
          <Badge bg={partColor.verb.fill} ink={partColor.verb.ink} label={`-${v.group} verb`} />
          {v.irregular ? <Badge bg={colors.badTint} ink={colors.badInk} label="irregular" /> : <Badge bg={colors.goodTint} ink={colors.goodInk} label="regular" />}
          {v.reflexive ? <Badge bg={partColor.pronoun.fill} ink={partColor.pronoun.ink} label="with se" /> : null}
        </View>
      </View>

      {v.note ? (
        <View style={{ backgroundColor: colors.accentTint, borderRadius: radius.md, padding: 12 }}>
          <Text style={{ fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.ink }}>{v.note}</Text>
        </View>
      ) : null}

      <TenseTabs value={tense} onChange={setTense} />

      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ fontFamily: fonts.bold, fontSize: 16, color: colors.ink }}>
            {info.name} <Text style={{ fontFamily: fonts.sans, color: colors.muted }}>· {info.pt}</Text>
          </Text>
          <Text style={{ fontFamily: fonts.sans, fontSize: 15, lineHeight: 21, color: colors.inkSoft }}>{info.note}</Text>
          {!reached ? <Text style={{ fontFamily: fonts.sansMedium, fontSize: 13, color: colors.muted }}>You&apos;ll learn it in unit {info.unit}.</Text> : null}
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Hear all ${info.name} forms`}
          onPress={() => speakAll(all)}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 6, borderRadius: 999, borderWidth: 2, borderColor: colors.border, backgroundColor: colors.surface, paddingHorizontal: 12, minHeight: 38 }}
        >
          <SpeakerIcon color={colors.accent} size={16} />
          <Text style={{ fontFamily: fonts.bold, fontSize: 13, color: colors.accent }}>Hear all</Text>
        </Pressable>
      </View>

      <View style={card}>
        {rows.map((f, p) =>
          f ? (
            <Pressable
              key={p}
              accessibilityRole="button"
              accessibilityLabel={`${v.impersonal ? 'it' : PERSONS[p]}, ${f.text}, ${englishFor(v.id, tense, p)}`}
              onPress={() => speak(f.text, formClipId(f.text))}
              onLongPress={() => flag(formClipId(f.text), f.text)}
              style={({ pressed }) => ({
                flexDirection: 'row',
                alignItems: 'center',
                minHeight: 58,
                paddingHorizontal: 14,
                paddingVertical: 6,
                borderTopWidth: p ? 1 : 0,
                borderTopColor: colors.surfaceInset,
                backgroundColor: pressed ? colors.accentTint : 'transparent',
              })}
            >
              <View style={{ width: 112, paddingRight: 8 }}>
                <Text style={{ fontFamily: fonts.bold, fontSize: 15, color: partColor.pronoun.ink }}>{v.impersonal ? 'it' : PERSONS[p]}</Text>
                {!v.impersonal ? <Text style={{ fontFamily: fonts.sans, fontSize: 12, color: colors.muted }}>{WHO[p].en}</Text> : null}
              </View>
              <View style={{ flex: 1 }}>
                <FormText form={f} size={20} />
                <Text style={{ fontFamily: fonts.sans, fontSize: 13, color: colors.muted }}>{englishFor(v.id, tense, p)}</Text>
              </View>
              <SpeakerIcon color={colors.borderStrong} size={18} />
            </Pressable>
          ) : null,
        )}
      </View>

      {anyIrregular ? (
        <View style={{ backgroundColor: colors.badTint, borderRadius: radius.lg, padding: 14 }}>
          <Text style={{ fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.badInk }}>
            <Text style={{ fontFamily: fonts.bold }}>Red</Text> means it breaks the pattern: learn these by heart.
            {tense === 'past' && (v.id === 'ir' || v.id === 'ser') ? ` They are the same as ${v.id === 'ir' ? 'ser' : 'ir'} in Did.` : ''}
          </Text>
        </View>
      ) : tense !== 'goingTo' ? (
        <Text style={{ fontFamily: fonts.sans, fontSize: 13, color: colors.muted }}>
          <Text style={{ fontFamily: fonts.bold, color: ENDING }}>Orange</Text> is the ending that changes with who.
        </Text>
      ) : (
        <Text style={{ fontFamily: fonts.sans, fontSize: 13, color: colors.muted }}>The present of ir, then the verb exactly as it is.</Text>
      )}

      {v.irregular ? (
        <>
          <Text style={h2}>{v.impersonal ? 'it' : 'eu'} in every tense</Text>
          <View style={card}>
            {TIMELINE.slice()
              .sort((a, b) => TENSES.findIndex((t) => t.id === a) - TENSES.findIndex((t) => t.id === b))
              .map((t, n) => {
                const f = v.forms[t][v.impersonal ? 2 : 0];
                const on = t === tense;
                return f ? (
                  <Pressable
                    key={t}
                    accessibilityRole="button"
                    accessibilityLabel={`${tenseInfo(t).name}: ${f.text}. Show this tense`}
                    onPress={() => setTense(t)}
                    style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 46, paddingHorizontal: 14, borderTopWidth: n ? 1 : 0, borderTopColor: colors.surfaceInset, backgroundColor: on ? colors.accentTint : 'transparent' }}
                  >
                    <Text style={{ fontFamily: on ? fonts.bold : fonts.sansSemi, fontSize: 15, color: on ? colors.ink : colors.muted }}>{tenseInfo(t).name}</Text>
                    <FormText form={f} size={17} />
                  </Pressable>
                ) : null;
              })}
          </View>
        </>
      ) : sameEndings.length ? (
        <>
          <Text style={h2}>Same endings as {v.infinitive}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {sameEndings.slice(0, 5).map((o) => (
              <Chip key={o.id} label={o.infinitive} onPress={() => router.push({ pathname: '/verbs/[id]', params: { id: o.id, tense } })} />
            ))}
            <Chip label={`All -${v.group} verbs ›`} onPress={() => router.push({ pathname: '/verbs', params: { family: v.group } })} />
          </View>
        </>
      ) : null}
    </Screen>
  );
}

function Chip({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => ({ minHeight: 40, paddingHorizontal: 12, justifyContent: 'center', borderRadius: radius.md, borderWidth: 2, borderColor: colors.border, backgroundColor: pressed ? colors.accentTint : colors.surface })}
    >
      <Text style={{ fontFamily: fonts.bold, fontSize: 15, color: colors.ink }}>{label}</Text>
    </Pressable>
  );
}

function Badge({ bg, ink, label }: { bg: string; ink: string; label: string }) {
  return (
    <View style={{ backgroundColor: bg, borderRadius: 8, paddingHorizontal: 9, paddingVertical: 3 }}>
      <Text style={{ fontFamily: fonts.bold, fontSize: 13, color: ink }}>{label}</Text>
    </View>
  );
}

const h2 = { fontFamily: fonts.bold, fontSize: 17, color: colors.ink, marginTop: 6 } as const;
const card = { backgroundColor: colors.surface, borderRadius: radius.lg, borderBottomWidth: 3, borderColor: colors.ledge, overflow: 'hidden' } as const;
