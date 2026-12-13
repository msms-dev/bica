import { Tabs } from 'expo-router';
import { GymIcon, LineIcon, MapIcon, MeIcon } from '../../components/icons.tsx';
import { colors, fonts } from '../../theme/tokens.ts';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarLabelStyle: { fontFamily: fonts.sansMedium, fontSize: 11 },
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Route', tabBarIcon: ({ color }) => <LineIcon color={String(color)} /> }} />
      <Tabs.Screen name="map" options={{ title: 'Map', tabBarIcon: ({ color }) => <MapIcon color={String(color)} /> }} />
      <Tabs.Screen name="gym" options={{ title: 'Gym', tabBarIcon: ({ color }) => <GymIcon color={String(color)} /> }} />
      <Tabs.Screen name="me" options={{ title: 'Me', tabBarIcon: ({ color }) => <MeIcon color={String(color)} /> }} />
    </Tabs>
  );
}
