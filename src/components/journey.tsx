// The pieces of "A viagem": tickets, the Validado stamp, punch holes, place pictures and the small
// map of Portugal. Shared by Route, Map, lessons, Gym and Me.
import React from 'react';
import { Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { colors, fonts, radius } from '../theme/tokens.ts';
import { PLACES, PLACE_XY, type PlaceId } from '../course/places.ts';

/** The green rubber stamp a finished stop or place gets. */
export function Stamp({ label = 'Validado', sub, size = 'md', tilt = -6, style }: { label?: string; sub?: string; size?: 'sm' | 'md'; tilt?: number; style?: StyleProp<ViewStyle> }) {
  const sm = size === 'sm';
  return (
    <View
      accessibilityLabel={sub ? `${label}, ${sub}` : label}
      style={[
        {
          transform: [{ rotate: `${tilt}deg` }],
          borderWidth: sm ? 2 : 3,
          borderColor: colors.good,
          borderRadius: sm ? 6 : 10,
          paddingHorizontal: sm ? 6 : 10,
          paddingVertical: sm ? 1 : 4,
          alignItems: 'center',
        },
        style,
      ]}
    >
      <Text style={{ fontFamily: fonts.condBold, fontSize: sm ? 13 : 17, lineHeight: sm ? 17 : 20, color: colors.good }}>{label}</Text>
      {sub ? <Text style={{ fontFamily: fonts.condBold, fontSize: sm ? 12 : 16, lineHeight: sm ? 15 : 19, color: colors.good }}>{sub}</Text> : null}
    </View>
  );
}

export type Hole = 'done' | 'now' | 'todo' | 'wrong';

/** A row of ticket punch holes: one per step. Punched ones are filled. */
export function PunchHoles({ holes, size = 16, style }: { holes: Hole[]; size?: number; style?: StyleProp<ViewStyle> }) {
  const done = holes.filter((h) => h === 'done').length;
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={`${done} of ${holes.length} done`}
      style={[{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.accentTint, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 9 }, style]}
    >
      {holes.map((h, i) => (
        <PunchHole key={i} kind={h} size={size} />
      ))}
    </View>
  );
}

export function PunchHole({ kind, size = 16 }: { kind: Hole; size?: number }) {
  const base = { width: size, height: size, borderRadius: size / 2 };
  if (kind === 'done') return <View style={[base, { backgroundColor: colors.accent }]} />;
  if (kind === 'wrong') return <View style={[base, { backgroundColor: colors.bad }]} />;
  if (kind === 'now') return <View style={[base, { borderWidth: 3, borderColor: colors.tram, backgroundColor: colors.surface }]} />;
  return <View style={[base, { borderWidth: 2, borderColor: colors.borderStrong, backgroundColor: colors.surface }]} />;
}

/**
 * A tram ticket: a dark blue stub on the left with the stop number and its holes, and the body on the right.
 */
export function Ticket({
  number,
  holes,
  children,
  stubColor = colors.accent,
  style,
}: {
  number: string;
  holes?: Hole[];
  children: React.ReactNode;
  stubColor?: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[{ flexDirection: 'row', backgroundColor: colors.surface, borderRadius: radius.lg, borderBottomWidth: 3, borderColor: colors.ledge, overflow: 'hidden' }, style]}>
      <View style={{ width: 78, backgroundColor: stubColor, paddingVertical: 12, alignItems: 'center', gap: 6 }}>
        <Text style={{ fontFamily: fonts.condBold, fontSize: 28, lineHeight: 32, color: stubColor === colors.tram ? colors.tramInk : colors.onAccent }}>{number}</Text>
        {holes?.length ? (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', width: 40, gap: 4, justifyContent: 'center' }}>
            {holes.map((h, i) => (
              <View
                key={i}
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: h === 'done' ? colors.onAccent : 'transparent',
                  borderWidth: 1.5,
                  borderColor: h === 'now' ? colors.tram : 'rgba(255,255,255,0.8)',
                }}
              />
            ))}
          </View>
        ) : null}
      </View>
      {/* the notch between stub and body */}
      <View style={{ position: 'absolute', left: 71, top: -7, width: 14, height: 14, borderRadius: 7, backgroundColor: colors.sky }} />
      <View style={{ position: 'absolute', left: 71, bottom: -7, width: 14, height: 14, borderRadius: 7, backgroundColor: colors.sky }} />
      <View style={{ flex: 1, padding: 14, gap: 8 }}>{children}</View>
    </View>
  );
}

