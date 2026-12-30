// The blue card at the top of a unit: its title, progress and anchor sentence in colour.
import { Text, View } from 'react-native';
import type { Sentence, UnitEntry } from '../course/index.ts';
import { useStore } from '../engine/store.tsx';
import { colors, fonts, radius } from '../theme/tokens.ts';
import { noFullStop, SentenceView } from './bica.tsx';
import { placeOfUnit } from '../course/places.ts';

export function UnitBanner({ unit, sentence }: { unit: UnitEntry; sentence?: Sentence }) {
  const { state } = useStore();
  const done = unit.stops.filter((s) => state.stops[s.id]).length;
  return (
    <View style={{ backgroundColor: colors.accent, borderRadius: radius.lg, borderBottomWidth: 4, borderColor: colors.accentDark, padding: 16, gap: 10 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ fontFamily: fonts.cond, fontSize: 15, color: 'rgba(255,255,255,0.9)' }}>
          Unit {unit.id}, {placeOfUnit(unit.id).name}
        </Text>
        {unit.stops.length ? (
          <Text style={{ fontFamily: fonts.cond, fontSize: 15, color: 'rgba(255,255,255,0.9)' }}>
            {done} of {unit.stops.length} stops
          </Text>
        ) : null}
      </View>
      <Text style={{ fontFamily: fonts.bold, fontSize: 24, color: colors.onAccent }}>{unit.title}</Text>
      {sentence ? (
        <View style={{ backgroundColor: colors.surface, borderRadius: radius.md, padding: 12, gap: 6 }}>
          <SentenceView sentence={sentence} gloss={false} size={17} />
          <Text style={{ fontFamily: fonts.sans, fontSize: 13, color: colors.muted }}>{sentence.en}</Text>
        </View>
      ) : (
        <View style={{ backgroundColor: colors.surface, borderRadius: radius.md, padding: 12, gap: 4 }}>
          <Text style={{ fontFamily: fonts.serif, fontSize: 17, color: colors.ink }}>{noFullStop(unit.preview.pt)}</Text>
          <Text style={{ fontFamily: fonts.sans, fontSize: 13, color: colors.muted }}>{unit.preview.en}</Text>
        </View>
      )}
      <Text style={{ fontFamily: fonts.sans, fontSize: 13, color: 'rgba(255,255,255,0.9)' }}>
        {unit.stops.length ? 'This line builds one sentence. Each stop teaches one part of it.' : 'This line is being written. It will appear here soon.'}
      </Text>
    </View>
  );
}
