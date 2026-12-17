import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { Stack } from 'expo-router/stack';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';

import { Colors, Fonts } from '@/constants/theme';
import { observe } from '@/lib/observe';

SplashScreen.preventAutoHideAsync();

// SDK 58: one configure() call, before screens mount. Each later call replaces the whole config.
// Debug builds do not send metrics unless dispatchInDebug is true. Leave it off for a store build.
// Skipped in Expo Go, which has no Observe module (see src/lib/observe.ts).
observe?.Observe.configure({
  integrations: { 'expo-router': true },
});

function RootLayout() {
  const colorScheme = useColorScheme();
  const palette = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
  const base = colorScheme === 'dark' ? DarkTheme : DefaultTheme;

  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <ThemeProvider
      value={{
        ...base,
        colors: {
          ...base.colors,
          background: palette.background,
          card: palette.background,
          text: palette.text,
          primary: palette.accent,
          border: palette.border,
        },
      }}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShadowVisible: false,
          headerStyle: { backgroundColor: palette.background },
          headerTintColor: palette.text,
          headerTitleStyle: { color: palette.text, fontFamily: Fonts?.rounded },
          contentStyle: { backgroundColor: palette.background },
        }}>
        <Stack.Screen name="index" options={{ title: 'Todos' }} />
      </Stack>
    </ThemeProvider>
  );
}

export default observe ? observe.ObserveRoot.wrap(RootLayout) : RootLayout;
