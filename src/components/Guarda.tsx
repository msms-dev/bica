// O Guarda-freio: Bica's tram-driver guide. A yellow Lisbon tram with a driver's cap, a moustache
// and a "Bica" destination sign. He bobs gently, blinks, and hops when you do well.
import React, { useEffect, useState } from 'react';
import { Animated, Easing, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import { colors, fonts, radius } from '../theme/tokens.ts';

export type Mood = 'idle' | 'happy' | 'sleepy' | 'cheer';

/** The character on his own. `size` is the width; he is a little taller than wide. */
export function Guarda({ size = 96, mood = 'idle', still = false }: { size?: number; mood?: Mood; still?: boolean }) {
  const bob = useState(() => new Animated.Value(0))[0];
  const hop = useState(() => new Animated.Value(0))[0];
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    if (still) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(bob, { toValue: 1, duration: 1400, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(bob, { toValue: 0, duration: 1400, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [bob, still]);

  useEffect(() => {
    if (still || mood === 'sleepy') return;
    let t: ReturnType<typeof setTimeout>;
    const schedule = () => {
      t = setTimeout(() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 140);
        schedule();
      }, 2200 + Math.random() * 2600);
    };
    schedule();
    return () => clearTimeout(t);
  }, [still, mood]);

  useEffect(() => {
    if (mood !== 'cheer' || still) return;
    const seq = Animated.sequence([
      Animated.timing(hop, { toValue: 1, duration: 180, easing: Easing.out(Easing.quad), useNativeDriver: true }),
      Animated.timing(hop, { toValue: 0, duration: 260, easing: Easing.bounce, useNativeDriver: true }),
    ]);
    const loop = Animated.loop(Animated.sequence([seq, Animated.delay(900)]), { iterations: 3 });
    loop.start();
    return () => loop.stop();
  }, [mood, hop, still]);

  const translateY = Animated.add(
    bob.interpolate({ inputRange: [0, 1], outputRange: [0, -size * 0.03] }),
    hop.interpolate({ inputRange: [0, 1], outputRange: [0, -size * 0.14] }),
  );
  const h = size * 1.15;

  return (
    <View style={{ width: size, height: h }} accessibilityRole="image" accessibilityLabel="O Guarda-freio, your tram driver">
      <Animated.View style={{ transform: [{ translateY }] }}>
        <Svg width={size} height={h} viewBox="0 0 160 184">
          <Body mood={mood} blink={blink} />
        </Svg>
      </Animated.View>
    </View>
  );
}

function Body({ mood, blink }: { mood: Mood; blink: boolean }) {
  const eyesShut = blink || mood === 'sleepy';
  const smiling = mood === 'happy' || mood === 'cheer';
  return (
    <G>
      {/* rails */}
      <Path d="M6 180H154" stroke="#8A8A8A" strokeWidth={3} strokeLinecap="round" />
      {/* cap */}
      <Path d="M30 34 Q80 -4 130 34Z" fill={colors.accent} />
      <Rect x={24} y={30} width={112} height={14} rx={4} fill={colors.accent} />
      <Rect x={62} y={18} width={36} height={8} rx={3} fill={colors.tram} />
      {/* body */}
      <Rect x={28} y={44} width={104} height={118} rx={20} fill={colors.tram} />
      <Path d="M28 124h104v18a20 20 0 0 1-20 20H48a20 20 0 0 1-20-20z" fill="#FFF6DC" />
      {/* destination sign */}
      <Rect x={44} y={52} width={72} height={18} rx={4} fill="#1D2B3A" />
      <SvgText x={80} y={65.5} fontSize={12} fontWeight="bold" fill="#FFD54A" textAnchor="middle">
        Bica
      </SvgText>
      {/* windscreen face */}
      <Rect x={42} y={76} width={76} height={44} rx={11} fill="#DCEBFA" />
      {eyesShut ? (
        <>
          <Path d="M56 96q7 4 14 0" stroke="#1D2B3A" strokeWidth={3} fill="none" strokeLinecap="round" />
          <Path d="M90 96q7 4 14 0" stroke="#1D2B3A" strokeWidth={3} fill="none" strokeLinecap="round" />
        </>
      ) : smiling ? (
        <>
          <Path d="M56 97q7-8 14 0" stroke="#1D2B3A" strokeWidth={3} fill="none" strokeLinecap="round" />
          <Path d="M90 97q7-8 14 0" stroke="#1D2B3A" strokeWidth={3} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <Circle cx={63} cy={94} r={6} fill="#1D2B3A" />
          <Circle cx={65} cy={92} r={2} fill="#fff" />
          <Circle cx={97} cy={94} r={6} fill="#1D2B3A" />
          <Circle cx={99} cy={92} r={2} fill="#fff" />
        </>
      )}
      {/* moustache and mouth */}
      <Path d="M80 106c-5-4-13-4-17 1c-3 4-8 4-10 1c1 6 8 9 14 7c5-1 9-4 13-6c4 2 8 5 13 6c6 2 13-1 14-7c-2 3-7 3-10-1c-4-5-12-5-17-1z" fill="#5A3A22" />
      {smiling ? <Path d="M73 116q7 5 14 0" stroke="#1D2B3A" strokeWidth={2.5} fill="none" strokeLinecap="round" /> : null}
      <Circle cx={50} cy={108} r={4} fill="#F7A8A0" opacity={0.8} />
      <Circle cx={110} cy={108} r={4} fill="#F7A8A0" opacity={0.8} />
      {/* headlights */}
      <Circle cx={50} cy={142} r={7} fill="#FFE27A" stroke={colors.tramDark} strokeWidth={2} />
      <Circle cx={110} cy={142} r={7} fill="#FFE27A" stroke={colors.tramDark} strokeWidth={2} />
      {/* bogie and wheels */}
      <Rect x={40} y={162} width={80} height={8} rx={3} fill="#3A3A3A" />
      <Circle cx={56} cy={172} r={7} fill="#3A3A3A" />
      <Circle cx={104} cy={172} r={7} fill="#3A3A3A" />
      {mood === 'sleepy' ? (
        <SvgText x={136} y={40} fontSize={16} fontWeight="bold" fill={colors.muted}>
          z
        </SvgText>
      ) : null}
    </G>
  );
}

/** The Guarda-freio with a speech bubble beside him. */
export function GuardaSays({
  children,
  mood = 'idle',
  size = 84,
  style,
}: {
  children: React.ReactNode;
  mood?: Mood;
  size?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 10 }, style]}>
      <Guarda size={size} mood={mood} />
      <View style={{ flex: 1 }}>
        <View
          style={{
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: radius.lg,
            paddingHorizontal: 14,
            paddingVertical: 10,
            gap: 4,
          }}
        >
          {typeof children === 'string' ? <Text style={{ fontFamily: fonts.sans, fontSize: 15, lineHeight: 21, color: colors.ink }}>{children}</Text> : children}
        </View>
        {/* bubble tail */}
        <View
          style={{
            position: 'absolute',
            left: -6,
            top: '50%',
            marginTop: -6,
            width: 12,
            height: 12,
            backgroundColor: colors.surface,
            borderLeftWidth: 1,
            borderBottomWidth: 1,
            borderColor: colors.border,
            transform: [{ rotate: '45deg' }],
          }}
        />
      </View>
    </View>
  );
}
