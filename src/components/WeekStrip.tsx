// This week's seven days, a tick on each day you rode. Used on Me's passport (on blue) and in the
// Route's streak sheet (on white).
import { Text, View } from 'react-native';
import { useStore } from '../engine/store.tsx';
import { dayKey } from '../engine/srs.ts';
import { colors, fonts } from '../theme/tokens.ts';
import { CheckIcon } from './icons.tsx';

const DAY = 24 * 60 * 60 * 1000;
const LETTERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export function WeekStrip({ onDark = false }: { onDark?: boolean }) {
  const { state, now } = useStore();
  const days = Array.from({ length: 7 }, (_, k) => now - (6 - k) * DAY);
  const rodeOn = (d: number) => (state.xpByDay[dayKey(d)] ?? 0) > 0;
  return (
    <View style={{ flexDirection: 'row' }} accessibilityLabel={`This week: ${days.filter(rodeOn).length} of 7 days`}>
      {days.map((d, k) => {
        const rode = rodeOn(d);
        const today = k === 6;
        return (
          <View key={k} style={{ flex: 1, alignItems: 'center', gap: 4 }}>
            <View
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: rode ? (today ? colors.tram : onDark ? '#F4E3A1' : colors.tramTint) : 'transparent',
                borderWidth: rode ? 0 : 2,
                borderStyle: 'dashed',
                borderColor: today ? colors.tram : onDark ? '#8FB2DE' : colors.borderStrong,
              }}
            >
              {rode ? <CheckIcon color={colors.accent} size={16} /> : null}
            </View>
            <Text
              style={{
                fontFamily: today ? fonts.bold : fonts.sansSemi,
                fontSize: 12,
                color: onDark ? (today ? colors.onAccent : '#BFD3EC') : today ? colors.ink : colors.muted,
              }}
            >
              {LETTERS[new Date(d).getDay()]}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
