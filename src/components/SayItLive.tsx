// Live Say it: listens in European Portuguese, marks each word heard (green), nearly (yellow) or missed (red),
// and lets you hear your own attempt next to Bica's voice. Only imported from SayIt.tsx when the
// speech module is present (Bica's own build, not Expo Go).
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, Text, View } from 'react-native';
import { ExpoSpeechRecognitionModule, useSpeechRecognitionEvent } from 'expo-speech-recognition';
import { createAudioPlayer, type AudioPlayer } from 'expo-audio';
import { bestOf, expectedWords, type SayItResult } from '../engine/sayit.ts';
import { answerFeedback } from '../audio/sfx.ts';
import { stopSpeaking } from '../audio/speak.ts';
import { PlayButtons } from './bica.tsx';
import { colors, fonts, radius } from '../theme/tokens.ts';
import type { SayItProps } from './SayIt.tsx';

/** Recognition on the phone when it can, so your voice stays on it; falls back to Apple's servers once if not. */
let onDeviceWorks = true;

export function SayItLive({ sentence, english, clipId, onDone }: SayItProps) {
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState('');
  const [result, setResult] = useState<SayItResult | null>(null);
  const [problem, setProblem] = useState('');
  const [mine, setMine] = useState<string | null>(null);
  const [tries, setTries] = useState(0);
  const player = useRef<AudioPlayer | null>(null);
  const usedOnDevice = useRef(false);
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!listening) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 700, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0, duration: 700, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [listening, pulse]);

  useEffect(
    () => () => {
      player.current?.remove();
      ExpoSpeechRecognitionModule.abort();
    },
    [],
  );

  useSpeechRecognitionEvent('start', () => setListening(true));
  useSpeechRecognitionEvent('end', () => setListening(false));
  useSpeechRecognitionEvent('audioend', (e) => {
    if (e.uri) setMine(e.uri);
  });
  useSpeechRecognitionEvent('result', (e) => {
    const guesses = e.results.map((r) => r.transcript).filter(Boolean);
    setHeard(guesses[0] ?? '');
    if (e.isFinal) {
      const r = bestOf(sentence, guesses);
      setResult(r);
      answerFeedback(r.passed);
      onDone?.(r.passed);
    }
  });
  useSpeechRecognitionEvent('error', (e) => {
    setListening(false);
    // On-device Portuguese may not be installed: try once more through Apple's servers.
    if (usedOnDevice.current && (e.error === 'language-not-supported' || e.error === 'service-not-allowed')) {
      onDeviceWorks = false;
      void listen();
      return;
    }
    if (e.error === 'no-speech' || e.error === 'speech-timeout') setProblem("Didn't catch that. Try again, a little louder and closer.");
    else if (e.error === 'not-allowed') setProblem('Bica needs the microphone and speech recognition. You can allow them in your iPhone Settings, under Bica.');
    else if (e.error === 'network') setProblem('Speech recognition needs an internet connection on this phone. Try again when you are online.');
    else if (e.error !== 'aborted') setProblem('Speech recognition stopped. Try again.');
  });

  async function listen() {
    stopSpeaking();
    player.current?.pause();
    setProblem('');
    setResult(null);
    setHeard('');
    const perm = await ExpoSpeechRecognitionModule.requestPermissionsAsync();
    if (!perm.granted) {
      setProblem('Bica needs the microphone and speech recognition. You can allow them in your iPhone Settings, under Bica.');
      return;
    }
    const onDevice = onDeviceWorks && ExpoSpeechRecognitionModule.supportsOnDeviceRecognition();
    usedOnDevice.current = onDevice;
    const wordCount = sentence.split(/\s+/).filter(Boolean).length;
    setTries((n) => n + 1);
    ExpoSpeechRecognitionModule.start({
      lang: 'pt-PT',
      interimResults: true,
      continuous: false,
      maxAlternatives: 5,
      contextualStrings: expectedWords(sentence),
      requiresOnDeviceRecognition: onDevice,
      addsPunctuation: false,
      iosTaskHint: wordCount <= 2 ? 'confirmation' : 'unspecified',
      recordingOptions: ExpoSpeechRecognitionModule.supportsRecording() ? { persist: true } : undefined,
    });
  }

  const hearMine = () => {
    if (!mine) return;
    stopSpeaking();
    player.current?.remove();
    player.current = createAudioPlayer({ uri: mine });
    player.current.play();
  };

  const words = result?.words ?? sentence.split(/\s+/).filter(Boolean).map((word) => ({ word, heard: false, close: false }));
  const heardCount = result ? result.words.filter((w) => w.heard).length : 0;

  return (
    <View style={{ backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 2, borderColor: colors.border, padding: 16, gap: 14 }}>
      <View style={{ gap: 6 }}>
        <Text style={{ fontFamily: fonts.bold, fontSize: 15, color: colors.accent }}>Say it</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }} accessibilityLabel={result ? `${heardCount} of ${result.words.length} words heard` : sentence}>
          {words.map((w, i) => {
            const tone = !result ? null : w.heard ? (w.close ? 'close' : 'good') : 'bad';
            return (
              <View
                key={i}
                style={{
                  borderRadius: 8,
                  paddingHorizontal: tone ? 8 : 0,
                  paddingVertical: 2,
                  backgroundColor: tone === 'good' ? colors.goodTint : tone === 'close' ? colors.tramTint : tone === 'bad' ? colors.badTint : 'transparent',
                }}
              >
                <Text style={{ fontFamily: fonts.bold, fontSize: 24, color: tone === 'good' ? colors.goodInk : tone === 'close' ? colors.tramInk : tone === 'bad' ? colors.badInk : colors.ink }}>
                  {w.word.replace(/\.$/, '')}
                </Text>
              </View>
            );
          })}
        </View>
        {english ? <Text style={{ fontFamily: fonts.sans, fontSize: 15, color: colors.muted }}>{english}</Text> : null}
      </View>

      <View style={{ gap: 6 }}>
        <Text style={{ fontFamily: fonts.sansSemi, fontSize: 13, color: colors.muted }}>Hear Bica say it first</Text>
        <PlayButtons text={sentence} clipId={clipId} compact />
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={listening ? 'Listening. Tap when you have finished' : result ? 'Try again' : 'Tap and say it'}
        onPress={listening ? () => ExpoSpeechRecognitionModule.stop() : () => void listen()}
        style={({ pressed }) => ({
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          minHeight: 58,
          borderRadius: radius.lg,
          backgroundColor: listening ? colors.bad : colors.accent,
          borderBottomWidth: pressed ? 1 : 4,
          marginTop: pressed ? 3 : 0,
          borderColor: listening ? colors.badDark : colors.accentDark,
        })}
      >
        <Animated.View
          style={{
            width: 14,
            height: 14,
            borderRadius: 7,
            backgroundColor: colors.onAccent,
            opacity: listening ? pulse.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] }) : 1,
            transform: [{ scale: listening ? pulse.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1.3] }) : 1 }],
          }}
        />
        <Text style={{ fontFamily: fonts.bold, fontSize: 17, color: colors.onAccent }}>
          {listening ? 'Listening… tap when done' : result ? 'Try again' : 'Tap and say it'}
        </Text>
      </Pressable>

      {listening && heard ? <Text style={{ fontFamily: fonts.sans, fontSize: 15, color: colors.muted }}>Hearing: {heard}</Text> : null}

      {result ? (
        <View style={{ backgroundColor: result.passed ? colors.goodTint : colors.badTint, borderRadius: radius.md, padding: 14, gap: 6 }}>
          <Text style={{ fontFamily: fonts.bold, fontSize: 19, color: result.passed ? colors.goodInk : colors.badInk }}>
            {result.passed ? 'Muito bem!' : tries >= 3 ? 'Good effort' : 'Nearly'}
          </Text>
          <Text style={{ fontFamily: fonts.sans, fontSize: 15, lineHeight: 21, color: result.passed ? colors.goodInk : colors.badInk }}>
            {result.passed
              ? `${heardCount} of ${result.words.length} words heard.${result.words.some((w) => w.close) ? ' Yellow words were close: listen to Bica and try them again.' : ''}`
              : tries >= 3
                ? 'Listen to yourself next to Bica, then carry on. It will come back in the Gym.'
                : 'The red words weren’t heard. Listen to Bica, then try once more.'}
          </Text>
          {result.heard ? <Text style={{ fontFamily: fonts.sans, fontSize: 13, color: colors.muted }}>Heard: {result.heard}</Text> : null}
        </View>
      ) : null}

      {mine && !listening ? (
        <Pressable accessibilityRole="button" onPress={hearMine} style={({ pressed }) => ({ alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44, paddingHorizontal: 14, borderRadius: 999, borderWidth: 2, borderColor: colors.border, backgroundColor: pressed ? colors.accentTint : colors.surface })}>
          <Text style={{ fontFamily: fonts.bold, fontSize: 15, color: colors.accent }}>▶ Hear yourself</Text>
        </Pressable>
      ) : null}

      {problem ? <Text style={{ fontFamily: fonts.sansMedium, fontSize: 15, lineHeight: 21, color: colors.badInk }}>{problem}</Text> : null}
    </View>
  );
}