/** A small flat picture of each place, for lists. */
export function PlaceIcon({ id, size = 48, faded = false }: { id: PlaceId; size?: number; faded?: boolean }) {
  const ink = faded ? colors.faint : colors.accent;
  const soft = faded ? '#C7D3E3' : colors.river;
  const warm = faded ? '#E3E7EE' : colors.tram;
  const h = (size * 48) / 52;
  let art: React.ReactNode;
  switch (id) {
    case 'lisboa': // a tram on its hill
      art = (
        <G>
          <Path d="M0 44 L52 30 V48 H0z" fill={soft} />
          <Rect x={14} y={18} width={24} height={18} rx={4} fill={warm} transform="rotate(-15 26 27)" />
          <Rect x={18} y={21} width={7} height={6} rx={1} fill="#FFFFFF" transform="rotate(-15 26 27)" />
          <Rect x={28} y={18} width={7} height={6} rx={1} fill="#FFFFFF" transform="rotate(-15 26 27)" />
          <Path d="M30 14 L36 4" stroke={ink} strokeWidth={2} />
        </G>
      );
      break;
    case 'sintra': // palace towers on the hill
      art = (
        <G>
          <Path d="M0 46 Q26 26 52 46z" fill={soft} />
          <Rect x={12} y={18} width={10} height={20} fill={warm} />
          <Path d="M10 18 Q17 8 24 18z" fill={ink} />
          <Rect x={26} y={12} width={14} height={26} fill={faded ? '#D9DEE7' : '#E07A5F'} />
          <Path d="M24 12 Q33 0 42 12z" fill={ink} />
        </G>
      );
      break;
    case 'obidos': // castle wall
      art = (
        <G>
          <Path d="M4 44 V20 H10 V16 H16 V20 H22 V16 H28 V20 H34 V16 H40 V20 H48 V44z" fill={faded ? '#E3E7EE' : '#FFFFFF'} stroke={ink} strokeWidth={2.5} strokeLinejoin="round" />
          <Path d="M20 44 V34 Q26 28 32 34 V44" fill={soft} />
        </G>
      );
      break;
    case 'coimbra': // the university tower
      art = (
        <G>
          <Rect x={20} y={12} width={12} height={30} fill={ink} />
          <Rect x={22} y={4} width={8} height={10} fill={ink} />
          <Circle cx={26} cy={20} r={3} fill="#FFFFFF" />
          <Rect x={8} y={30} width={36} height={12} fill={soft} />
        </G>
      );
      break;
    case 'aveiro': // a moliceiro boat
      art = (
        <G>
          <Rect x={0} y={34} width={52} height={10} fill={soft} />
          <Path d="M6 30 Q26 40 46 30 L44 34 H8z" fill={warm} />
          <Path d="M6 30 Q2 18 10 14" stroke={ink} strokeWidth={3} fill="none" strokeLinecap="round" />
          <Path d="M26 30 V12 L38 24z" fill="#FFFFFF" stroke={ink} strokeWidth={2} />
        </G>
      );
      break;
    case 'porto': // the iron bridge over the river
      art = (
        <G>
          <Rect x={0} y={34} width={52} height={14} fill={soft} />
          <Path d="M2 36 Q26 6 50 36" stroke={ink} strokeWidth={3.5} fill="none" />
          <Path d="M2 24 H50" stroke={ink} strokeWidth={3} />
          <Path d="M14 24 V30 M26 24 V18 M38 24 V30" stroke={ink} strokeWidth={2} />
        </G>
      );
      break;
    case 'braga': // the zigzag stairs up to the church
      art = (
        <G>
          <Path d="M8 42 H18 V34 H26 V26 H34 V18 H44" stroke={ink} strokeWidth={3} fill="none" />
          <Rect x={38} y={6} width={10} height={12} fill={faded ? '#C7D3E3' : warm} />
        </G>
      );
      break;
    case 'douro': // terraced vineyards
      art = <Path d="M4 40 Q26 30 48 40 M4 32 Q26 22 48 32 M4 24 Q26 14 48 24" stroke={faded ? colors.faint : colors.good} strokeWidth={3} fill="none" />;
      break;
    case 'evora': // the Roman temple's columns
      art = (
        <G>
          <Path d="M6 42 V22 M18 42 V22 M30 42 V22 M42 42 V22" stroke={faded ? colors.faint : ink} strokeWidth={4} />
          <Rect x={2} y={14} width={46} height={8} fill={faded ? '#C7D3E3' : soft} />
          <Rect x={2} y={42} width={46} height={4} fill={faded ? '#C7D3E3' : soft} />
        </G>
      );
      break;
    case 'algarve': // sun, cliffs and sea
      art = (
        <G>
          <Circle cx={38} cy={14} r={8} fill={warm} />
          <Path d="M2 30 Q10 18 20 26 Q24 14 34 30 Z" fill={faded ? '#E3E7EE' : '#E3B98A'} />
          <Rect x={0} y={30} width={52} height={16} fill={soft} />
        </G>
      );
      break;
  }
  return (
    <Svg width={size} height={h} viewBox="0 0 52 48" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {art}
    </Svg>
  );
}

