// Map: the journey around Portugal. A small map of the country, then every place on the tram line.
// The place you're in is open with its units; tap any other place to open it, and a unit to see its stops.
import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Pressable, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useRouter } from 'expo-router';
import { ALL_STOPS } from '../../course/index.ts';
import { PLACES, unitsOfPlace, type PlaceId } from '../../course/places.ts';
import { useStore } from '../../engine/store.tsx';
import { nextStop } from '../../engine/learner.ts';
import { currentPlaceIndex, placeDone, unitDone } from '../../engine/journey.ts';
import { Screen } from '../../components/ui.tsx';
import { PlaceIcon, PortugalMap, PunchHole, Stamp, type Hole } from '../../components/journey.tsx';
import { colors, fonts, radius } from '../../theme/tokens.ts';

export default function MapScreen() {
  const router = useRouter();
  const { state } = useStore();
  const next = nextStop(state, ALL_STOPS);
  const here = currentPlaceIndex(state);
  const [open, setOpen] = useState<PlaceId | 'none' | null>(null);
  const [showEarlier, setShowEarlier] = useState(false);
  const openId = open ?? PLACES[here].id;
  // Each time a place opens, its units' arrows nudge once, to show they open.
  const nudge = useNudge(openId);
  const placesDone = PLACES.filter((p) => placeDone(state, p)).length;
  const last = PLACES[PLACES.length - 1];
  const after = PLACES[here + 1];

  // Older finished places fold into one line, so the place you're in stays near the top.
  const folded = showEarlier ? 0 : Math.max(0, here - 2);
  const foldedNames = PLACES.slice(0, folded).map((p) => p.name);

  const headline =
    here === PLACES.length - 1
      ? `You're in ${last.called}, the end of the line.`
      : `You're in ${PLACES[here].name}. ${after ? `${after.name} is next. ` : ''}The line ends in ${last.called}.`;

  return (
    <Screen grid>
      <View style={{ flexDirection: 'row', gap: 14 }}>
        <View style={{ padding: 8, backgroundColor: colors.surface, borderRadius: radius.lg, borderBottomWidth: 4, borderColor: colors.ledge }}>
          <PortugalMap current={here} width={116} />
        </View>
        <View style={{ flex: 1, justifyContent: 'space-between', paddingVertical: 4 }}>
          <View style={{ gap: 6 }}>
            <Text accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 26, lineHeight: 30, color: colors.accent }}>
              A viagem
            </Text>
            <Text style={{ fontFamily: fonts.sansSemi, fontSize: 16, lineHeight: 21, color: colors.ink }}>{headline}</Text>
          </View>
          <View style={{ gap: 6, paddingTop: 10 }}>
            <Text style={{ fontFamily: fonts.sansSemi, fontSize: 14, color: colors.inkSoft }}>
              {placesDone} of {PLACES.length} places
            </Text>
            <View style={{ flexDirection: 'row', gap: 3 }}>
              {PLACES.map((p, i) => (
                <View
                  key={p.id}
                  style={{ flex: 1, height: 10, borderRadius: 5, backgroundColor: placeDone(state, p) ? colors.accent : i === here ? colors.tram : colors.surface }}
                />
              ))}
            </View>
          </View>
        </View>
      </View>

      <View style={{ paddingLeft: 26, gap: 8 }}>
        <View style={{ position: 'absolute', left: 7, top: 6, bottom: 20, width: 6, borderRadius: 3, backgroundColor: colors.borderStrong }} />

        {folded > 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${listNames(foldedNames)} done. Show them`}
            onPress={() => setShowEarlier(true)}
            style={{ minHeight: 32, justifyContent: 'center' }}
          >
            <Dot kind="done" />
            <Text style={{ fontFamily: fonts.sansSemi, fontSize: 14, color: colors.inkSoft }}>{listNames(foldedNames)} done</Text>
          </Pressable>
        ) : null}

        {PLACES.slice(folded).map((p, k) => {
          const i = k + folded;
          const done = placeDone(state, p);
          const isHere = i === here;
          const isOpen = openId === p.id;
          const units = unitsOfPlace(p);
          const range = units.length === 1 ? `Unit ${units[0].id}` : `Units ${units[0].id} to ${units[units.length - 1].id}`;
          const future = !done && !isHere;
          const end = i === PLACES.length - 1;
          return (
            <View
              key={p.id}
              style={{
                backgroundColor: future ? colors.bg : colors.surface,
                borderRadius: radius.md,
                borderWidth: isHere ? 3 : future ? 2 : 0,
                borderStyle: future && !end ? 'dashed' : 'solid',
                borderColor: isHere ? colors.tram : end && future ? colors.borderStrong : colors.ledge,
                borderBottomWidth: isHere ? 6 : future ? 2 : 3,
                ...(isHere ? { borderBottomColor: colors.tramDark } : null),
              }}
            >
              <Dot kind={done ? 'done' : isHere ? 'here' : end ? 'end' : 'todo'} top={isHere ? 24 : 18} />
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ expanded: isOpen }}
                accessibilityLabel={`${p.name}, ${range}${done ? ', done' : isHere ? ", you're here" : ''}`}
                onPress={() => setOpen(isOpen ? 'none' : p.id)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  minHeight: 52,
                  paddingLeft: 6,
                  backgroundColor: isHere ? colors.tramTint : 'transparent',
                  borderTopLeftRadius: radius.md,
                  borderTopRightRadius: radius.md,
                  ...(isOpen ? null : { borderBottomLeftRadius: radius.md, borderBottomRightRadius: radius.md }),
                }}
              >
                <PlaceIcon id={p.id} size={future ? 40 : 46} faded={future} />
                <View style={{ flex: 1, paddingHorizontal: 8, paddingVertical: 6 }}>
                  <Text style={{ fontFamily: fonts.bold, fontSize: isHere ? 18 : 16, color: end && future ? colors.accent : future ? colors.inkSoft : colors.ink }}>
                    {end && future ? `${p.name}, the end of the line` : p.name}
                  </Text>
                  <Text style={{ fontFamily: fonts.sansSemi, fontSize: 13, color: isHere ? '#6B4E00' : colors.muted }}>
                    {range}
                    {isHere ? ", you're here" : ''}
                  </Text>
                </View>
                {done ? <Stamp size="sm" style={{ marginRight: 12 }} /> : null}
              </Pressable>
              {isOpen ? (
                <View style={{ paddingHorizontal: 10, paddingTop: 6, paddingBottom: 10, gap: 6 }}>
                  {units.map((u) => {
                    const hole: Hole = unitDone(state, u) ? 'done' : next?.unit === u.id ? 'now' : 'todo';
                    const doneStops = u.stops.filter((s) => state.stops[s.id]).length;
                    return (
                      <Pressable
                        key={u.id}
                        accessibilityRole="button"
                        accessibilityLabel={`Open unit ${u.id}, ${u.title}, ${doneStops} of ${u.stops.length} stops done`}
                        onPress={() => router.push({ pathname: '/unit/[id]', params: { id: String(u.id) } })}
                        style={({ pressed }) => ({
                          flexDirection: 'row',
                          alignItems: 'center',
                          minHeight: 48,
                          gap: 10,
                          paddingLeft: 10,
                          paddingRight: 6,
                          backgroundColor: hole === 'now' ? colors.tramTint : colors.surfaceInset,
                          borderRadius: radius.md,
                          borderBottomWidth: pressed ? 1 : 3,
                          borderBottomColor: hole === 'now' ? colors.tram : colors.ledge,
                          marginTop: pressed ? 2 : 0,
                        })}
                      >
                        <PunchHole kind={hole} size={16} />
                        <View style={{ flex: 1 }}>
                          <Text
                            numberOfLines={1}
                            style={{ fontFamily: hole === 'now' ? fonts.bold : fonts.sansSemi, fontSize: 15, color: hole === 'todo' ? colors.inkSoft : colors.ink }}
                          >
                            {u.id}. {u.title}
                          </Text>
                          <Text style={{ fontFamily: fonts.cond, fontSize: 13, color: colors.muted }}>
                            {doneStops} of {u.stops.length} stops
                          </Text>
                        </View>
                        <OpenArrow nudge={nudge} />
                      </Pressable>
                    );
                  })}
                </View>
              ) : null}
            </View>
          );
        })}
      </View>
      <Text style={{ fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.inkSoft }}>
        Nothing is locked. Open any place and jump into a unit. Earlier places help with later ones.
      </Text>
    </Screen>
  );
}

function listNames(names: string[]): string {
  if (names.length <= 1) return names.join('');
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

/** The stop dot on the tram line, beside each place. */
function Dot({ kind, top = 8 }: { kind: 'done' | 'here' | 'todo' | 'end'; top?: number }) {
  const size = kind === 'end' ? 20 : 16;
  return (
    <View
      style={{
        position: 'absolute',
        left: kind === 'end' ? -27 : -25,
        top: top - size / 2,
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: kind === 'done' ? colors.accent : kind === 'here' ? colors.tram : colors.surface,
        borderWidth: kind === 'end' ? 5 : kind === 'todo' ? 3 : 0,
        borderColor: kind === 'end' ? colors.accent : colors.borderStrong,
      }}
    />
  );
}

/** A value that nudges right and back twice whenever `key` changes (still if Reduce Motion is on). */
function useNudge(key: string): Animated.Value {
  const [v] = useState(() => new Animated.Value(0));
  useEffect(() => {
    let cancelled = false;
    void AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (reduce || cancelled) return;
      const bump = Animated.sequence([
        Animated.timing(v, { toValue: 1, duration: 180, easing: Easing.out(Easing.quad), useNativeDriver: true }),
        Animated.timing(v, { toValue: 0, duration: 220, easing: Easing.in(Easing.quad), useNativeDriver: true }),
      ]);
      Animated.sequence([Animated.delay(350), bump, bump]).start();
    });
    return () => {
      cancelled = true;
    };
  }, [key, v]);
  return v;
}

/** "Open" with an arrow, on each unit row. */
function OpenArrow({ nudge }: { nudge: Animated.Value }) {
  const x = nudge.interpolate({ inputRange: [0, 1], outputRange: [0, 6] });
  return (
    <Animated.View style={{ flexDirection: 'row', alignItems: 'center', gap: 2, transform: [{ translateX: x }] }}>
      <Text style={{ fontFamily: fonts.bold, fontSize: 14, color: colors.accent }}>Open</Text>
      <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={colors.accent} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M9 6l6 6-6 6" />
      </Svg>
    </Animated.View>
  );
}
