// app/_layout.js
// The root layout: runs once when the app starts and wraps every screen.
//   1. Keeps the splash screen visible while the Inter fonts load
//   2. Sets a light status bar (clock/battery icons) for the dark theme
//   3. Provides the Stack navigator that holds the tabs
//
// STAGE 1 ONLY: it also runs a short temporary self-test of the Supabase
// setup and prints the results in the terminal. This test is removed in Stage 2.

import { useEffect } from 'react';
import { View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
} from '@expo-google-fonts/inter';
import { colors } from '../src/theme';
import { supabase, isSupabaseConfigured, pingSupabase } from '../src/lib/supabase';
import { secureStorage } from '../src/lib/secureStorage';

// Tell the splash screen to stay up until we say so (runs at import time)
SplashScreen.preventAutoHideAsync().catch(() => {});

// ---------------------------------------------------------------------------
// TEMPORARY (Stage 1): self-test. Delete in Stage 2.
// Prints only yes/no results. It never prints keys, tokens or stored data.
// ---------------------------------------------------------------------------
async function runStage1Checks() {
  try {
    console.log('[Stage1] env configured:', isSupabaseConfigured);

    // 1. Does the encrypted storage work end to end on this phone?
    const testKey = 'fraimwatch-selftest';
    const plain = 'hello-encrypted';
    await secureStorage.setItem(testKey, plain);
    const raw = await AsyncStorage.getItem(testKey); // what is really stored on disk
    const back = await secureStorage.getItem(testKey);
    await secureStorage.removeItem(testKey);
    console.log('[Stage1] encrypted storage round trip:', back === plain ? 'OK' : 'FAILED');
    console.log(
      '[Stage1] stored value is encrypted (not plain text):',
      !!raw && raw !== plain && /^[0-9a-f]+$/i.test(raw)
    );

    // 2. Can the app reach your Supabase project?
    const ping = await pingSupabase();
    console.log(
      '[Stage1] supabase reachable:',
      ping.ok ? `OK (HTTP ${ping.status})` : `FAILED (${ping.status ?? ping.error})`
    );

    // 3. Is there a stored login session? (Expected: none for now.)
    const { data, error } = await supabase.auth.getSession();
    console.log(
      '[Stage1] stored session:',
      data?.session ? 'present' : 'none',
      error ? `| error: ${error.message}` : ''
    );
  } catch (err) {
    console.log('[Stage1] self-test crashed:', err?.message || err);
  }
}
// ---------------------------------------------------------------------------

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
  });

  // Hide the splash once fonts are ready. If loading FAILS we still hide it,
  // otherwise the app would be stuck on the splash screen forever.
  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded, fontError]);

  // TEMPORARY (Stage 1): run the self-test once at start-up.
  useEffect(() => {
    runStage1Checks();
  }, []);

  // Don't draw anything until we know the fonts are loaded (or failed)
  if (!fontsLoaded && !fontError) return null;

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