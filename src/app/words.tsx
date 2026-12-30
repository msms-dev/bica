// Words you know: every word from your finished stops, in its word colour, with how strong it is.
// Fading words come first, with a button straight into the Gym. Tap a word to hear it.
import { useMemo, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { wordById, type Part } from '../course/index.ts';
import { fold } from '../course/verbSearch.ts';
import { strength } from '../engine/srs.ts';
import { useStore } from '../engine/store.tsx';
import { speak } from '../audio/speak.ts';
import { BackHeader, Button, Screen } from '../components/ui.tsx';
import { colors, fonts, partColor, radius } from '../theme/tokens.ts';

type Filter = 'all' | 'fading' | Part;
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fading', label: 'Fading' },
  { id: 'noun', label: 'Nouns' },
  { id: 'verb', label: 'Verbs' },
  { id: 'adjective', label: 'Describing' },
  { id: 'pronoun', label: 'Pronouns' },
  { id: 'little', label: 'Little words' },
];

type Item = { id: string; pt: string; en: string; part: Part; strength: number; fading: boolean };

/** A noun with its little word in front (o café, a água), so you learn them together. */
const withArticle = (id: string) => {
  const w = wordById[id];
  return w.part === 'noun' && w.gender ? `${w.gender === 'f' ? 'a' : 'o'} ${w.pt}` : w.pt;
};

export default function WordsScreen() {
  const router = useRouter();
  const { state, now } = useStore();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const items: Item[] = useMemo(
    () =>
      Object.entries(state.words)
        .filter(([id]) => wordById[id])
        .map(([id, m]) => ({ id, pt: withArticle(id), en: wordById[id].en, part: wordById[id].part, strength: strength(m, now), fading: m.due <= now })),
    [state.words, now],
  );
  const fadingCount = items.filter((i) => i.fading).length;
  const q = fold(query);
  const shown = items.filter(
    (i) => (filter === 'all' || (filter === 'fading' ? i.fading : i.part === filter)) && (!q || fold(i.pt).includes(q) || fold(i.en).includes(q)),
  );
  const fading = shown.filter((i) => i.fading).sort((a, b) => a.strength - b.strength);
  const strong = shown.filter((i) => !i.fading).sort((a, b) => b.strength - a.strength);

  return (
    <Screen
      footer={
        fadingCount ? <Button kind="go" label={`Practise the ${fadingCount} fading word${fadingCount === 1 ? '' : 's'}`} onPress={() => router.push('/gym/session')} /> : undefined
      }
    >
      <BackHeader crumb="Me" />
      <View style={{ gap: 2 }}>
        <Text accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 28, color: colors.accent }}>
          Words you know
        </Text>
        <Text style={{ fontFamily: fonts.sans, fontSize: 15, color: colors.muted }}>
          {items.length ? `${items.length} words. Tap one to hear it.` : 'Finish a stop and its words appear here.'}
        </Text>
      </View>

      {items.length ? (
        <>
          <View style={{ flexDirection: 'row', alignItems: 'center', minHeight: 50, paddingHorizontal: 14, backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 2, borderBottomWidth: 4, borderColor: colors.border }}>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search your words"
              placeholderTextColor="#7A8294"
              accessibilityLabel="Search your words, in Portuguese or English"
              autoCapitalize="none"
              autoCorrect={false}
              style={{ flex: 1, fontFamily: fonts.sans, fontSize: 17, color: colors.ink, paddingVertical: 10, outlineWidth: 0 }}
            />
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {FILTERS.map((f) => {
              const on = f.id === filter;
              return (
                <Pressable
                  key={f.id}
                  accessibilityRole="button"
                  accessibilityState={{ selected: on }}
                  onPress={() => setFilter(f.id)}
                  style={{ minHeight: 36, paddingHorizontal: 12, justifyContent: 'center', borderRadius: 999, borderWidth: 2, borderColor: on ? colors.accent : colors.border, backgroundColor: on ? colors.accent : colors.surface }}
                >
                  <Text style={{ fontFamily: fonts.bold, fontSize: 14, color: on ? colors.onAccent : colors.muted }}>{f.label}</Text>
                </Pressable>
              );
            })}
          </View>
          {fading.length ? <List title="Fading" right="practise these" items={fading} /> : null}
          {strong.length ? <List title={fading.length ? 'Going strong' : 'Your words'} items={strong} /> : null}
          {!fading.length && !strong.length ? <Text style={{ fontFamily: fonts.sans, fontSize: 15, color: colors.muted }}>No words match.</Text> : null}
        </>
      ) : null}
    </Screen>
  );
}

function List({ title, right, items }: { title: string; right?: string; items: Item[] }) {
  return (
    <View style={{ gap: 8 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 4 }}>
        <Text accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 17, color: colors.ink }}>
          {title}
        </Text>
        {right ? <Text style={{ fontFamily: fonts.sans, fontSize: 13, color: colors.muted }}>{right}</Text> : null}
      </View>
      <View style={{ backgroundColor: colors.surface, borderRadius: radius.lg, borderBottomWidth: 3, borderColor: colors.ledge, overflow: 'hidden' }}>
        {items.map((i, n) => {
          const c = partColor[i.part];
          const bar = i.strength < 0.35 ? colors.bad : i.strength < 0.7 ? colors.tramDark : colors.good;
          return (
            <Pressable
              key={i.id}
              accessibilityRole="button"
              accessibilityLabel={`${i.pt}, ${i.en}. Memory ${Math.round(i.strength * 100)} percent`}
              onPress={() => void speak(wordById[i.id].pt, i.id)}
              style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 54, paddingHorizontal: 14, borderTopWidth: n ? 1 : 0, borderTopColor: colors.surfaceInset, backgroundColor: pressed ? colors.accentTint : 'transparent' })}
            >
              <View style={{ backgroundColor: c.fill, borderRadius: 8, paddingHorizontal: 9, paddingVertical: 3 }}>
                <Text style={{ fontFamily: fonts.bold, fontSize: 17, color: c.ink }}>{i.pt}</Text>
              </View>
              <Text numberOfLines={1} style={{ flex: 1, fontFamily: fonts.sans, fontSize: 14, color: colors.muted }}>
                {i.en}
              </Text>
              <View style={{ width: 56, height: 8, borderRadius: 4, backgroundColor: colors.surfaceInset, overflow: 'hidden' }}>
                <View style={{ width: `${Math.max(6, Math.round(i.strength * 100))}%`, height: 8, backgroundColor: bar }} />
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
