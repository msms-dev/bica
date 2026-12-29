// The welcome tour: the Guarda-freio explains why Bica teaches in sentences and how each tab works.
// Shown once on first open, and again from Me.
import React, { useEffect, useState } from 'react';
import { Animated, Easing, Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Circle, Path } from 'react-native-svg';
import { ALL_STOPS, sentenceById } from '../course/index.ts';
import type { Part } from '../course/types.ts';
import { useStore } from '../engine/store.tsx';
import { Button, Muted, Screen } from '../components/ui.tsx';
import { Guarda, GuardaSays, type Mood } from '../components/Guarda.tsx';
import { PartTag, PlayButtons, SentenceView } from '../components/bica.tsx';
import { GymIcon, LineIcon, MapIcon, MeIcon } from '../components/icons.tsx';
import { colors, fonts, partColor, radius } from '../theme/tokens.ts';

type Slide = { title: string; says: string; mood?: Mood; body: React.ReactNode };

const PARTS: [Part, string][] = [
  ['noun', 'things, people and places: café, sopa'],
  ['verb', 'doing and being: como, gosto, sou'],
  ['adjective', 'what something is like: quente, frio'],
  ['pronoun', 'who: eu, tu, ele'],
  ['little', 'the glue: não, de, um'],
];

const LESSON: [string, string][] = [
  ['Sentence', 'Hear the whole sentence first, every word in its colour.'],
  ['Words', 'Zoom into each word and see where it sits.'],
  ['Build', 'Put the sentence back together from tiles.'],
  ['Say', 'Say it out loud (coming soon).'],
  ['Lock', 'A few quick questions to lock it in.'],
];

function Row({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start', backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: 12 }}>
      <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: colors.accentTint, alignItems: 'center', justifyContent: 'center' }}>{icon}</View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={{ fontFamily: fonts.sansSemi, fontSize: 15, color: colors.ink }}>{title}</Text>
        <Text style={{ fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.inkSoft }}>{text}</Text>
      </View>
    </View>
  );
}

/** Three stops on a little tram line: done, next and still to come. */
function MiniLine() {
  return (
    <View style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, padding: 14, gap: 10 }}>
      <Svg width="100%" height={70} viewBox="0 0 300 70">
        <Path d="M30 35 C 90 5, 120 65, 150 35 S 230 5, 270 35" stroke={colors.border} strokeWidth={6} strokeDasharray="2 10" strokeLinecap="round" fill="none" />
        <Path d="M30 35 C 90 5, 120 65, 150 35" stroke={colors.accent} strokeWidth={6} strokeLinecap="round" fill="none" />
        <Circle cx={30} cy={35} r={18} fill={colors.accent} />
        <Path d="M22 35l6 6 11-12" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Circle cx={150} cy={35} r={24} fill={colors.tram} />
        <Circle cx={270} cy={35} r={18} fill={colors.surface} stroke={colors.border} strokeWidth={2} />
      </Svg>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Muted>Done</Muted>
        <Text style={{ fontFamily: fonts.sansSemi, fontSize: 13, color: colors.tramInk }}>Next stop</Text>
        <Muted>Coming up</Muted>
      </View>
    </View>
  );
}

