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

export default function GymScreen() {
  const router = useRouter();
  const { state, now } = useStore();
  const queue = gymQueue(state, now, 10);
  const due = dueCount(state, now);
  const words = gymQueue({ ...state, sentences: {} }, now, 6);
  const empty = queue.length === 0;

  return (
    <Screen grid>
      <View>
        <Text style={{ fontFamily: fonts.serif, fontSize: 26, color: colors.accent }}>Ginásio</Text>
        <Muted>Daily practice, only from stops you've done</Muted>
      </View>

      {empty ? (
        <View style={card}>
          <Text style={{ fontFamily: fonts.sansSemi, fontSize: 18, color: colors.ink }}>Nothing to practise yet</Text>
          <Muted>Finish your first stop on your Route and its words and sentences come here.</Muted>
          <Button label="Go to my Route" onPress={() => router.navigate('/')} />
        </View>
      ) : (
        <View style={[card, { borderWidth: 2, borderColor: '#F0C9B6' }]}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontFamily: fonts.sansSemi, fontSize: 12, letterSpacing: 0.6, color: colors.warn }}>TODAY&apos;S WORKOUT</Text>
            <Text style={{ fontFamily: fonts.sansSemi, fontSize: 12, color: colors.warn }}>{due} due</Text>
          </View>
          <Text style={{ fontFamily: fonts.sansSemi, fontSize: 21, color: colors.ink }}>
            {queue.length} drills · about {Math.max(2, Math.round(queue.length * 0.6))} min
          </Text>
          <Button label="Start workout" onPress={() => router.push('/gym/session')} style={{ backgroundColor: colors.tram }} />
        </View>
      )}

      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Drill title="Listen and tap" detail="Hear a sentence, build it" />
        <Drill title="Build from memory" detail="English to Portuguese" />
        <Drill title="Gender sprint" detail="o or a?" />
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Drill title="Listen only" detail="What does it mean?" />
        <Drill title="Fix the ending" detail="fria or frio?" />
        <Drill title="Verb forms" detail="tu + comer = ?" />
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/verbs')}
        style={({ pressed }) => [card, { flexDirection: 'row', alignItems: 'center', gap: 12, opacity: pressed ? 0.7 : 1 }]}
      >
        <View style={{ width: 44, height: 44, borderRadius: 10, backgroundColor: partColor.verb.fill, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontFamily: fonts.serif, fontSize: 18, color: partColor.verb.ink }}>-ar</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: fonts.sansSemi, fontSize: 16, color: colors.ink }}>Verb cheat sheet</Text>
          <Muted>Every verb, every form, with the endings in colour.</Muted>
        </View>
        <ChevronIcon color={colors.muted} />
      </Pressable>
      <Muted>Say it joins the Gym when Bica has its own app build.</Muted>

      {words.length ? (
        <View style={card}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Muted>Fading first</Muted>
            <Muted>memory</Muted>
          </View>
          {words.map((it) => {
            const w = wordById[it.id] ?? null;
            const s = w ? null : sentenceById[it.id];
            const text = w ? (w.gender ? `${w.gender === 'f' ? 'a' : 'o'} ${w.pt}` : w.pt) : s?.pt ?? it.id;
            return (
              <View key={it.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44 }}>
                <Text style={{ fontFamily: fonts.serif, fontSize: 17, color: colors.ink, width: 110 }} numberOfLines={1}>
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

function Drill({ title, detail }: { title: string; detail: string }) {
  return (
    <View style={{ flex: 1, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: 10, gap: 4, minHeight: 86 }}>
      <Text style={{ fontFamily: fonts.sansSemi, fontSize: 13, color: colors.ink }}>{title}</Text>
      <Muted>{detail}</Muted>
    </View>
  );
}

const card = { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, padding: 16, gap: 10 } as const;
