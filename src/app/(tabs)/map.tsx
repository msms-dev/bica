// Map: the whole journey on one screen. Every line, grouped in four sections, with progress dots.
import { Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ALL_STOPS, SECTIONS, UNITS } from '../../course/index.ts';
import { useStore } from '../../engine/store.tsx';
import { nextStop } from '../../engine/learner.ts';
import { Bar, Muted, Screen } from '../../components/ui.tsx';
import { colors, fonts, partColor, radius } from '../../theme/tokens.ts';
import type { Part } from '../../course/types.ts';

const sectionColor: Record<string, string> = {
  Foundations: colors.accent,
  'Building sentences': colors.warn,
  'Moving in time': colors.good,
  Fluency: '#6B4E9B',
};

/** The part of speech a unit mostly adds, for its stripe. */
function mainPart(stops: { adds: string }[]): Part | null {
  const counts: Record<string, number> = {};
  for (const s of stops) if (s.adds in partColor) counts[s.adds] = (counts[s.adds] ?? 0) + 1;
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  return (top?.[0] as Part) ?? null;
}

export default function MapScreen() {
  const router = useRouter();
  const { state } = useStore();
  const next = nextStop(state, ALL_STOPS);
  const done = ALL_STOPS.filter((s) => state.stops[s.id]).length;

  return (
    <Screen grid>
      <View>
        <Text style={{ fontFamily: fonts.serif, fontSize: 26, color: colors.accent }}>A viagem</Text>
        <Muted>The whole journey · tap a line to open it</Muted>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Bar value={ALL_STOPS.length ? done / ALL_STOPS.length : 0} height={8} />
        <Text style={{ fontFamily: fonts.sansSemi, fontSize: 12, color: colors.ink }}>
          {done} / {ALL_STOPS.length} stops
        </Text>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {(Object.keys(partColor) as Part[]).map((p) => (
          <Text key={p} style={{ fontFamily: fonts.sansSemi, fontSize: 11, color: partColor[p].ink }}>
            ■ {partColor[p].label}
          </Text>
        ))}
      </View>

      <View style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, paddingHorizontal: 12, paddingBottom: 8 }}>
        {SECTIONS.map((section) => (
          <View key={section}>
            <Text style={{ fontFamily: fonts.sansSemi, fontSize: 11, letterSpacing: 0.8, color: sectionColor[section], paddingTop: 12, paddingBottom: 4 }}>
              {section.toUpperCase()}
            </Text>
            {UNITS.filter((u) => u.section === section).map((u) => {
              const here = next?.unit === u.id;
              const part = mainPart(u.stops);
              return (
                <Pressable
                  key={u.id}
                  onPress={() => router.push({ pathname: '/unit/[id]', params: { id: String(u.id) } })}
                  accessibilityRole="button"
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 8,
                    minHeight: 44,
                    marginHorizontal: -8,
                    paddingHorizontal: 8,
                    borderRadius: 8,
                    backgroundColor: here ? colors.tramTint : 'transparent',
                  }}
                >
                  <View style={{ width: 4, height: 22, borderRadius: 2, backgroundColor: part ? partColor[part].bar : colors.ink }} />
                  <Text numberOfLines={1} style={{ flex: 1, fontFamily: here ? fonts.sansSemi : fonts.sans, fontSize: 14, color: u.stops.length ? colors.ink : colors.muted }}>
                    {u.id} · {u.title}
                    {here ? ' · you are here' : ''}
                  </Text>
                  {u.stops.length ? (
                    <View style={{ flexDirection: 'row', gap: 4 }}>
                      {u.stops.map((s) => {
                        const isDone = !!state.stops[s.id];
                        const isNext = next?.id === s.id;
                        return (
                          <View
                            key={s.id}
                            style={{
                              width: 9,
                              height: 9,
                              borderRadius: 5,
                              backgroundColor: isDone ? colors.accent : isNext ? colors.tram : '#E3DDD0',
                            }}
                          />
                        );
                      })}
                    </View>
                  ) : (
                    <Muted>soon</Muted>
                  )}
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>
      <Muted>Nothing is locked. Jump into any line. Earlier lines help with later ones.</Muted>
    </Screen>
  );
}