export default function TourScreen() {
  const router = useRouter();
  const { now, updateSettings } = useStore();
  const [i, setI] = useState(0);
  const fade = useState(() => new Animated.Value(0))[0];
  const anchor = sentenceById['s0-anchor'];

  const slides: Slide[] = [
    {
      title: 'Bem-vindo à Bica',
      mood: 'cheer',
      says: 'Olá! I’m the guarda-freio, your tram driver. I’ll take you across European Portuguese, one stop at a time.',
      body: (
        <View style={{ alignItems: 'center', paddingVertical: 8 }}>
          <Guarda size={170} mood="happy" />
        </View>
      ),
    },
    {
      title: 'Why sentences first',
      says: 'Most apps hand you random words. Here every word arrives inside a real sentence, so from day one you see how Portuguese fits together.',
      body: (
        <View style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, padding: 16, gap: 10 }}>
          <SentenceView sentence={anchor} size={20} />
          <Muted>{anchor.en}</Muted>
          <PlayButtons text={anchor.pt} clipId={anchor.id} compact />
          <Text style={{ fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.inkSoft }}>
            Once you know the pattern, swapping one word gives you a new sentence: sopa quente, café frio, não como carne.
          </Text>
        </View>
      ),
    },
    {
      title: 'Five kinds of word',
      says: 'Every sentence is built from five kinds of word, and each has its own colour. Your first few stops explain them one by one.',
      body: (
        <View style={{ gap: 8 }}>
          {PARTS.map(([p, text]) => (
            <View key={p} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.surface, borderLeftWidth: 5, borderLeftColor: partColor[p].bar, borderRadius: 0, paddingVertical: 8, paddingHorizontal: 12 }}>
              <PartTag part={p} />
              <Text style={{ flex: 1, fontFamily: fonts.sans, fontSize: 14, color: colors.inkSoft }}>{text}</Text>
            </View>
          ))}
        </View>
      ),
    },
    {
      title: 'How a lesson works',
      says: 'Each stop on the line is a short lesson, about five minutes. It always goes in the same order.',
      body: (
        <View style={{ gap: 6 }}>
          {LESSON.map(([name, text], n) => (
            <View key={name} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontFamily: fonts.sansSemi, fontSize: 13, color: colors.onAccent }}>{n + 1}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: fonts.sansSemi, fontSize: 14, color: colors.ink }}>{name}</Text>
                <Text style={{ fontFamily: fonts.sans, fontSize: 13, color: colors.muted }}>{text}</Text>
              </View>
            </View>
          ))}
        </View>
      ),
    },
    {
      title: 'Your Route',
      says: 'The Route tab is the tram line for the unit you’re on. The yellow stop is next. Tap any stop to see what it teaches, then Start lesson.',
      body: <MiniLine />,
    },
    {
      title: 'Map, Gym and Me',
      says: 'Three more tabs along the bottom.',
      body: (
        <View style={{ gap: 8 }}>
          <Row icon={<LineIcon color={colors.accent} size={20} />} title="Route" text="Today’s tram line and your next stop." />
          <Row icon={<MapIcon color={colors.accent} size={20} />} title="Map" text={`The whole journey: ${ALL_STOPS.length} stops in seven sections, from first words to real conversations, more verbs, everyday vocabulary and Portuguese sayings.`} />
          <Row icon={<GymIcon color={colors.accent} size={20} />} title="Gym" text="A few minutes a day on what you’ve learned. Words come back just before you’d forget them." />
          <Row icon={<MeIcon color={colors.accent} size={20} />} title="Me" text="Theme words (food, travel, work, family), voice speed, daily goal, reminders and this tour." />
        </View>
      ),
    },
    {
      title: 'Vamos!',
      mood: 'cheer',
      says: 'All aboard! First stop: what a noun is.',
      body: (
        <View style={{ alignItems: 'center', paddingVertical: 8 }}>
          <Guarda size={150} mood="cheer" />
        </View>
      ),
    },
  ];

  useEffect(() => {
    fade.setValue(0);
    Animated.timing(fade, { toValue: 1, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [i, fade]);

  const last = i === slides.length - 1;
  const finish = (start: boolean) => {
    updateSettings({ tourSeen: now || Date.now() });
    if (router.canGoBack()) router.back();
    else router.replace('/');
    if (start) setTimeout(() => router.push({ pathname: '/stop/[id]', params: { id: ALL_STOPS[0].id } }), 50);
  };
  const slide = slides[i];

  return (
    <Screen
      footer={
        <View style={{ gap: 12 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6 }}>
            {slides.map((_, n) => (
              <View key={n} style={{ width: n === i ? 20 : 8, height: 8, borderRadius: 4, backgroundColor: n === i ? colors.accent : colors.border }} />
            ))}
          </View>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            {i > 0 ? <Button kind="secondary" label="Back" onPress={() => setI(i - 1)} style={{ flex: 1 }} /> : null}
            {last ? (
              <Button label="Start my first stop" onPress={() => finish(true)} style={{ flex: 2 }} />
            ) : (
              <Button label="Next" onPress={() => setI(i + 1)} style={{ flex: 2 }} />
            )}
          </View>
          {last ? <Button kind="ghost" label="Just show me my Route" onPress={() => finish(false)} /> : null}
        </View>
      }
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ fontFamily: fonts.sansSemi, fontSize: 12, letterSpacing: 0.6, color: colors.accent }}>
          {i + 1} OF {slides.length}
        </Text>
        {!last ? (
          <Pressable accessibilityRole="button" onPress={() => finish(false)} hitSlop={10} style={{ minHeight: 44, justifyContent: 'center' }}>
            <Text style={{ fontFamily: fonts.sansSemi, fontSize: 15, color: colors.muted }}>Skip</Text>
          </Pressable>
        ) : null}
      </View>
      <Animated.View
        key={i}
        style={{ gap: 16, opacity: fade, transform: [{ translateY: fade.interpolate({ inputRange: [0, 1], outputRange: [14, 0] }) }] }}
      >
        <Text style={{ fontFamily: fonts.serif, fontSize: 30, color: colors.ink }}>{slide.title}</Text>
        {slide.body}
        {i === 0 || last ? (
          <Text style={{ fontFamily: fonts.sans, fontSize: 17, lineHeight: 25, color: colors.ink, textAlign: 'center' }}>{slide.says}</Text>
        ) : (
          <GuardaSays mood={slide.mood ?? 'idle'} size={72}>
            {slide.says}
          </GuardaSays>
        )}
      </Animated.View>
    </Screen>
  );
}
