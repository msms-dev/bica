// O Guarda-freio: Bica's tram-driver guide. A yellow Lisbon tram with a driver's cap, a moustache
// and a "Bica" destination sign. He bobs gently, blinks, and hops when you do well.
import React, { useEffect, useState } from 'react';
import { Animated, Easing, Pressable, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { feedback, onFeedback } from '../audio/sfx.ts';
import Svg, { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import { colors, fonts, radius } from '../theme/tokens.ts';

export type Mood = 'idle' | 'happy' | 'sleepy' | 'cheer' | 'oops';

/**
 * The character on his own. `size` is the width; he is a little taller than wide.
 * He bobs, blinks and his wheels turn; on 'cheer' he hops and rings his bell. Tap him and he rings it too.
 * `hops` is how many times he hops when cheering.
 */
export function Guarda({
  size = 96,
  mood = 'idle',
  still = false,
  hops = 3,
  tappable = true,
}: {
  size?: number;
  mood?: Mood;
  still?: boolean;
  hops?: number;
  tappable?: boolean;
}) {
  const [bob] = useState(() => new Animated.Value(0));
  const [hop] = useState(() => new Animated.Value(0));
  const [wheel] = useState(() => new Animated.Value(0));
  const [swing] = useState(() => new Animated.Value(0));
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

  // Wheels: a slow roll, quicker when he's excited, stopped when he's asleep.
  useEffect(() => {
    if (still || mood === 'sleepy') return;
    wheel.setValue(0);
    const fast = mood === 'cheer' || mood === 'happy';
    const loop = Animated.loop(Animated.timing(wheel, { toValue: 1, duration: fast ? 1100 : 4200, easing: Easing.linear, useNativeDriver: true }));
    loop.start();
    return () => loop.stop();
  }, [wheel, still, mood]);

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
    ringBell(swing);
    const seq = Animated.sequence([
      Animated.timing(hop, { toValue: 1, duration: 180, easing: Easing.out(Easing.quad), useNativeDriver: true }),
      Animated.timing(hop, { toValue: 0, duration: 260, easing: Easing.bounce, useNativeDriver: true }),
    ]);
    const loop = Animated.loop(Animated.sequence([seq, Animated.delay(900)]), { iterations: hops });
    loop.start();
    return () => loop.stop();
  }, [mood, hop, swing, still, hops]);

  const translateY = Animated.add(
    bob.interpolate({ inputRange: [0, 1], outputRange: [0, -size * 0.03] }),
    hop.interpolate({ inputRange: [0, 1], outputRange: [0, -size * 0.14] }),
  );
  const k = size / 160;
  const h = size * 1.15;
  const spin = wheel.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const rock = swing.interpolate({ inputRange: [-1, 1], outputRange: ['-28deg', '28deg'] });
  const wheelBox = 18 * k;

  const tap = () => {
    ringBell(swing);
    hop.setValue(0);
    Animated.sequence([
      Animated.timing(hop, { toValue: 0.6, duration: 140, useNativeDriver: true }),
      Animated.timing(hop, { toValue: 0, duration: 220, easing: Easing.bounce, useNativeDriver: true }),
    ]).start();
    feedback('right');
  };

  const figure = (
    <View style={{ width: size, height: h }}>
      <Animated.View style={{ transform: [{ translateY }] }}>
        <Svg width={size} height={h} viewBox="0 0 160 184">
          <Body mood={mood} blink={blink} />
        </Svg>
        {[56, 104].map((cx) => (
          <Animated.View
            key={cx}
            style={{ position: 'absolute', left: (cx - 9) * k, top: (172 - 9) * k, width: wheelBox, height: wheelBox, transform: [{ rotate: spin }] }}
          >
            <Svg width={wheelBox} height={wheelBox} viewBox="0 0 18 18">
              <Circle cx={9} cy={9} r={7.5} fill="#3A3A3A" />
              <Path d="M9 2.5V15.5M2.5 9H15.5M4.4 4.4l9.2 9.2M13.6 4.4l-9.2 9.2" stroke="#8A8A8A" strokeWidth={1.2} />
              <Circle cx={9} cy={9} r={2.2} fill={colors.tram} />
            </Svg>
          </Animated.View>
        ))}
        <Animated.View
          style={{
            position: 'absolute',
            left: 112 * k,
            top: 2 * k,
            width: 24 * k,
            height: 26 * k,
            transformOrigin: 'top',
            transform: [{ rotate: rock }],
          }}
        >
          <Svg width={24 * k} height={26 * k} viewBox="0 0 24 26">
            <Path d="M12 0v5" stroke="#5A5A5A" strokeWidth={2} />
            <Path d="M4 19c0-9 3-14 8-14s8 5 8 14z" fill="#E2B13C" stroke={colors.tramDark} strokeWidth={1.5} />
            <Path d="M2 19h20" stroke={colors.tramDark} strokeWidth={2.5} strokeLinecap="round" />
            <Circle cx={12} cy={22.5} r={2.5} fill={colors.tramDark} />
          </Svg>
        </Animated.View>
      </Animated.View>
    </View>
  );

  if (!tappable || still) {
    return (
      <View accessibilityRole="image" accessibilityLabel="O Guarda-freio, your tram driver">
        {figure}
      </View>
    );
  }
  return (
    <Pressable onPress={tap} accessibilityRole="button" accessibilityLabel="O Guarda-freio, your tram driver. Tap to ring his bell.">
      {figure}
    </Pressable>
  );
}

