// Gym: daily practice built only from what you've learned on your Route, fading words first.
import { Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { sentenceById, wordById } from '../../course/index.ts';
import { useStore } from '../../engine/store.tsx';
import { dueCount, gymQueue } from '../../engine/learner.ts';
import { Bar, Button, Muted, Screen } from '../../components/ui.tsx';
import { SpeakButton } from '../../components/bica.tsx';
import { colors, fonts, partColor, radius } from '../../theme/tokens.ts';
import { ChevronIcon } from '../../components/icons.tsx';
import { Ticket } from '../../components/journey.tsx';

export default function GymScreen() {
  const router = useRouter();
  const { state, now } = useStore();
  const queue = gymQueue(state, now, 10);
  const due = dueCount(state, now);
  const words = gymQueue({ ...state, sentences: {} }, now, 6);
  const empty = queue.length === 0;

  return (
    <Screen grid>
      <View style={{ gap: 4 }}>
        <Text accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 26, color: colors.accent }}>
          Ginásio
        </Text>
        <Text style={{ fontFamily: fonts.sansSemi, fontSize: 15, lineHeight: 21, color: colors.inkSoft }}>Practise what you've learned, from every place you've been.</Text>
      </View>

      {empty ? (
        <View style={card}>
          <Text style={{ fontFamily: fonts.bold, fontSize: 18, color: colors.ink }}>Nothing to practise yet</Text>
          <Muted>Finish your first stop on your Route and its words and sentences come here.</Muted>
          <Button label="Go to my Route" onPress={() => router.navigate('/')} />
        </View>
      ) : (
        <Ticket number={String(queue.length)} stubColor={colors.tram}>
          <Text style={{ fontFamily: fonts.bold, fontSize: 18, color: colors.ink }}>Today&apos;s mix</Text>
          <Text style={{ fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.inkSoft }}>
            {queue.length} drills, about {Math.max(2, Math.round(queue.length * 0.6))} minutes. {due > 0 ? `${due} fading words come first.` : 'Weakest words first.'}
          </Text>
          <Button label="Start practice" onPress={() => router.push('/gym/session')} />
        </Ticket>
      )}

      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/verbs')}
        style={({ pressed }) => ({
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          backgroundColor: colors.accent,
          borderRadius: radius.lg,
          borderBottomWidth: pressed ? 1 : 4,
          marginTop: pressed ? 3 : 0,
          borderColor: colors.accentDark,
          paddingHorizontal: 18,
          paddingVertical: 20,
        })}
      >
        <View style={{ width: 64, height: 64, borderRadius: 14, backgroundColor: partColor.verb.fill, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontFamily: fonts.condBold, fontSize: 24, color: partColor.verb.ink }}>-ar</Text>
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={{ fontFamily: fonts.bold, fontSize: 20, color: colors.onAccent }}>Verb cheat sheet</Text>
          <Text style={{ fontFamily: fonts.sans, fontSize: 15, lineHeight: 21, color: '#BFD3EC' }}>Every verb, every form, with the endings in colour.</Text>
        </View>
        <ChevronIcon color={colors.onAccent} />
      </Pressable>

      {words.length ? (
        <View style={card}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontFamily: fonts.bold, fontSize: 16, color: colors.ink }}>Fading first</Text>
            <Muted>memory</Muted>
          </View>
          {words.map((it) => {
            const w = wordById[it.id] ?? null;
            const s = w ? null : sentenceById[it.id];
            const text = w ? (w.gender ? `${w.gender === 'f' ? 'a' : 'o'} ${w.pt}` : w.pt) : s?.pt ?? it.id;
            return (
              <View key={it.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44 }}>
                <Text style={{ fontFamily: fonts.bold, fontSize: 17, color: colors.ink, width: 110 }} numberOfLines={1}>
                  {text}
                </Text>
                <Bar value={it.strength} color={it.strength < 0.35 ? colors.warn : it.strength < 0.7 ? colors.tramDark : colors.good} />
                <SpeakButton text={text} clipId={it.id} />
              </View>
            );
          })}
        </View>
      ) : null}
    </Screen>
  );
}

const card = { backgroundColor: colors.surface, borderRadius: radius.lg, borderBottomWidth: 3, borderColor: colors.ledge, padding: 16, gap: 10 } as const;
