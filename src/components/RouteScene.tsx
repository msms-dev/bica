// The Route's hillside: one unit's stops as a tram track winding up a hill in the place you're in,
// with that place's landmark behind. Finished stops are blue with a tick, the next stop is yellow
// with the guarda-freio waiting on it, and the track ends at the next unit. Every stop can be tapped.
import React, { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import type { UnitEntry } from '../course/index.ts';
import { placeOfUnit, type PlaceId } from '../course/places.ts';
import { useStore } from '../engine/store.tsx';
import { colors, fonts } from '../theme/tokens.ts';
import { CheckIcon } from './icons.tsx';
import { Guarda, type Mood } from './Guarda.tsx';

const ROW = 88;
const XS = [0.34, 0.6, 0.42, 0.24, 0.5, 0.72, 0.46];
const SKY_TOP = 50;
const BOTTOM = 120;

/** A smooth path through points (Catmull-Rom turned into curves). */
function smooth(pts: { x: number; y: number }[]): string {
  if (pts.length < 2) return '';
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${c1.x.toFixed(1)} ${c1.y.toFixed(1)} ${c2.x.toFixed(1)} ${c2.y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

export function RouteScene({
  unit,
  selected,
  onSelect,
  onEnd,
  mood,
  onNextY,
}: {
  /** Where the next stop sits, from the top of the scene, so the screen can scroll to it. */
  onNextY?: (y: number) => void;
  unit: UnitEntry;
  selected: string | null;
  onSelect: (stopId: string) => void;
  /** Tapping the end of the track: the next unit. */
  onEnd?: () => void;
  mood: Mood;
}) {
  const { state } = useStore();
  const [w, setW] = useState(0);
  const stops = unit.stops;
  const nextIndex = stops.findIndex((s) => !state.stops[s.id]);
  const n = stops.length;
  const height = SKY_TOP + (n + 1) * ROW + BOTTOM;
  // First stop at the bottom, the end of the line at the top right.
  const pts = stops.map((_, i) => ({ x: XS[i % XS.length] * w, y: height - BOTTOM - i * ROW }));
  const end = { x: w * 0.78, y: height - BOTTOM - n * ROW + 20 };
  const startPt = { x: w * 0.18, y: height - 30 };
  const track = smooth([startPt, ...pts, end]);
  const place = placeOfUnit(unit.id).id;
  const focusY = nextIndex === -1 ? end.y : pts[nextIndex]?.y;
  useEffect(() => {
    if (w > 0 && focusY != null) onNextY?.(focusY);
  }, [w, focusY, onNextY]);

  return (
    <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ height, marginHorizontal: -20 }}>
      {w > 0 ? (
        <>
          <Svg width={w} height={height} style={{ position: 'absolute' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            <Backdrop place={place} w={w} h={height} />
            <Path d={track} stroke="#5A6170" strokeWidth={11} fill="none" strokeLinecap="round" />
            <Path d={track} stroke="#FFFFFF" strokeWidth={3} fill="none" strokeDasharray="4 7" />
          </Svg>

          {onEnd ? (
            <Pressable
              onPress={onEnd}
              accessibilityRole="button"
              accessibilityLabel={`End of this line. Open unit ${unit.id + 1}`}
              style={{ position: 'absolute', left: end.x - 24, top: end.y - 24, width: 48, height: 48, borderRadius: 24, backgroundColor: colors.surface, borderBottomWidth: 3, borderColor: colors.ledge, alignItems: 'center', justifyContent: 'center' }}
            >
              <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={colors.accent} strokeWidth={2} strokeLinejoin="round">
                <Path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
              </Svg>
            </Pressable>
          ) : null}

          {stops.map((stop, i) => {
            const done = !!state.stops[stop.id];
            const isNext = i === nextIndex;
            const size = isNext ? 72 : 56;
            const p = pts[i];
            const isSel = selected === stop.id;
            return (
              <React.Fragment key={stop.id}>
                <Pressable
                  onPress={() => onSelect(stop.id)}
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
                    borderWidth: isSel ? 4 : done || isNext ? 0 : 3,
                    borderColor: isSel ? colors.ink : colors.borderStrong,
                    borderBottomWidth: isSel ? 4 : done || isNext ? 5 : 3,
                    borderBottomColor: isSel ? colors.ink : done ? colors.accentDark : isNext ? colors.tramDark : colors.borderStrong,
                  }}
                >
                  {done ? (
                    <CheckIcon color={colors.onAccent} size={24} />
                  ) : (
                    <Text style={{ fontFamily: fonts.condBold, fontSize: isNext ? 20 : 16, color: isNext ? colors.tramInk : colors.muted }}>{stop.id}</Text>
                  )}
                </Pressable>
                {isNext ? (
                  <View style={{ position: 'absolute', left: p.x - 28, top: p.y - size / 2 - 60 }}>
                    <Guarda size={56} mood={mood} hops={1} />
                  </View>
                ) : null}
              </React.Fragment>
            );
          })}
        </>
      ) : null}
    </View>
  );
}

/** Sky, sun, hills, small white houses and the place's landmark, all flat. */
function Backdrop({ place, w, h }: { place: PlaceId; w: number; h: number }) {
  const water = place === 'porto' || place === 'coimbra' || place === 'aveiro' || place === 'douro' || place === 'lisboa' || place === 'algarve';
  const hillTop = SKY_TOP + 120;
  return (
    <G>
      <Rect x={0} y={0} width={w} height={h} fill={colors.sky} />
      <Circle cx={w * 0.84} cy={SKY_TOP + 30} r={28} fill="#FFF3C7" />
      <Path d={`M0 ${hillTop + 80} Q${w * 0.35} ${hillTop - 40} ${w * 0.7} ${hillTop + 30} T${w} ${hillTop} V${h} H0z`} fill="#C9DDF3" />
      <Path d={`M0 ${hillTop + 260} Q${w * 0.5} ${hillTop + 120} ${w} ${hillTop + 220} V${h} H0z`} fill="#E6EFFA" />
      <Path d={`M0 ${h - 260} Q${w * 0.4} ${h - 360} ${w} ${h - 300} V${h} H0z`} fill="#F4F8FC" />
      <Landmark place={place} x={w * 0.68} y={hillTop + 20} />
      {[0.1, 0.82, 0.14, 0.86].map((fx, i) => (
        <House key={i} x={w * fx} y={hillTop + 120 + i * ((h - hillTop - 300) / 4)} />
      ))}
      {water ? <Rect x={0} y={h - 70} width={w} height={70} fill={colors.river} /> : null}
      {place === 'porto' || place === 'douro' ? (
        <G>
          <Path d={`M0 ${h - 70} Q${w / 2} ${h - 220} ${w} ${h - 70}`} stroke="#5A6170" strokeWidth={6} fill="none" />
          <Path d={`M0 ${h - 118} H${w}`} stroke="#5A6170" strokeWidth={5} />
          {[0.28, 0.39, 0.5, 0.61, 0.72].map((t) => (
            <Path key={t} d={`M${w * t} ${h - 118} V${h - 70 - 300 * t * (1 - t)}`} stroke="#5A6170" strokeWidth={3} />
          ))}
        </G>
      ) : null}
    </G>
  );
}

function House({ x, y }: { x: number; y: number }) {
  return (
    <G>
      <Path d={`M${x - 20} ${y} L${x} ${y - 14} L${x + 20} ${y}z`} fill="#B9CBE2" />
      <Rect x={x - 18} y={y} width={36} height={34} fill="#FFFFFF" stroke="#D3DEEC" strokeWidth={1.5} />
    </G>
  );
}

/** Each place's big landmark, in soft blues so the track and stops stay on top. */
export function Landmark({ place, x, y }: { place: PlaceId; x: number; y: number }) {
  const c = '#9FB6D3';
  const dark = colors.accent;
  switch (place) {
    case 'lisboa': // castle on the hill
      return <Path d={`M${x - 50} ${y + 40} V${y} h12 v-10 h12 v10 h12 v-10 h12 v10 h12 v-10 h12 v10 h14 V${y + 40}z`} fill={c} />;
    case 'sintra': // palace towers
      return (
        <G>
          <Rect x={x - 40} y={y - 10} width={26} height={50} fill="#F2C9A0" />
          <Path d={`M${x - 44} ${y - 10} Q${x - 27} ${y - 40} ${x - 10} ${y - 10}z`} fill={c} />
          <Rect x={x - 6} y={y - 30} width={34} height={70} fill="#F4B9A8" />
          <Path d={`M${x - 10} ${y - 30} Q${x + 11} ${y - 66} ${x + 32} ${y - 30}z`} fill={c} />
        </G>
      );
    case 'obidos': // town walls
      return <Path d={`M${x - 70} ${y + 40} V${y} h14 v-10 h14 v10 h14 v-10 h14 v10 h14 v-10 h14 v10 h14 v-10 h14 v10 h14 V${y + 40}z`} fill="#FFFFFF" stroke={c} strokeWidth={3} />;
    case 'coimbra': // the university tower
      return (
        <G>
          <Rect x={x - 70} y={y + 10} width={120} height={36} fill="#FFFFFF" stroke={c} strokeWidth={2} />
          {[0, 1, 2, 3].map((i) => (
            <Rect key={i} x={x - 58 + i * 28} y={y + 20} width={10} height={14} fill={c} />
          ))}
          <Rect x={x - 22} y={y - 70} width={26} height={80} fill={dark} />
          <Circle cx={x - 9} cy={y - 50} r={7} fill="#FFFFFF" />
        </G>
      );
    case 'aveiro': // striped beach houses
      return (
        <G>
          {[0, 1, 2].map((i) => (
            <G key={i}>
              <Path d={`M${x - 60 + i * 40} ${y} l18 -20 l18 20z`} fill={c} />
              <Rect x={x - 60 + i * 40} y={y} width={36} height={40} fill="#FFFFFF" />
              {[0, 1, 2, 3].map((k) => (
                <Rect key={k} x={x - 60 + i * 40} y={y + 4 + k * 10} width={36} height={4} fill={i === 1 ? '#F4B9A8' : '#9FC1EA'} />
              ))}
            </G>
          ))}
        </G>
      );
    case 'porto': // the Clérigos tower
      return (
        <G>
          <Path d={`M${x - 10} ${y + 40} V${y - 80} l10 -24 l10 24 V${y + 40}z`} fill={c} />
          <Rect x={x - 70} y={y + 10} width={30} height={30} fill="#FFFFFF" />
          <Rect x={x + 30} y={y} width={26} height={40} fill="#FFF3C7" />
        </G>
      );
    case 'braga': // zigzag stairs to the church
      return (
        <G>
          <Path d={`M${x - 70} ${y + 40} h20 v-14 h20 v-14 h20 v-14 h20 v-14 h20`} stroke={c} strokeWidth={6} fill="none" />
          <Rect x={x + 16} y={y - 50} width={34} height={36} fill="#FFFFFF" stroke={c} strokeWidth={3} />
          <Path d={`M${x + 12} ${y - 50} l21 -18 l21 18z`} fill={c} />
        </G>
      );
    case 'douro': // terraced vineyards
      return (
        <G>
          {[0, 1, 2, 3].map((i) => (
            <Path key={i} d={`M${x - 90} ${y + 40 - i * 16} Q${x} ${y + 20 - i * 16} ${x + 90} ${y + 40 - i * 16}`} stroke="#A8D3B2" strokeWidth={6} fill="none" />
          ))}
        </G>
      );
    case 'evora': // the Roman temple
      return (
        <G>
          <Rect x={x - 60} y={y - 26} width={110} height={12} fill={c} />
          {[0, 1, 2, 3, 4].map((i) => (
            <Rect key={i} x={x - 54 + i * 24} y={y - 14} width={8} height={50} fill={c} />
          ))}
          <Rect x={x - 64} y={y + 36} width={118} height={10} fill={c} />
        </G>
      );
    case 'algarve': // golden cliffs
      return <Path d={`M${x - 80} ${y + 46} Q${x - 70} ${y - 10} ${x - 30} ${y + 10} Q${x - 10} ${y - 30} ${x + 30} ${y} Q${x + 60} ${y - 20} ${x + 80} ${y + 46}z`} fill="#E8C89E" />;
  }
}
