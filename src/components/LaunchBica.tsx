// A short hello each time Bica opens: the Guarda-freio rolls in along the rails, stops with a hop
// and a ring of his bell, the wordmark fades up, then the whole screen fades into the app.
// About two seconds; with Reduce Motion on, he simply appears. It waits for saved progress to load,
// so the app underneath is ready when it fades.
import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useStore } from '../engine/store.tsx';
import { colors, fonts } from '../theme/tokens.ts';
import { Guarda, type Mood } from './Guarda.tsx';
import { GridPaper } from './ui.tsx';

const SIZE = 150;

export function LaunchBica() {
  const { ready } = useStore();
  const { width } = useWindowDimensions();
  const [still, setStill] = useState<boolean | null>(null);
  const [done, setDone] = useState(false);
  const [mood, setMood] = useState<Mood>('happy');
  const [roll] = useState(() => new Animated.Value(0));
  const [word] = useState(() => new Animated.Value(0));
  const [fade] = useState(() => new Animated.Value(1));

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled()
      .then(setStill)
      .catch(() => setStill(false));
  }, []);

  useEffect(() => {
    if (!ready || still === null) return;
    const out = Animated.timing(fade, { toValue: 0, duration: 340, easing: Easing.in(Easing.quad), useNativeDriver: true });
    const words = Animated.timing(word, { toValue: 1, duration: 300, easing: Easing.out(Easing.cubic), useNativeDriver: true });
    let anim: Animated.CompositeAnimation;
    if (still) {
      roll.setValue(1);
      anim = Animated.sequence([words, Animated.delay(700), out]);
    } else {
      anim = Animated.sequence([
        Animated.timing(roll, { toValue: 1, duration: 850, easing: Easing.out(Easing.back(1.2)), useNativeDriver: true }),
        Animated.parallel([words, Animated.delay(750)]),
        out,
      ]);
      // When he pulls in: a hop and a ring of the bell.
      const t = setTimeout(() => setMood('cheer'), 820);
      anim.start(({ finished }) => {
        if (finished) setDone(true);
      });
      return () => {
        clearTimeout(t);
        anim.stop();
      };
    }
    anim.start(({ finished }) => {
      if (finished) setDone(true);
    });
    return () => anim.stop();
  }, [ready, still, roll, word, fade]);

  if (done) return null;
  const translateX = roll.interpolate({ inputRange: [0, 1], outputRange: [-(width / 2 + SIZE), 0] });

  return (
    <Animated.View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, { backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center', opacity: fade }]}
    >
      <GridPaper />
      <View style={{ alignItems: 'center' }}>
        <Animated.View style={{ transform: [{ translateX }] }}>
          {ready && still !== null ? (
            <Guarda size={SIZE} mood={still ? 'happy' : mood} still={!!still} hops={1} tappable={false} />
          ) : (
            <View style={{ width: SIZE, height: SIZE * 1.15 }} />
          )}
        </Animated.View>
        {/* the rails, right across the screen */}
        <View style={{ width, height: 3, backgroundColor: '#8A8A8A', marginTop: -SIZE * 0.035 }} />
        <View style={{ width, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 6 }}>
          {Array.from({ length: Math.ceil(width / 28) }, (_, i) => (
            <View key={i} style={{ width: 10, height: 5, backgroundColor: '#C9C1B1', borderRadius: 1 }} />
          ))}
        </View>
      </View>
      <Animated.Text
        style={{
          marginTop: 26,
          fontFamily: fonts.serif,
          fontSize: 44,
          color: colors.accent,
          opacity: word,
          transform: [{ translateY: word.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }) }],
        }}
      >
        Bica
      </Animated.Text>
      <Animated.Text
        style={{ marginTop: 4, fontFamily: fonts.sansMedium, fontSize: 13, letterSpacing: 2, color: colors.muted, opacity: word }}
      >
        PORTUGUÊS DE PORTUGAL
      </Animated.Text>
    </Animated.View>
  );
}
