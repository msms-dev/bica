// The Say it step. In Expo Go (no speech module) it asks you to say the sentence aloud and compare;
// in Bica's own build it loads the live version, which listens and marks each word.
import React from 'react';
import { Text, View } from 'react-native';
import { sayItAvailable } from '../engine/features.ts';
import { PlayButtons } from './bica.tsx';
import { colors, fonts, radius } from '../theme/tokens.ts';

export type SayItProps = { sentence: string; english?: string; clipId?: string; onDone?: (passed: boolean) => void };

export function SayIt(props: SayItProps) {
  if (!sayItAvailable) {
    return (
      <View style={{ backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 2, borderColor: colors.border, padding: 16, gap: 10 }}>
        <Text style={{ fontFamily: fonts.bold, fontSize: 15, color: colors.accent }}>Say it</Text>
        <Text style={{ fontFamily: fonts.bold, fontSize: 24, color: colors.ink }}>{props.sentence.replace(/\.$/, '')}</Text>
        {props.english ? <Text style={{ fontFamily: fonts.sans, fontSize: 15, color: colors.muted }}>{props.english}</Text> : null}
        <PlayButtons text={props.sentence} clipId={props.clipId} compact />
        <Text style={{ fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.muted }}>
          Say it out loud, then listen to Bica and compare. In Bica&apos;s own app build, Bica listens and marks each word.
        </Text>
      </View>
    );
  }
  // Loaded only here, because importing the speech module in Expo Go would crash.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { SayItLive } = require('./SayItLive.tsx') as typeof import('./SayItLive.tsx');
  return <SayItLive {...props} />;
}
