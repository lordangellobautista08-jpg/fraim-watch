
// app/_layout.js
// The root layout: runs once when the app starts and wraps every screen.
//   1. Starts listening for the Supabase login session
//   2. Keeps the splash screen visible until the fonts have loaded AND the
//      app knows whether someone is signed in
//   3. Sets a light status bar (clock/battery icons) for the dark theme
//   4. PROTECTED NAVIGATION (Expo Router SDK 58): a screen whose guard fails
//      stays registered but renders a redirect to its "redirectTo" target.
//        signed in  -> the (auth) group redirects STRAIGHT to /home
//        signed out -> the signed-in group redirects to (auth)
//      IMPORTANT: the (auth) group must redirect directly to "/home" (not to
//      "index"). Chaining a second redirect through index stalled and left a
//      blank screen after signing in.
//   5. Phase 3: the full-screen Search route and the Universe hubs (Marvel)
//      sit in the signed-in group, so they are protected like Home.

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

  const isSignedIn = authStatus === 'signedIn';

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'none',
          contentStyle: { backgroundColor: colors.bg },
        }}
      >
        {/* Only while signed in */}
        <Stack.Protected guard={isSignedIn} redirectTo="(auth)">
          <Stack.Screen name="index" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="search" />
          <Stack.Screen name="universe" />
        </Stack.Protected>

        {/* Only while signed out. Redirects STRAIGHT to Home once signed in. */}
        <Stack.Protected guard={!isSignedIn} redirectTo="/home">
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
      </Stack>
    </View>
  );
}
