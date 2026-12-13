// A small card for one stop: what it teaches, its sentence in colour, and a Start lesson button.
// Used for the next stop on the Route, and for any stop you tap on the tram line.
import { Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { sentenceById, unitById, type Stop } from '../course/index.ts';
import { useStore } from '../engine/store.tsx';
import { colors, fonts, radius } from '../theme/tokens.ts';
import { Button, Muted } from './ui.tsx';
import { PartTag, SentenceView } from './bica.tsx';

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
  const label = done ? 'Do it again' : isNext ? 'Start lesson' : 'Jump ahead';

  return (
    <View
      style={{
        backgroundColor: isNext ? colors.tramTint : colors.surface,
        borderWidth: 2,
        borderColor: isNext ? colors.tram : done ? colors.accent : colors.border,
        borderRadius: radius.lg,
        padding: 14,
        gap: 10,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Text style={{ flex: 1, fontFamily: fonts.sansSemi, fontSize: 11, letterSpacing: 0.6, color: isNext ? colors.tramInk : colors.accent }} numberOfLines={1}>
          {isNext ? 'NEXT STOP' : done ? 'DONE' : 'COMING UP'} · UNIT {unit.id} · {unit.title.toUpperCase()}
        </Text>
        {onClose ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={onClose} hitSlop={10} style={{ width: 28, height: 28, alignItems: 'center', justifyContent: 'center' }}>
            <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={colors.muted} strokeWidth={2.5} strokeLinecap="round">
              <Path d="M6 6l12 12M18 6 6 18" />
            </Svg>
          </Pressable>
        ) : null}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
        <View
          style={{
            minWidth: 44,
            height: 44,
            paddingHorizontal: 6,
            borderRadius: 22,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: done ? colors.accent : isNext ? colors.tram : colors.surfaceInset,
          }}
        >
          <Text style={{ fontFamily: fonts.sansSemi, fontSize: 14, color: done ? colors.onAccent : colors.ink }}>{stop.id}</Text>
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={{ fontFamily: fonts.serif, fontSize: 20, color: colors.ink }}>{stop.title}</Text>
          <PartTag part={stop.adds} />
        </View>
      </View>
      {summary ? <Text style={{ fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.inkSoft }}>{summary}</Text> : null}
      {anchor && !stop.lines ? (
        <View style={{ backgroundColor: colors.surface, borderRadius: radius.md, padding: 10, gap: 4, borderWidth: 1, borderColor: colors.surfaceInset }}>
          <SentenceView sentence={anchor} gloss={false} size={16} />
          <Muted>{anchor.en}</Muted>
        </View>
      ) : null}
      <Button label={label} kind={isNext || !done ? 'primary' : 'secondary'} onPress={start} />
    </View>
  );
}