/** The bell swings to and fro when it rings. */
function ringBell(swing: Animated.Value) {
  swing.setValue(0);
  Animated.sequence([
    Animated.timing(swing, { toValue: 1, duration: 90, useNativeDriver: true }),
    Animated.timing(swing, { toValue: -1, duration: 160, useNativeDriver: true }),
    Animated.timing(swing, { toValue: 0.6, duration: 140, useNativeDriver: true }),
    Animated.timing(swing, { toValue: -0.3, duration: 120, useNativeDriver: true }),
    Animated.timing(swing, { toValue: 0, duration: 120, useNativeDriver: true }),
  ]).start();
}

function Body({ mood, blink }: { mood: Mood; blink: boolean }) {
  const eyesShut = blink || mood === 'sleepy';
  const smiling = mood === 'happy' || mood === 'cheer';
  const oops = mood === 'oops';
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
      {oops ? (
        <>
          <Circle cx={80} cy={117} r={3} fill="#1D2B3A" />
          <Path d="M56 84l12 3M104 84l-12 3" stroke="#1D2B3A" strokeWidth={2.5} strokeLinecap="round" />
          <Path d="M124 82c-3 5-4 8-1 10s6-2 1-10z" fill="#9FD0F5" />
        </>
      ) : null}
      <Circle cx={50} cy={108} r={4} fill="#F7A8A0" opacity={0.8} />
      <Circle cx={110} cy={108} r={4} fill="#F7A8A0" opacity={0.8} />
      {/* headlights */}
      <Circle cx={50} cy={142} r={7} fill="#FFE27A" stroke={colors.tramDark} strokeWidth={2} />
      <Circle cx={110} cy={142} r={7} fill="#FFE27A" stroke={colors.tramDark} strokeWidth={2} />
      {/* bogie and wheels */}
      <Rect x={40} y={162} width={80} height={8} rx={3} fill="#3A3A3A" />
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

/** A small Guarda-freio for the top of a lesson: he cheers a right answer and winces at a wrong one. */
export function LessonGuarda({ size = 44 }: { size?: number }) {
  const [react, setReact] = useState<{ mood: Mood; n: number }>({ mood: 'idle', n: 0 });
  useEffect(() => {
    let back: ReturnType<typeof setTimeout>;
    const off = onFeedback((kind) => {
      if (kind === 'tap') return;
      setReact((r) => ({ mood: kind === 'wrong' ? 'oops' : 'cheer', n: r.n + 1 }));
      clearTimeout(back);
      back = setTimeout(() => setReact((r) => ({ ...r, mood: 'idle' })), 2200);
    });
    return () => {
      off();
      clearTimeout(back);
    };
  }, []);
  return <Guarda key={react.n} size={size} mood={react.mood} hops={1} tappable={false} />;
}
