// Verbs: search first (English, the verb, or any form you've seen), the tenses on a timeline from past to
// future, the most used verbs, then every verb by family with its endings shown once.
import { useMemo, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Svg, { Circle, Path } from 'react-native-svg';
import { conjugate, endings, englishFor, MODELS, TENSES, VERB_IDS, type Tense, type VerbSheet } from '../../course/verbs.ts';
import { searchVerbs } from '../../course/verbSearch.ts';
import { useStore } from '../../engine/store.tsx';
import { BackHeader, Rich, Screen } from '../../components/ui.tsx';
import { CheatSheetIntro, FormText, TenseLine, tenseInfo } from '../../components/verbs.tsx';
import { ChevronIcon } from '../../components/icons.tsx';
import { colors, fonts, radius } from '../../theme/tokens.ts';

const MOST_USED = ['ser', 'estar', 'ter', 'ir'];
type Filter = 'all' | 'irregular' | 'ar' | 'er' | 'ir';
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'irregular', label: 'Irregular' },
  { id: 'ar', label: '-ar' },
  { id: 'er', label: '-er' },
  { id: 'ir', label: '-ir' },
];

const openVerb = (router: ReturnType<typeof useRouter>, id: string, tense?: Tense) =>
  router.push({ pathname: '/verbs/[id]', params: tense ? { id, tense } : { id } });

