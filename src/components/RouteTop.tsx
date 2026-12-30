// The top of the Route: which unit you're on (tap for the Map) and your streak.
// Three looks are being compared; `look` picks one.
import { Pressable, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { colors, fonts, radius } from '../theme/tokens.ts';

export type TopLook = 'sky' | 'glass' | 'sign';

type Props = { look: TopLook; unitId: number; place: string; title: string; streak: number; onOpenMap: () => void; onStreak?: () => void };

export function RouteTop(p: Props) {
  if (p.look === 'glass') return <Glass {...p} />;
  if (p.look === 'sign') return <Sign {...p} />;
  return <Sky {...p} />;
}

const days = (n: number) => `${n} day${n === 1 ? '' : 's'}`;

/** A small tram ticket in tram yellow, with the streak in big type. */
function StreakBadge({ streak, onPress, size = 'lg' }: { streak: number; onPress?: () => void; size?: 'lg' | 'md' }) {
  const big = size === 'lg';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${days(streak)} in a row. Show this week`}
      onPress={onPress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: streak > 0 ? colors.tram : colors.surface,
        borderRadius: radius.md,
        borderBottomWidth: 4,
        borderBottomColor: streak > 0 ? colors.tramDark : colors.ledge,
        paddingLeft: 10,
        paddingRight: 12,
        paddingVertical: big ? 6 : 4,
      }}
    >
      <Svg width={big ? 22 : 18} height={big ? 22 : 18} viewBox="0 0 24 24" fill="none" stroke={colors.tramInk} strokeWidth={2.2} strokeLinejoin="round">
        {/* a little tram, front on */}
        <Path d="M6 4h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM4 11h16M9 21l1.5-3M15 21l-1.5-3" />
      </Svg>
      <View>
        <Text style={{ fontFamily: fonts.condBold, fontSize: big ? 26 : 20, lineHeight: big ? 28 : 22, color: colors.tramInk }}>{streak}</Text>
        <Text style={{ fontFamily: fonts.cond, fontSize: 12, lineHeight: 13, color: colors.tramInk }}>{streak === 1 ? 'day' : 'days'}</Text>
      </View>
    </Pressable>
  );
}

/** A: no box. The unit sits on the sky, like a sign painted on the scene. */
function Sky({ unitId, place, title, streak, onOpenMap, onStreak }: Props) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <Pressable accessibilityRole="button" accessibilityLabel={`Unit ${unitId}, ${place}: ${title}. Open the Map`} onPress={onOpenMap} style={{ flex: 1 }}>
        <Text style={{ fontFamily: fonts.cond, fontSize: 15, color: colors.inkSoft }}>
          Unit {unitId}, {place}
        </Text>
        <Text numberOfLines={2} style={{ fontFamily: fonts.bold, fontSize: title.length > 16 ? 22 : 26, lineHeight: title.length > 16 ? 26 : 31, color: colors.accent }}>
          {title}
        </Text>
      </Pressable>
      <StreakBadge streak={streak} onPress={onStreak} />
    </View>
  );
}

/** B: a light see-through panel the hillside scrolls behind. */
function Glass({ unitId, place, title, streak, onOpenMap, onStreak }: Props) {
  return (
    <View
      style={{
        marginHorizontal: 12,
        marginTop: 6,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingLeft: 16,
        paddingRight: 8,
        paddingVertical: 8,
        borderRadius: radius.xl,
        backgroundColor: 'rgba(255,255,255,0.62)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.9)',
      }}
    >
      <Pressable accessibilityRole="button" accessibilityLabel={`Unit ${unitId}, ${place}: ${title}. Open the Map`} onPress={onOpenMap} style={{ flex: 1 }}>
        <Text style={{ fontFamily: fonts.cond, fontSize: 14, color: colors.inkSoft }}>
          Unit {unitId}, {place}
        </Text>
        <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75} style={{ fontFamily: fonts.bold, fontSize: 22, lineHeight: 27, color: colors.accent }}>
          {title}
        </Text>
      </Pressable>
      <StreakBadge streak={streak} onPress={onStreak} size="md" />
    </View>
  );
}

/** C: the tram's destination sign: route number in a yellow disc, the place and unit in lights. */
function Sign({ unitId, place, title, streak, onOpenMap, onStreak }: Props) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'stretch', gap: 10 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Unit ${unitId}, ${place}: ${title}. Open the Map`}
        onPress={onOpenMap}
        style={{
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 10,
          backgroundColor: colors.ink,
          borderRadius: radius.md,
          borderBottomWidth: 4,
          borderBottomColor: '#0E121A',
          paddingHorizontal: 10,
          paddingVertical: 8,
        }}
      >
        <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: colors.tram, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontFamily: fonts.condBold, fontSize: 19, color: colors.tramInk }}>{unitId}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text numberOfLines={1} style={{ fontFamily: fonts.condBold, fontSize: 20, lineHeight: 23, color: colors.tram }}>
            {place}
          </Text>
          <Text numberOfLines={1} style={{ fontFamily: fonts.cond, fontSize: 15, lineHeight: 18, color: '#FFFFFF' }}>
            {title}
          </Text>
        </View>
      </Pressable>
      <StreakBadge streak={streak} onPress={onStreak} />
    </View>
  );
}
