// The Say it step. In Expo Go (no speech module) it shows a "Coming soon" card;
// in Bica's own build it loads the live version.
import React from 'react';
import { View } from 'react-native';
import { sayItAvailable } from '../engine/features';
import { Body, Card, Kicker, Muted } from './ui';
import { colors } from '../theme/tokens';

export type SayItProps = { sentence: string; english?: string; onDone?: (passed: boolean) => void };

export function SayIt(props: SayItProps) {
  if (!sayItAvailable) {
    return (
      <Card>
        <Kicker>Say it</Kicker>
        <Body style={{ marginTop: 6 }}>Coming soon</Body>
        <Muted style={{ marginTop: 4 }}>
          Speaking practice switches on when Bica has its own app build. For now, say the sentence out loud and
          compare it with the audio.
        </Muted>
        <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 12 }} />
        <Body>{props.sentence}</Body>
      </Card>
    );
  }
  // Loaded only here, because importing the speech module in Expo Go would crash.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { SayItLive } = require('./SayItLive') as typeof import('./SayItLive');
  return <SayItLive {...props} />;
}
