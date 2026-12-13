// One unit drawn as a winding tram line (on the Route and on each unit's page). Finished stops are blue, the next stop is yellow,
// and every stop is tagged with the part of the sentence it teaches.
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Svg, { Polyline } from 'react-native-svg';
import { useRouter } from 'expo-router';
import type { UnitEntry } from '../course/index.ts';
import { useStore } from '../engine/store.tsx';
import { colors, fonts, radius } from '../theme/tokens.ts';
import { CheckIcon } from './icons.tsx';
import { PartTag } from './bica.tsx';

const ROW = 104;
const TOP = 44;
const XS = [0.5, 0.78, 0.5, 0.22];

export function TramLine({
  unit,
  selected,
  onSelect,
}: {
  unit: UnitEntry;
  /** The stop whose card is open. */
  selected?: string | null;
  /** When given, tapping a stop selects it instead of opening the lesson. */
  onSelect?: (stopId: string) => void;
}) {
  const router = useRouter();
  const { state } = useStore();
  const [w, setW] = useState(0);
  const stops = unit.stops;
  const nextIndex = stops.findIndex((s) => !state.stops[s.id]);
  const height = TOP + stops.length * ROW;
  const pts = stops.map((_, i) => ({ x: XS[i % XS.length] * w, y: TOP + i * ROW }));
  const doneUpTo = nextIndex === -1 ? stops.length - 1 : nextIndex;

  return (
    <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ height }}>
      {w > 0 ? (
        <>
          <Svg width={w} height={height} style={{ position: 'absolute' }}>
            <Polyline
              points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
              fill="none"
              stroke={colors.border}
              strokeWidth={6}
              strokeDasharray="2 10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {doneUpTo > 0 ? (
              <Polyline
                points={pts.slice(0, doneUpTo + 1).map((p) => `${p.x},${p.y}`).join(' ')}
                fill="none"
                stroke={colors.accent}
                strokeWidth={6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : null}
          </Svg>
          {stops.map((stop, i) => {
            const done = !!state.stops[stop.id];
            const isNext = i === nextIndex;
            const size = isNext ? 68 : 52;
            const p = pts[i];
            const labelRight = XS[i % XS.length] <= 0.5;
            const labelW = labelRight ? w - p.x - size / 2 - 14 : p.x - size / 2 - 14;
            const isSel = selected === stop.id;
            const open = () => (onSelect ? onSelect(stop.id) : router.push({ pathname: '/stop/[id]', params: { id: stop.id } }));
            return (
              <React.Fragment key={stop.id}>
                <Pressable
                  onPress={open}
                  accessibilityRole="button"
                  accessibilityLabel={`Stop ${stop.id}, ${stop.title}${done ? ', done' : isNext ? ', next stop' : ''}`}
                  style={{
                    position: 'absolute',
                    left: p.x - size / 2,
                    top: p.y - size / 2,
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: done ? colors.accent : isNext ? colors.tram : colors.surface,
                    borderWidth: isSel ? 4 : done || isNext ? 0 : 2,
                    borderColor: isSel ? colors.ink : colors.border,
                    shadowColor: done ? colors.accentDark : isNext ? colors.tramDark : 'transparent',
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 1,
                    shadowRadius: 0,
                    elevation: done || isNext ? 3 : 0,
                  }}
                >
                  {done ? (
                    <CheckIcon color={colors.onAccent} size={22} />
                  ) : (
                    <Text style={{ fontFamily: fonts.sansSemi, fontSize: isNext ? 18 : 15, color: isNext ? colors.ink : colors.muted }}>{stop.id}</Text>
                  )}
                </Pressable>
                <Pressable
                  onPress={open}
                  style={{
                    position: 'absolute',
                    top: p.y - 26,
                    width: Math.max(110, labelW),
                    ...(labelRight ? { left: p.x + size / 2 + 12 } : { left: p.x - size / 2 - 12 - Math.max(110, labelW) }),
                    backgroundColor: isNext ? colors.tramTint : colors.surface,
                    borderWidth: isNext || isSel ? 2 : 1,
                    borderColor: isSel ? colors.ink : isNext ? colors.tram : colors.border,
                    borderRadius: radius.md,
                    paddingHorizontal: 10,
                    paddingVertical: 8,
                    gap: 4,
                  }}
                >
                  <Text numberOfLines={2} style={{ fontFamily: isNext ? fonts.sansSemi : fonts.sansMedium, fontSize: 13, lineHeight: 17, color: colors.ink }}>
                    {stop.title}
                  </Text>
                  <PartTag part={stop.adds} />
                  {isNext ? <Text style={{ fontFamily: fonts.sansMedium, fontSize: 11, color: colors.tramInk }}>Next stop</Text> : null}
                </Pressable>
              </React.Fragment>
            );
          })}
        </>
      ) : null}
    </View>
  );
}