export default function VerbsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ family?: string }>();
  const { state } = useStore();
  const [query, setQuery] = useState('');
  const [tense, setTense] = useState<Tense>('present');
  const [filter, setFilter] = useState<Filter>((['ar', 'er', 'ir', 'irregular'] as string[]).includes(params.family ?? '') ? (params.family as Filter) : 'all');
  const sheets = useMemo(() => VERB_IDS.map(conjugate), []);
  const results = useMemo(() => searchVerbs(query), [query]);
  const info = tenseInfo(tense);
  const reached = tense === 'present' || !!state.stops[info.unlock];

  const regular = (g: 'ar' | 'er' | 'ir') => sheets.filter((v) => !v.irregular && v.group === g);
  const groups: { id: Filter; title: string; note?: string; verbs: VerbSheet[]; family?: 'ar' | 'er' | 'ir' }[] = [
    { id: 'irregular', title: 'Irregular', note: 'They break the pattern somewhere. Learn these by heart.', verbs: sheets.filter((v) => v.irregular && (filter === 'irregular' || !MOST_USED.includes(v.id))) },
    { id: 'ar', title: '-ar verbs', note: `follow ${MODELS.ar}`, verbs: regular('ar'), family: 'ar' },
    { id: 'er', title: '-er verbs', note: `follow ${MODELS.er}`, verbs: regular('er'), family: 'er' },
    { id: 'ir', title: '-ir verbs', note: `follow ${MODELS.ir}`, verbs: regular('ir'), family: 'ir' },
  ];

  return (
    <Screen>
      <BackHeader crumb="Gym" />
      <View style={{ gap: 2 }}>
        <Text accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 30, color: colors.accent }}>
          Verbs
        </Text>
        <Text style={{ fontFamily: fonts.sans, fontSize: 15, color: colors.muted }}>
          {sheets.length} verbs in {TENSES.length} tenses. Tap one to see every form.
        </Text>
      </View>

      <SearchBox value={query} onChange={setQuery} />

      {query.trim() ? (
        <Results query={query} results={results} onOpen={(id, t) => openVerb(router, id, t)} />
      ) : (
        <>
          <CheatSheetIntro />

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 4 }}>
            <Text style={h2}>Tense</Text>
            <Pressable accessibilityRole="button" onPress={() => router.push('/verbs/tenses')} hitSlop={8}>
              <Text style={{ fontFamily: fonts.bold, fontSize: 14, color: colors.accent }}>What are tenses?</Text>
            </Pressable>
          </View>
          <View style={[card, { padding: 12, gap: 10 }]}>
            <TenseLine value={tense} onChange={setTense} />
            <View style={{ backgroundColor: colors.accentTint, borderRadius: radius.md, padding: 12, gap: 4 }}>
              <Text style={{ fontFamily: fonts.sans, fontSize: 15, lineHeight: 21, color: colors.ink }}>
                <Text style={{ fontFamily: fonts.bold }}>{info.name}</Text>
                <Text style={{ color: colors.muted }}> ({info.pt})</Text>: {lowerFirst(info.note)}
              </Text>
              {!reached ? (
                <Text style={{ fontFamily: fonts.sansMedium, fontSize: 13, color: colors.muted }}>You&apos;ll learn it in unit {info.unit}. You can look ahead now.</Text>
              ) : null}
            </View>
          </View>

          {filter === 'all' ? (
            <>
              <Heading title="Most used" right="learn these first" />
              <View style={card}>
                {MOST_USED.map((id, n) => (
                  <VerbRow key={id} v={conjugate(id)} tense={tense} first={n === 0} onPress={() => openVerb(router, id, tense)} />
                ))}
              </View>
            </>
          ) : null}

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
            {FILTERS.map((f) => {
              const on = f.id === filter;
              return (
                <Pressable
                  key={f.id}
                  accessibilityRole="button"
                  accessibilityState={{ selected: on }}
                  onPress={() => setFilter(f.id)}
                  style={{
                    minHeight: 38,
                    paddingHorizontal: 14,
                    justifyContent: 'center',
                    borderRadius: 999,
                    borderWidth: 2,
                    borderColor: on ? colors.accent : colors.border,
                    backgroundColor: on ? colors.accent : colors.surface,
                  }}
                >
                  <Text style={{ fontFamily: fonts.bold, fontSize: 14, color: on ? colors.onAccent : colors.muted }}>{f.label}</Text>
                </Pressable>
              );
            })}
          </View>

          {groups
            .filter((g) => filter === 'all' || filter === g.id)
            .map((g) =>
              g.verbs.length ? (
                <View key={g.id} style={{ gap: 8 }}>
                  <Heading title={g.title} right={g.note && g.family ? g.note : undefined} />
                  {g.note && !g.family ? <Text style={{ fontFamily: fonts.sans, fontSize: 14, color: colors.muted, marginTop: -6 }}>{g.note}</Text> : null}
                  <View style={card}>
                    {g.family ? <Endings group={g.family} tense={tense} /> : null}
                    {g.verbs.map((v, n) => (
                      <VerbRow key={v.id} v={v} tense={tense} first={n === 0 && !g.family} onPress={() => openVerb(router, v.id, tense)} />
                    ))}
                  </View>
                </View>
              ) : null,
            )}
        </>
      )}
    </Screen>
  );
}

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

function SearchBox({ value, onChange }: { value: string; onChange: (s: string) => void }) {
  const [focused, setFocused] = useState(false);
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        minHeight: 52,
        paddingHorizontal: 14,
        backgroundColor: colors.surface,
        borderRadius: radius.lg,
        borderWidth: 2,
        borderBottomWidth: focused ? 2 : 4,
        borderColor: focused ? colors.accent : colors.border,
      }}
    >
      <Svg width={20} height={20} viewBox="0 0 24 24" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Circle cx={11} cy={11} r={7} stroke={colors.accent} strokeWidth={2.4} fill="none" />
        <Path d="M16.5 16.5L21 21" stroke={colors.accent} strokeWidth={2.4} strokeLinecap="round" />
      </Svg>
      <TextInput
        value={value}
        onChangeText={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="Search: eat, comer, fui…"
        placeholderTextColor="#7A8294"
        accessibilityLabel="Search verbs, in English or Portuguese, or a form you've seen"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        clearButtonMode="never"
        style={{ flex: 1, fontFamily: value ? fonts.sansSemi : fonts.sans, fontSize: 17, color: colors.ink, paddingVertical: 10, outlineWidth: 0 }}
      />
      {value ? (
        <Pressable accessibilityRole="button" accessibilityLabel="Clear search" onPress={() => onChange('')} hitSlop={10} style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: colors.borderStrong, alignItems: 'center', justifyContent: 'center' }}>
          <Svg width={10} height={10} viewBox="0 0 10 10">
            <Path d="M1 1l8 8M9 1L1 9" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" />
          </Svg>
        </Pressable>
      ) : null}
    </View>
  );
}

