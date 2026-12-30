// One stop as a tram ticket: its number and punch holes on the stub, what it teaches, its sentence
// in colour, and a button to start. The next stop sits at the bottom of the Route; tap any other
// stop on the line and its ticket takes that place.
import { Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { sentenceById, unitById, type Stop } from '../course/index.ts';
import { useStore } from '../engine/store.tsx';
import { colors, fonts, radius } from '../theme/tokens.ts';
import { PartTag, SentenceView } from './bica.tsx';
import { Ticket, type Hole } from './journey.tsx';

export function StopCard({
  stop,
  isNext,
  onClose,
}: {
  stop: Stop & { unit: number };
  isNext: boolean;
  onClose?: () => void;
}) {
  const router = useRouter();
  const { state } = useStore();
  const done = !!state.stops[stop.id];
  const unit = unitById[stop.unit];
  const anchor = sentenceById[stop.anchor];
  const summary = stop.concept ? stop.concept.what : stop.points[0];
  const start = () => router.push({ pathname: '/stop/[id]', params: { id: stop.id } });
  const label = done ? 'Again' : isNext ? 'Start' : 'Jump in';
  const next = unit.stops.findIndex((s) => !state.stops[s.id]);
  const holes: Hole[] = unit.stops.map((s, i) => (state.stops[s.id] ? 'done' : i === next ? 'now' : 'todo'));

  return (
    <Ticket number={stop.id} holes={holes} stubColor={done ? colors.accent : isNext ? colors.accent : colors.muted}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 8 }}>
        <View style={{ flex: 1, gap: 4 }}>
          {!isNext ? (
            <Text style={{ fontFamily: fonts.cond, fontSize: 14, color: done ? colors.good : colors.muted }}>{done ? 'Done' : 'Coming up'}</Text>
          ) : null}
          <Text style={{ fontFamily: fonts.bold, fontSize: 18, lineHeight: 23, color: colors.ink }}>{stop.title}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${label}: stop ${stop.id}, ${stop.title}`}
          onPress={start}
          style={({ pressed }) => ({
            minHeight: 44,
            paddingHorizontal: 16,
            borderRadius: radius.md,
            justifyContent: 'center',
            backgroundColor: done ? colors.surface : colors.tram,
            borderWidth: done ? 2 : 0,
            borderColor: colors.border,
            borderBottomWidth: pressed ? 1 : 4,
            borderBottomColor: done ? colors.border : colors.tramDark,
            marginTop: pressed ? 3 : 0,
          })}
        >
          <Text style={{ fontFamily: fonts.bold, fontSize: 16, color: done ? colors.accent : colors.tramInk }}>{label}</Text>
        </Pressable>
        {onClose ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={onClose} hitSlop={10} style={{ width: 32, height: 44, alignItems: 'center', justifyContent: 'center' }}>
            <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={colors.muted} strokeWidth={2.5} strokeLinecap="round">
              <Path d="M6 6l12 12M18 6 6 18" />
            </Svg>
          </Pressable>
        ) : null}
      </View>
      {!isNext && summary ? (
        <Text numberOfLines={3} style={{ fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.inkSoft }}>
          {summary}
        </Text>
      ) : null}
      {anchor && !stop.lines ? (
        <View style={{ gap: 4 }}>
          <SentenceView sentence={anchor} gloss={false} size={15} />
          <Text style={{ fontFamily: fonts.sans, fontSize: 13, color: colors.muted }}>{anchor.en}</Text>
        </View>
      ) : (
        <PartTag part={stop.adds} />
      )}
    </Ticket>
  );
}