const OUTLINE =
  'M25 13 L34 7 L48 3 L52 15 L68 13 L82 13 L94 10 L104 20 L116 22 L102 36 L91 41 L94 56 L95 66 L88 71 L90 87 L70 88 L80 102 L88 110 L82 119 L78 129 L90 138 L78 146 L71 158 L74 172 L58 178 L34 175 L21 178 L28 158 L27 144 L29 131 L14 130 L3 119 L6 109 L8 97 L19 85 L25 66 L29 49 L28 32 L25 13z';

/** The small map of Portugal with the tram line: done places solid, the rest dotted, you in yellow. */
export function PortugalMap({ current, width = 116 }: { current: number; width?: number }) {
  const pts = PLACES.map((p) => PLACE_XY[p.id]);
  const line = (from: number, to: number) => pts.slice(from, to + 1).map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  const last = pts.length - 1;
  const here = pts[Math.min(current, last)];
  return (
    <Svg width={width} height={(width * 184) / 122} viewBox="-2 0 122 184" accessibilityLabel={`Portugal, with the line from Lisboa to the Algarve. You're in ${PLACES[Math.min(current, last)].name}.`}>
      <Path d={OUTLINE} fill={colors.surfaceInset} stroke={colors.borderStrong} strokeWidth={2} strokeLinejoin="round" />
      {current < last ? <Path d={line(current, last)} stroke={colors.faint} strokeWidth={3} fill="none" strokeDasharray="2 4" strokeLinecap="round" /> : null}
      {current > 0 ? <Path d={line(0, current)} stroke={colors.accent} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
      {pts.map(([x, y], i) =>
        i === current ? null : i === last ? (
          <Circle key={i} cx={x} cy={y} r={5} fill="#FFFFFF" stroke={colors.accent} strokeWidth={3} />
        ) : i < current ? (
          <Circle key={i} cx={x} cy={y} r={3.5} fill={colors.accent} />
        ) : (
          <Circle key={i} cx={x} cy={y} r={3.5} fill="#FFFFFF" stroke={colors.faint} strokeWidth={2} />
        ),
      )}
      <Circle cx={here[0]} cy={here[1]} r={7} fill={colors.tram} stroke="#FFFFFF" strokeWidth={2.5} />
    </Svg>
  );
}
