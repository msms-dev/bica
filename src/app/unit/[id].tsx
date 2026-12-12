// One unit's tram line, opened from the Map.
import { useLocalSearchParams } from 'expo-router';
import { sentenceById, unitById } from '../../course/index.ts';
import { BackHeader, Screen } from '../../components/ui.tsx';
import { TramLine } from '../../components/TramLine.tsx';
import { UnitBanner } from '../../components/UnitBanner.tsx';

export default function UnitScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const unit = unitById[Number(id)] ?? unitById[0];
  return (
    <Screen>
      <BackHeader crumb={`Unit ${unit.id}`} />
      <UnitBanner unit={unit} sentence={unit.anchor ? sentenceById[unit.anchor] : undefined} />
      {unit.stops.length ? <TramLine unit={unit} /> : null}
    </Screen>
  );
}
