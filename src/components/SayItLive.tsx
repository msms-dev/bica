// Live Say it: listens in European Portuguese and marks each word heard or missed.
// Only imported from SayIt.tsx when the speech module is present.
import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { ExpoSpeechRecognitionModule, useSpeechRecognitionEvent } from 'expo-speech-recognition';
import { checkSaid, type SayItResult } from '../engine/sayit';
import { Body, Button, Card, Kicker, Muted } from './ui';
import { colors, fonts } from '../theme/tokens';
import type { SayItProps } from './SayIt';

export function SayItLive({ sentence, english, onDone }: SayItProps) {
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState('');
  const [result, setResult] = useState<SayItResult | null>(null);
  const [problem, setProblem] = useState('');

  useSpeechRecognitionEvent('start', () => setListening(true));
  useSpeechRecognitionEvent('end', () => setListening(false));
  useSpeechRecognitionEvent('result', (e) => {
    const text = e.results[0]?.transcript ?? '';
    setHeard(text);
    if (e.isFinal) {
      const r = checkSaid(sentence, text);
      setResult(r);
      onDone?.(r.passed);
    }
  });
  useSpeechRecognitionEvent('error', (e) => {
    setListening(false);
    setProblem(e.error === 'no-speech' ? "Didn't catch that. Try again a little louder." : 'Speech recognition stopped. Try again.');
  });

  const listen = async () => {
    setProblem('');
    setResult(null);
    setHeard('');
    const perm = await ExpoSpeechRecognitionModule.requestPermissionsAsync();
    if (!perm.granted) {
      setProblem('Bica needs the microphone and speech recognition. You can allow them in Settings.');
      return;
    }
    ExpoSpeechRecognitionModule.start({ lang: 'pt-PT', interimResults: true, continuous: false });
  };

  return (
    <Card>
      <Kicker>Say it</Kicker>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
        {(result?.words ?? sentence.split(/\s+/).map((word) => ({ word, heard: false }))).map((w, i) => (
          <Text
            key={i}
            style={{
              fontFamily: fonts.sansSemi,
              fontSize: 20,
              color: result ? (w.heard ? colors.good : colors.bad) : colors.ink,
            }}
          >
            {w.word}
          </Text>
        ))}
      </View>
      {english ? <Muted style={{ marginTop: 4 }}>{english}</Muted> : null}
      {heard ? <Muted style={{ marginTop: 10 }}>Heard: {heard}</Muted> : null}
      {result ? <Body style={{ marginTop: 6 }}>{result.passed ? 'Muito bem!' : 'Nearly. Try once more.'}</Body> : null}
      {problem ? <Body style={{ marginTop: 6, color: colors.bad }}>{problem}</Body> : null}
      <Button
        style={{ marginTop: 12 }}
        label={listening ? 'Listening… tap to stop' : result ? 'Try again' : 'Tap and say it'}
        onPress={listening ? () => ExpoSpeechRecognitionModule.stop() : listen}
      />
    </Card>
  );
}
