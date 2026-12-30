// The top of the Route: which unit you're on, written straight on the sky (tap it for the Map),
// and your streak as a tram-yellow badge (tap it for this week).
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useStore } from '../engine/store.tsx';
import { XP, goalStops, xpToday } from '../engine/learner.ts';
import { colors, fonts, radius } from '../theme/tokens.ts';
import { Sheet } from './Sheet.tsx';
import { WeekStrip } from './WeekStrip.tsx';

const days = (n: number) => `${n} day${n === 1 ? '' : 's'}`;

export function RouteTop({ unitId, place, title, streak, onOpenMap }: { unitId: number; place: string; title: string; streak: number; onOpenMap: () => void }) {
  const [week, setWeek] = useState(false);
  const long = title.length > 16;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <Pressable accessibilityRole="button" accessibilityLabel={`Unit ${unitId}, ${place}: ${title}. Open the Map`} onPress={onOpenMap} style={{ flex: 1 }}>
        <Text style={{ fontFamily: fonts.cond, fontSize: 15, color: colors.inkSoft }}>
          Unit {unitId}, {place}
        </Text>
        <Text numberOfLines={2} style={{ fontFamily: fonts.bold, fontSize: long ? 22 : 26, lineHeight: long ? 26 : 31, color: colors.accent }}>
          {title}
        </Text>
      </Pressable>
      <StreakBadge streak={streak} onPress={() => setWeek(true)} />
      <StreakSheet visible={week} streak={streak} onClose={() => setWeek(false)} />
    </View>
  );
}

/** A small tram ticket in tram yellow, with the streak in big type. */
function StreakBadge({ streak, onPress }: { streak: number; onPress: () => void }) {
  const on = streak > 0;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${days(streak)} in a row. Show this week`}
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: on ? colors.tram : colors.surface,
        borderRadius: radius.md,
        borderBottomWidth: pressed ? 1 : 4,
        borderBottomColor: on ? colors.tramDark : colors.ledge,
        marginTop: pressed ? 3 : 0,
        paddingLeft: 10,
        paddingRight: 12,
        paddingVertical: 6,
      })}
    >
      <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={colors.tramInk} strokeWidth={2.2} strokeLinejoin="round">
        {/* a little tram, front on */}
        <Path d="M6 4h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM4 11h16M9 21l1.5-3M15 21l-1.5-3" />
      </Svg>
      <View>
        <Text style={{ fontFamily: fonts.condBold, fontSize: 26, lineHeight: 28, color: colors.tramInk }}>{streak}</Text>
        <Text style={{ fontFamily: fonts.cond, fontSize: 12, lineHeight: 13, color: colors.tramInk }}>{streak === 1 ? 'day' : 'days'}</Text>
      </View>
    </Pressable>
  );
}

/** Tap the streak: this week, and what today still needs. */
function StreakSheet({ visible, streak, onClose }: { visible: boolean; streak: number; onClose: () => void }) {
  const { state, now } = useStore();
  const today = xpToday(state, now);
  const goal = goalStops(state.settings.dailyGoal);
  const doneToday = Math.min(goal, Math.floor(today / XP.stop));
  const text =
    streak === 0
      ? 'Do one stop today to start a streak.'
      : today > 0
        ? 'Today counts. Come back tomorrow to keep it going.'
        : `One stop today keeps your ${days(streak)} going.`;
  return (
    <Sheet visible={visible} title={streak > 0 ? `${days(streak)} in a row` : 'No streak yet'} text={text} onClose={onClose}>
      <View style={{ paddingVertical: 6 }}>
        <WeekStrip />
      </View>
      <Text style={{ fontFamily: fonts.sansSemi, fontSize: 15, color: colors.inkSoft }}>
        Daily goal: {doneToday} of {goal} {goal === 1 ? 'stop' : 'stops'} today
      </Text>
    </Sheet>
  );
}