function Results({ query, results, onOpen }: { query: string; results: ReturnType<typeof searchVerbs>; onOpen: (id: string, tense?: Tense) => void }) {
  const { verbs, forms, note } = results;
  const formVerbs = [...new Set(forms.map((h) => h.verb.id))];
  const others = verbs.filter((v) => !formVerbs.includes(v.id));
  if (!forms.length && !verbs.length) {
    return (
      <View style={[card, { padding: 16, gap: 6 }]}>
        <Text style={h2}>No verbs match “{query.trim()}”</Text>
        <Text style={{ fontFamily: fonts.sans, fontSize: 15, lineHeight: 21, color: colors.muted }}>
          Try the English (eat, go), the start of the verb (com), or a form you&apos;ve seen, like fui or tenho.
        </Text>
      </View>
    );
  }
  return (
    <View style={{ gap: 10 }}>
      {forms.length ? (
        <>
          <Heading title={`${forms[0].text} is a form of ${formVerbs.length === 1 ? 'this verb' : `${formVerbs.length} verbs`}`} />
          {formVerbs.map((id) => {
            const hits = forms.filter((h) => h.verb.id === id);
            const v = hits[0].verb;
            return (
              <View key={id} style={[card, { padding: 14, gap: 8 }]}>
                <Pressable accessibilityRole="button" onPress={() => onOpen(id, hits[0].tense)} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={{ flex: 1, fontFamily: fonts.bold, fontSize: 18, color: colors.ink }}>
                    {v.infinitive} <Text style={{ fontFamily: fonts.sans, fontSize: 15, color: colors.muted }}>{v.en}</Text>
                  </Text>
                  {v.irregular ? <Tag label="irregular" /> : null}
                  <ChevronIcon color={colors.muted} size={16} />
                </Pressable>
                {hits.map((h) => (
                  <Pressable
                    key={`${h.tense}${h.person}`}
                    accessibilityRole="button"
                    onPress={() => onOpen(id, h.tense)}
                    style={({ pressed }) => ({ backgroundColor: colors.accentTint, borderRadius: radius.md, paddingHorizontal: 12, paddingVertical: 10, opacity: pressed ? 0.7 : 1 })}
                  >
                    <Text style={{ fontFamily: fonts.sans, fontSize: 16, color: colors.ink }}>
                      <Text style={{ fontFamily: fonts.bold, color: v.forms[h.tense][h.person]?.irregular ? colors.bad : colors.ink }}>{h.text}</Text> ={' '}
                      <Text style={{ fontFamily: fonts.bold }}>{h.en}</Text>
                      <Text style={{ color: colors.muted }}>
                        {'  '}
                        {v.impersonal ? 'it' : PERSON_SHORT[h.person]}, {tenseInfo(h.tense).name}
                      </Text>
                    </Text>
                  </Pressable>
                ))}
              </View>
            );
          })}
        </>
      ) : null}
      {note ? (
        <View style={{ backgroundColor: colors.tramTint, borderRadius: radius.lg, padding: 14 }}>
          <Rich text={note} style={{ fontSize: 15, lineHeight: 22 }} />
        </View>
      ) : null}
      {others.length ? (
        <>
          <Heading title={`${others.length} ${others.length === 1 ? 'verb' : 'verbs'}`} />
          <View style={card}>
            {others.slice(0, 30).map((v, n) => (
              <VerbRow key={v.id} v={v} tense="present" first={n === 0} onPress={() => onOpen(v.id)} />
            ))}
          </View>
        </>
      ) : null}
      <Text style={{ fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.muted }}>
        Search in English or Portuguese, or type any form you&apos;ve seen, like fui or tenho.
      </Text>
    </View>
  );
}

