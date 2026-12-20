// app/_layout.js
// The root layout: runs once when the app starts and wraps every screen.
//   1. Starts listening for the Supabase login session
//   2. Keeps the splash screen visible until the fonts have loaded AND the
//      app knows whether someone is signed in
//   3. Sets a light status bar (clock/battery icons) for the dark theme
//   4. Provides the Stack navigator that holds the tabs
//
// (Stage 4 will add the redirects that send signed-out users to sign in.)

import { useEffect } from 'react';
import { View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
} from '@expo-google-fonts/inter';
import { colors } from '../src/theme';
import { useAuthStore } from '../src/store/authStore';

// Tell the splash screen to stay up until we say so (runs at import time)
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
  });

  const authStatus = useAuthStore((s) => s.status);

  // Start listening for the stored login session (once, when the app opens)
  useEffect(() => {
    useAuthStore.getState().init();
  }, []);

  // TEMPORARY (Stage 2): print the login status in the terminal so we can
  // check it works. This is removed in Stage 4.
  useEffect(() => {
    console.log('[Stage2] auth status:', authStatus);
  }, [authStatus]);

  // The app is "ready" when fonts are done (or failed) and the session is known
  const ready = (fontsLoaded || fontError) && authStatus !== 'loading';

  // Hide the splash only when ready. If font loading FAILS we still continue,
  // otherwise the app would be stuck on the splash screen forever.
  useEffect(() => {
    if (ready) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [ready]);

  // Draw nothing until ready (the splash screen is still showing)
  if (!ready) return null;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'fade',
          contentStyle: { backgroundColor: colors.bg },
        }}
      />
    </View>
  );
}