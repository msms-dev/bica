// One unit opened from the Map, drawn the same way as the Route: its stops up the hillside of its
// place, the guarda-freio on its next stop, and a ticket at the bottom you can swipe through.
import { useCallback, useRef, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { unitById } from '../../course/index.ts';
import { placeOfUnit } from '../../course/places.ts';
import { useStore } from '../../engine/store.tsx';
import { BackHeader, Screen } from '../../components/ui.tsx';
import { RouteScene } from '../../components/RouteScene.tsx';
import { StopSwiper } from '../../components/StopSwiper.tsx';
import { Text, View, type ScrollViewInstance } from 'react-native';
import { colors, fonts } from '../../theme/tokens.ts';

export default function UnitScreen() {
  const router = useRouter();
  const { state } = useStore();
  const { id } = useLocalSearchParams<{ id: string }>();
  const unit = unitById[Number(id)] ?? unitById[0];
  const following = unitById[unit.id + 1];
  const nextId = unit.stops.find((s) => !state.stops[s.id])?.id ?? null;
  const [selected, setSelected] = useState<string | null>(null);
  // Open with the next stop in sight.
  const scroller = useRef<ScrollViewInstance>(null);
  const [sceneTop, setSceneTop] = useState(0);
  // A finished line opens at the bottom, by the water where it starts.
  const finished = !nextId;
  const focus = useCallback(
    (y: number) =>
      requestAnimationFrame(() =>
        finished ? scroller.current?.scrollToEnd({ animated: false }) : scroller.current?.scrollTo({ y: Math.max(0, sceneTop + y - 240), animated: false }),
      ),
    [sceneTop, finished],
  );
  const shown = selected ?? nextId ?? unit.stops[0]?.id ?? null;

  const footer = shown ? (
    <StopSwiper unit={unit} stopId={shown} nextId={nextId} onChange={(sid) => setSelected(sid === nextId ? null : sid)} />
  ) : undefined;

  return (
    <Screen grid scrollRef={scroller} footer={footer} header={<BackHeader crumb={`Unit ${unit.id}, ${placeOfUnit(unit.id).name}`} />}>
      <View style={{ gap: 2 }}>
        <Text accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 26, lineHeight: 31, color: colors.accent }}>
          {unit.title}
        </Text>
        <Text style={{ fontFamily: fonts.sansSemi, fontSize: 14, color: colors.inkSoft }}>
          {unit.stops.length
            ? `${unit.stops.filter((s) => state.stops[s.id]).length} of ${unit.stops.length} stops done. Tap a stop or swipe the ticket.`
            : 'This line is being written. It will appear here soon.'}
        </Text>
      </View>
      {unit.stops.length ? (
        <View onLayout={(e) => setSceneTop(e.nativeEvent.layout.y)} style={{ marginBottom: -32 }}>
          <RouteScene
            unit={unit}
            onNextY={sceneTop ? focus : undefined}
            mood="idle"
            selected={selected && selected !== nextId ? selected : null}
            onSelect={(sid) => setSelected((cur) => (sid === nextId || cur === sid ? null : sid))}
            onEnd={following?.stops.length ? () => router.replace({ pathname: '/unit/[id]', params: { id: String(following.id) } }) : undefined}
          />
        </View>
      ) : null}
    </Screen>
  );
}
