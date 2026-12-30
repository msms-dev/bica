import { useEffect } from 'react';
import { View } from 'react-native';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { IBMPlexSans_400Regular } from '@expo-google-fonts/ibm-plex-sans/400Regular';
import { IBMPlexSans_500Medium } from '@expo-google-fonts/ibm-plex-sans/500Medium';
import { IBMPlexSans_600SemiBold } from '@expo-google-fonts/ibm-plex-sans/600SemiBold';
import { IBMPlexSans_700Bold } from '@expo-google-fonts/ibm-plex-sans/700Bold';
import { IBMPlexSansCondensed_600SemiBold } from '@expo-google-fonts/ibm-plex-sans-condensed/600SemiBold';
import { IBMPlexSansCondensed_700Bold } from '@expo-google-fonts/ibm-plex-sans-condensed/700Bold';
import { StoreProvider } from '../engine/store.tsx';
import { LaunchBica } from '../components/LaunchBica.tsx';
import { colors } from '../theme/tokens.ts';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const [loaded, error] = useFonts({
    IBMPlexSans_400Regular,
    IBMPlexSans_500Medium,
    IBMPlexSans_600SemiBold,
    IBMPlexSans_700Bold,
    IBMPlexSansCondensed_600SemiBold,
    IBMPlexSansCondensed_700Bold,
  });

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync().catch(() => {});
  }, [loaded, error]);

  if (!loaded && !error) return <View style={{ flex: 1, backgroundColor: colors.bg }} />;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StoreProvider>
          <StatusBar style="dark" />
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="stop/[id]" options={{ gestureEnabled: false }} />
            <Stack.Screen name="unit/[id]" />
            <Stack.Screen name="gym/session" options={{ gestureEnabled: false }} />
            <Stack.Screen name="verbs/index" />
            <Stack.Screen name="verbs/[id]" />
            <Stack.Screen name="verbs/tenses" options={{ presentation: 'modal' }} />
            <Stack.Screen name="arrive/[id]" options={{ animation: 'fade_from_bottom' }} />
            <Stack.Screen name="settings" />
            <Stack.Screen name="words" />
            <Stack.Screen name="tour" options={{ gestureEnabled: false, animation: 'fade' }} />
          </Stack>
          <LaunchBica />
        </StoreProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
