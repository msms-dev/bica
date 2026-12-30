// Me: your journey. The passport (this week, your place stamps), three plain figures, the postcards
// you've collected, the words you know, and a row into Settings.
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ALL_STOPS, wordById } from '../../course/index.ts';
import { PLACES } from '../../course/places.ts';
import { useStore } from '../../engine/store.tsx';
import { streakDays } from '../../engine/learner.ts';
import { currentPlaceIndex, placeDone } from '../../engine/journey.ts';
import { dayKey } from '../../engine/srs.ts';
import { Screen } from '../../components/ui.tsx';
import { Guarda } from '../../components/Guarda.tsx';
import { MiniPostcard } from '../../components/Postcard.tsx';
import { SettingRow } from '../../components/Sheet.tsx';
import { CheckIcon } from '../../components/icons.tsx';
import { colors, fonts, radius } from '../../theme/tokens.ts';

const DAY = 24 * 60 * 60 * 1000;
const LETTERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function MeScreen() {
  const router = useRouter();
  const { state, now } = useStore();
  const here = currentPlaceIndex(state);
  const visited = PLACES.filter((p, i) => placeDone(state, p) || i <= here);
  const stamped = PLACES.filter((p) => placeDone(state, p));
  // Count the same words the Words you know list shows: ones still in the course.
  const known = Object.entries(state.words).filter(([id]) => wordById[id]);
  const words = known.length;
  const fading = known.filter(([, m]) => m.due <= now).length;
  const stops = ALL_STOPS.filter((s) => state.stops[s.id]).length;

  return (
    <Screen grid>
      <Passport />

      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Figure value={stops} label="stops" />
        <Figure value={words} label="words" />
        <Figure value={stamped.length} label={stamped.length === 1 ? 'place' : 'places'} />
      </View>

      <View style={{ gap: 8 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 4 }}>
          <Text accessibilityRole="header" style={h2}>
            Your postcards
          </Text>
          <Text style={{ fontFamily: fonts.sans, fontSize: 13, color: colors.muted }}>
            {visited.length} of {PLACES.length}
          </Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20 }} contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 8, gap: 12 }}>
          {visited.map((p, i) => (
            <Pressable
              key={p.id}
              accessibilityRole="button"
              accessibilityLabel={`${p.name} postcard`}
              onPress={() => router.push({ pathname: '/arrive/[id]', params: { id: p.id, look: '1' } })}
            >
              <MiniPostcard place={p} tilt={[-3, 2, -2, 3, -1][i % 5]} />
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={card}>
        <SettingRow
          first
          title="Words you know"
          sub={words ? (fading ? `${fading} fading: practise them in the Gym` : 'All fresh. Muito bem!') : 'Finish a stop and its words appear here'}
          value={String(words)}
          onPress={() => router.push('/words')}
        />
      </View>

      <View style={card}>
        <SettingRow first title="Settings" sub="Example words, daily goal, reminder, sound" onPress={() => router.push('/settings')} />
      </View>
    </Screen>
  );
}

/** Your passport: this week's days, and a stamp for every place. Tap a stamp to see its postcard. */
function Passport() {
  const router = useRouter();
  const { state, now } = useStore();
  const streak = streakDays(state, now);
  const here = currentPlaceIndex(state);
  const days = Array.from({ length: 7 }, (_, k) => now - (6 - k) * DAY);
  return (
    <View style={{ backgroundColor: colors.accent, borderRadius: radius.xl, borderBottomWidth: 5, borderColor: colors.accentDark, padding: 18, gap: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ fontFamily: fonts.cond, fontSize: 15, color: '#BFD3EC' }}>Passaporte</Text>
          <Text accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 26, color: colors.onAccent }}>
            Your journey
          </Text>
        </View>
        <Guarda size={50} still tappable={false} />
      </View>

      <View style={{ gap: 6 }}>
        <Text style={{ fontFamily: fonts.bold, fontSize: 15, color: colors.onAccent }}>
          {streak > 0 ? `${streak} day${streak === 1 ? '' : 's'} in a row` : 'Ride today to start a streak'}
        </Text>
        <View style={{ flexDirection: 'row' }} accessibilityLabel={`This week: ${days.filter((d) => (state.xpByDay[dayKey(d)] ?? 0) > 0).length} of 7 days`}>
          {days.map((d, k) => {
            const rode = (state.xpByDay[dayKey(d)] ?? 0) > 0;
            const today = k === 6;
            return (
              <View key={k} style={{ flex: 1, alignItems: 'center', gap: 4 }}>
                <View
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: rode ? (today ? colors.tram : '#F4E3A1') : 'transparent',
                    borderWidth: rode ? 0 : 2,
                    borderStyle: 'dashed',
                    borderColor: today ? colors.tram : '#8FB2DE',
                  }}
                >
                  {rode ? <CheckIcon color={colors.accent} size={16} /> : null}
                </View>
                <Text style={{ fontFamily: today ? fonts.bold : fonts.sansSemi, fontSize: 12, color: today ? colors.onAccent : '#BFD3EC' }}>{LETTERS[new Date(d).getDay()]}</Text>
              </View>
            );
          })}
        </View>
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {PLACES.map((p, i) => {
          const isDone = placeDone(state, p);
          const isHere = i === here && !isDone;
          if (!isDone && !isHere) return null;
          return (
            <Pressable
              key={p.id}
              accessibilityRole="button"
              accessibilityLabel={isDone ? `${p.name} stamp. Open its postcard` : `${p.name}, you're here. Open its postcard`}
              onPress={() => router.push({ pathname: '/arrive/[id]', params: { id: p.id, look: '1' } })}
              style={({ pressed }) => ({
                transform: [{ rotate: `${[-4, 3, -2, 4, -3, 2][i % 6]}deg` }],
                borderWidth: 2,
                borderStyle: isDone ? 'solid' : 'dashed',
                borderColor: isDone ? '#F4E3A1' : '#8FB2DE',
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 6,
                minWidth: 80,
                alignItems: 'center',
                opacity: pressed ? 0.7 : 1,
              })}
            >
              <Text style={{ fontFamily: fonts.condBold, fontSize: 16, color: isDone ? '#F4E3A1' : '#BFD3EC' }}>{p.name}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function Figure({ value, label }: { value: number; label: string }) {
  return (
    <View style={{ flex: 1, backgroundColor: colors.surface, borderRadius: radius.lg, borderBottomWidth: 3, borderColor: colors.ledge, paddingVertical: 10, alignItems: 'center' }}>
      <Text style={{ fontFamily: fonts.condBold, fontSize: 26, color: colors.accent }}>{value}</Text>
      <Text style={{ fontFamily: fonts.sansSemi, fontSize: 13, color: colors.muted }}>{label}</Text>
    </View>
  );
}

const h2 = { fontFamily: fonts.bold, fontSize: 17, color: colors.ink } as const;
const card = { backgroundColor: colors.surface, borderRadius: radius.lg, borderBottomWidth: 3, borderColor: colors.ledge, overflow: 'hidden' } as const;
