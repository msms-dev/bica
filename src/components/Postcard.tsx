// A postcard of a place: its landmark, the yellow tram crossing, and a stamp from where you came from.
import { Text, View } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import type { Place } from '../course/places.ts';
import { colors, fonts, radius } from '../theme/tokens.ts';
import { Landmark } from './RouteScene.tsx';
import { Stamp } from './journey.tsx';
import { Rich } from './ui.tsx';

export function Postcard({ place, caption, badge, from, tilt = -2 }: { place: Place; caption: string; badge?: string; from?: Place; tilt?: number }) {
  const w = 300;
  const h = 170;
  return (
    <View style={{ transform: [{ rotate: `${tilt}deg` }], alignSelf: 'center', width: '100%', maxWidth: 360 }}>
      <View style={{ backgroundColor: colors.surface, borderRadius: 6, padding: 10, paddingBottom: 12, gap: 10, borderBottomWidth: 6, borderColor: colors.accentDark }}>
        <View style={{ borderRadius: 2, overflow: 'hidden', aspectRatio: w / h }}>
          <PostcardArt place={place} />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingHorizontal: 4 }}>
          <Text style={{ flex: 1, fontFamily: fonts.bold, fontSize: 16, color: colors.ink }}>{caption}</Text>
          {badge ? (
            <View style={{ borderWidth: 2, borderColor: colors.accent, borderRadius: radius.sm, paddingHorizontal: 8, paddingVertical: 2 }}>
              <Text style={{ fontFamily: fonts.condBold, fontSize: 14, color: colors.accent }}>{badge}</Text>
            </View>
          ) : null}
        </View>
      </View>
      {from ? <Stamp sub={from.name} tilt={8} style={{ position: 'absolute', right: -8, top: -14, backgroundColor: 'rgba(255,255,255,0.92)' }} /> : null}
    </View>
  );
}

/** "Sabias que?": one short, checked fact about a place. */
export function Fact({ text, dark = false }: { text: string; dark?: boolean }) {
  return (
    <View style={{ backgroundColor: dark ? 'rgba(255,255,255,0.1)' : colors.accentTint, borderRadius: radius.lg, padding: 16, gap: 6 }}>
      <Text style={{ fontFamily: fonts.bold, fontSize: 16, color: dark ? colors.tram : colors.accent }}>Sabias que?</Text>
      <Rich text={text} style={{ fontSize: 16, lineHeight: 23, color: dark ? colors.onAccent : colors.ink }} />
    </View>
  );
}

/** The postcard's picture: sky, the place's landmark, the river and the yellow tram. */
export function PostcardArt({ place }: { place: Place }) {
  const w = 300;
  const h = 170;
  return (
    <Svg width="100%" height="100%" viewBox={`0 0 ${w} ${h}`} accessibilityLabel={`A postcard of ${place.name}`}>
      <Rect x={0} y={0} width={w} height={h} fill={colors.sky} />
      <Circle cx={240} cy={40} r={22} fill="#FFF3C7" />
      <Path d={`M0 120 Q90 70 170 105 T${w} 90 V${h} H0z`} fill="#C9DDF3" />
      <G transform="translate(0 6)">
        <Landmark place={place.id} x={170} y={78} />
      </G>
      <Rect x={0} y={128} width={w} height={42} fill={colors.river} />
      <Path d={`M0 128 H${w}`} stroke="#5A6170" strokeWidth={4} />
      {place.id === 'porto' ? <Path d={`M20 160 Q150 40 280 160`} stroke="#5A6170" strokeWidth={5} fill="none" /> : null}
      <G transform="translate(118 108)">
        <Rect x={0} y={0} width={46} height={20} rx={5} fill={colors.tram} />
        <Rect x={6} y={4} width={14} height={9} rx={2} fill="#FFFFFF" />
        <Rect x={26} y={4} width={14} height={9} rx={2} fill="#FFFFFF" />
        <Circle cx={10} cy={22} r={3} fill="#3A3A3A" />
        <Circle cx={36} cy={22} r={3} fill="#3A3A3A" />
      </G>
    </Svg>
  );
}

/** A small postcard for the row on Me. */
export function MiniPostcard({ place, tilt = 0 }: { place: Place; tilt?: number }) {
  return (
    <View style={{ width: 122, transform: [{ rotate: `${tilt}deg` }], backgroundColor: colors.surface, borderRadius: 4, padding: 6, paddingBottom: 8, gap: 6, borderBottomWidth: 4, borderColor: colors.ledge }}>
      <View style={{ aspectRatio: 300 / 170, overflow: 'hidden', borderRadius: 2 }}>
        <PostcardArt place={place} />
      </View>
      <Text style={{ fontFamily: fonts.bold, fontSize: 14, color: colors.ink }}>{place.name}</Text>
    </View>
  );
}
