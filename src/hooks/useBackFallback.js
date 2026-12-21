
// src/hooks/useBackFallback.js
// Makes the phone's hardware Back button behave sensibly on screens that can
// be opened with NO history behind them (for example from a deep link, or
// after the app restores a screen). Without this, Android Back would close the
// whole app instead of going "up" to a sensible parent screen.
//
// How it stays out of the way:
//   - It is active ONLY while the screen is focused (useFocusEffect), so a
//     screen sitting underneath another one never reacts to Back.
//   - If there IS history to go back to, it does nothing and returns false,
//     so Expo Router's normal Back handling runs exactly as before.
//   - Only when there is nothing to go back to does it step in, replacing the
//     current screen with `fallbackHref`.
//
// BackButton calls this for you. You normally don't need to use it directly.
//
// Usage inside a screen component:
//   useBackFallback('/universe/marvel');

import { useCallback } from 'react';
import { BackHandler } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';

export function useBackFallback(fallbackHref = '/home') {
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
        // History exists: let Expo Router handle Back normally.
        if (router.canGoBack()) return false;
        // Nothing behind us: go to the parent screen instead of closing the app.
        router.replace(fallbackHref);
        return true;
      });
      return () => subscription.remove();
    }, [router, fallbackHref])
  );
}
