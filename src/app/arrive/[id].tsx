// Arriving in a new place: its postcard, stamped by the place you've just finished, and a fact about it.
// Also opens from the passport on Me, to look back at a place's card.
import { Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ALL_STOPS } from '../../course/index.ts';
import { PLACES, placeById, unitsOfPlace, type PlaceId } from '../../course/places.ts';
import { useStore } from '../../engine/store.tsx';
import { nextStop } from '../../engine/learner.ts';
import { Button } from '../../components/ui.tsx';
import { Fact, Postcard } from '../../components/Postcard.tsx';
import { colors, fonts } from '../../theme/tokens.ts';

export default function ArriveScreen() {
  const { id, look } = useLocalSearchParams<{ id: string; look?: string }>();
  const router = useRouter();
  const { state } = useStore();
  const place = placeById[id as PlaceId] ?? PLACES[0];
  const index = PLACES.indexOf(place);
  const from = index > 0 ? PLACES[index - 1] : undefined;
  const units = unitsOfPlace(place);
  const stops = units.reduce((n, u) => n + u.stops.length, 0);
  const range = units.length === 1 ? `unit ${units[0].id}` : `units ${units[0].id} to ${units[units.length - 1].id}`;
  const lookingBack = look === '1';
  const next = nextStop(state, ALL_STOPS);
  const firstHere = units[0]?.stops[0];
  const start = () => {
    const target = next && units.some((u) => u.id === next.unit) ? next : firstHere;
    if (target) router.replace({ pathname: '/stop/[id]', params: { id: target.id } });
    else router.back();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.accent }}>
      <StatusBar style="light" />
      <View style={{ flex: 1, padding: 20, gap: 22, justifyContent: 'space-between' }}>
        <View style={{ gap: 24, paddingTop: 20 }}>
          <View style={{ alignItems: 'center', gap: 4 }}>
            {from && !lookingBack ? (
              <Text style={{ fontFamily: fonts.sansSemi, fontSize: 17, color: '#BFD3EC' }}>{from.name} done. Next stop:</Text>
            ) : null}
            <Text accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 32, lineHeight: 38, color: colors.onAccent, textAlign: 'center' }}>
              {welcome(place.id, place.name)}
            </Text>
          </View>
          <Postcard place={place} from={lookingBack ? undefined : from} caption={`${place.name}, ${range}`} badge={`${stops} stops`} />
          {place.facts[0] ? <Fact text={place.facts[0].text} dark /> : null}
        </View>
        <Button kind="go" label={lookingBack ? 'Close' : `Start ${place.name}`} onPress={lookingBack ? () => router.back() : start} />
      </View>
    </SafeAreaView>
  );
}

/** Porto, the Douro and the Algarve take "o", so it's "ao"; the rest are just "a". */
function welcome(id: PlaceId, name: string): string {
  return id === 'porto' || id === 'douro' || id === 'algarve' ? `Bem-vindo ao ${name}` : `Bem-vindo a ${name}`;
}