const PERSON_SHORT = ['eu', 'tu', 'ele / ela / você', 'nós', 'eles / elas / vocês'];

function VerbRow({ v, tense, first, onPress }: { v: VerbSheet; tense: Tense; first: boolean; onPress: () => void }) {
  const p = v.impersonal ? 2 : 0;
  const form = v.forms[tense][p];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${v.infinitive}, ${v.en}${form ? `. ${v.impersonal ? 'it' : 'eu'}: ${form.text}, ${englishFor(v.id, tense, p)}` : ''}`}
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        minHeight: 58,
        paddingHorizontal: 14,
        borderTopWidth: first ? 0 : 1,
        borderTopColor: colors.surfaceInset,
        backgroundColor: pressed ? colors.accentTint : 'transparent',
      })}
    >
      <View style={{ flex: 1, gap: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Text style={{ fontFamily: fonts.bold, fontSize: 18, color: colors.ink }}>{v.infinitive}</Text>
          {v.irregular ? <Tag label="irregular" /> : null}
          {v.reflexive ? <Tag label="with se" tone="pronoun" /> : null}
        </View>
        <Text numberOfLines={1} style={{ fontFamily: fonts.sans, fontSize: 13, color: colors.muted }}>
          {v.en}
        </Text>
      </View>
      {form ? (
        <View style={{ alignItems: 'flex-end', maxWidth: '45%' }}>
          <Text style={{ fontFamily: fonts.sans, fontSize: 12, color: '#7A8294' }}>{v.impersonal ? 'it' : 'eu'}</Text>
          <FormText form={form} size={17} />
        </View>
      ) : null}
      <ChevronIcon color={colors.faint} size={16} />
    </Pressable>
  );
}

/** The family's endings in the chosen tense, shown once at the top of its list. */
function Endings({ group, tense }: { group: 'ar' | 'er' | 'ir'; tense: Tense }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, paddingHorizontal: 14, paddingVertical: 10, backgroundColor: colors.warnTint }}>
      <Text style={{ fontFamily: fonts.bold, fontSize: 14, color: colors.ink }}>{tenseInfo(tense).name}:</Text>
      {tense === 'goingTo' ? (
        <Text style={{ fontFamily: fonts.sans, fontSize: 14, color: colors.ink }}>
          <Text style={{ fontFamily: fonts.bold, color: colors.bad }}>vou, vais, vai, vamos, vão</Text> + the verb as it is
        </Text>
      ) : (
        <Text style={{ fontFamily: fonts.bold, fontSize: 14, color: '#B8471A' }}>{endings(group, tense).join(', ')}</Text>
      )}
    </View>
  );
}

function Tag({ label, tone = 'bad' }: { label: string; tone?: 'bad' | 'pronoun' }) {
  const bad = tone === 'bad';
  return (
    <View style={{ backgroundColor: bad ? colors.badTint : '#E4DAFF', borderRadius: 6, paddingHorizontal: 6, paddingVertical: 1 }}>
      <Text style={{ fontFamily: fonts.bold, fontSize: 12, color: bad ? colors.badInk : '#4A2F96' }}>{label}</Text>
    </View>
  );
}

function Heading({ title, right }: { title: string; right?: string }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 6 }}>
      <Text accessibilityRole="header" style={h2}>
        {title}
      </Text>
      {right ? <Text style={{ fontFamily: fonts.sans, fontSize: 13, color: colors.muted }}>{right}</Text> : null}
    </View>
  );
}

const h2 = { fontFamily: fonts.bold, fontSize: 17, color: colors.ink } as const;
const card = { backgroundColor: colors.surface, borderRadius: radius.lg, borderBottomWidth: 3, borderColor: colors.ledge, overflow: 'hidden' } as const;
