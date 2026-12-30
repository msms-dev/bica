// The ticket at the bottom of the Route (and a unit opened from the Map). Swipe it left for the
// next stop in the unit and right for the one before; dots underneath show where you are.
import { useLayoutEffect, useState } from 'react';
import { AccessibilityInfo, Animated, PanResponder, View } from 'react-native';
import type { UnitEntry } from '../course/index.ts';
import { colors } from '../theme/tokens.ts';
import { StopCard } from './StopCard.tsx';

export function StopSwiper({
  unit,
  stopId,
  nextId,
  onChange,
  onClose,
}: {
  unit: UnitEntry;
  /** The stop whose ticket is showing. */
  stopId: string;
  /** The unit's next stop (yellow), if any. */
  nextId: string | null;
  onChange: (stopId: string) => void;
  onClose?: () => void;
}) {
  const stops = unit.stops;
  const index = Math.max(
    0,
    stops.findIndex((s) => s.id === stopId),
  );
  const stop = stops[index];
  const [x] = useState(() => new Animated.Value(0));

  // The handlers read the latest index through a ref, so they're made once.
  // A plain holder the gesture handlers read (made once, kept up to date after each render).
  const [live] = useState(() => ({ index, stops, onChange, width: 360 }));
  useLayoutEffect(() => {
    Object.assign(live, { index, stops, onChange });
  });

  const [pan] = useState(() =>
    PanResponder.create({
      // Only sideways drags: up-and-down still scrolls the page.
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 12 && Math.abs(g.dx) > Math.abs(g.dy) * 1.5,
      onPanResponderTerminationRequest: () => false,
      onPanResponderMove: (_, g) => {
        const { index: i, stops: s } = live;
        // Resist at the ends of the unit.
        const edge = (g.dx > 0 && i === 0) || (g.dx < 0 && i === s.length - 1);
        x.setValue(edge ? g.dx / 4 : g.dx);
      },
      onPanResponderRelease: (_, g) => {
        const { index: i, stops: s, onChange: change } = live;
        const dir = g.dx < -50 || g.vx < -0.5 ? 1 : g.dx > 50 || g.vx > 0.5 ? -1 : 0;
        const to = i + dir;
        if (!dir || to < 0 || to >= s.length) {
          Animated.spring(x, {
            toValue: 0,
            useNativeDriver: true,
            bounciness: 6,
          }).start();
          return;
        }
        const w = live.width;
        Animated.timing(x, {
          toValue: -dir * w,
          duration: 140,
          useNativeDriver: true,
        }).start(() => {
          change(s[to].id);
          x.setValue(dir * w * 0.6);
          Animated.spring(x, {
            toValue: 0,
            useNativeDriver: true,
            bounciness: 4,
          }).start();
        });
      },
      onPanResponderTerminate: () => {
        Animated.spring(x, { toValue: 0, useNativeDriver: true }).start();
      },
    }),
  );

  const go = (dir: 1 | -1) => {
    const to = index + dir;
    if (to < 0 || to >= stops.length) return;
    onChange(stops[to].id);
    AccessibilityInfo.announceForAccessibility?.(`Stop ${stops[to].id}, ${stops[to].title}`);
  };

  return (
    <View
      onLayout={(e) => Object.assign(live, { width: e.nativeEvent.layout.width })}
      accessible={false}
      accessibilityActions={[
        { name: 'increment', label: 'Next stop' },
        { name: 'decrement', label: 'Previous stop' },
      ]}
      onAccessibilityAction={(e) => go(e.nativeEvent.actionName === 'increment' ? 1 : -1)}
      style={{ gap: 8 }}
    >
      <Animated.View {...pan.panHandlers} style={{ transform: [{ translateX: x }] }}>
        <StopCard stop={{ ...stop, unit: unit.id }} isNext={stop.id === nextId} onClose={onClose} />
      </Animated.View>
      {stops.length > 1 ? (
        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6 }} accessibilityLabel={`Stop ${index + 1} of ${stops.length}. Swipe the ticket for others`}>
          {stops.map((s, i) => (
            <View
              key={s.id}
              style={{
                width: i === index ? 18 : 7,
                height: 7,
                borderRadius: 4,
                backgroundColor: i === index ? colors.accent : s.id === nextId ? colors.tram : colors.borderStrong,
              }}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
}
