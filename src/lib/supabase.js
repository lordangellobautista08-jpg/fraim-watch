// src/lib/supabase.js
//
// The one and only Supabase client for the app. Every screen and service
// imports `supabase` from here.
//
// SECURITY RULES
//   - Only the PUBLISHABLE key is used. It is designed to be public, and your
//     database's Row Level Security decides what each signed-in user can see.
//   - NEVER put a service-role / secret key in this project, in .env.local,
//     or anywhere else. Anything starting with EXPO_PUBLIC_ is bundled into the
//     app that gets installed on phones.
//   - The values come from .env.local (see the Stage 1 instructions).

import { AppState } from 'react-native';
import { createClient } from '@supabase/supabase-js';
import { secureStorage } from './secureStorage';

// IMPORTANT: these must be written exactly like this (process.env.NAME).
// Expo replaces them while bundling, and it can't do that for any other style
// such as destructuring or looking up names dynamically.
const rawUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const rawKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

const supabaseUrl = (rawUrl || '').trim().replace(/\/+$/, '');
const supabaseKey = (rawKey || '').trim();

// true only when both values exist and the URL looks right
export const isSupabaseConfigured = supabaseUrl.startsWith('https://') && supabaseKey.length > 0;

if (!isSupabaseConfigured) {
  console.error(
    '[supabase] Missing or invalid settings. Check .env.local (EXPO_PUBLIC_SUPABASE_URL and ' +
      'EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY), then restart with: npx expo start --tunnel --clear'
  );
}

// createClient throws if the URL is empty. The placeholders keep the app
// from crashing at start-up while still failing clearly on any request.
export const supabase = createClient(
  isSupabaseConfigured ? supabaseUrl : 'https://not-configured.invalid',
  isSupabaseConfigured ? supabaseKey : 'not-configured',
  {
    auth: {
      storage: secureStorage, // encrypted, see secureStorage.js
      autoRefreshToken: true, // renew the login automatically
      persistSession: true, // stay signed in after the app closes
      detectSessionInUrl: false, // an app has no browser address bar
    },
  }
);

// Pause token refreshing while the app is in the background and resume it
// when you come back (recommended by Supabase and Expo for mobile apps).
// The global holder avoids stacking duplicate listeners during Fast Refresh.
if (globalThis.__fraimWatchAppStateSub) {
  globalThis.__fraimWatchAppStateSub.remove();
}
globalThis.__fraimWatchAppStateSub = AppState.addEventListener('change', (state) => {
  if (state === 'active') {
    supabase.auth.startAutoRefresh();
  } else {
    supabase.auth.stopAutoRefresh();
  }
});

// A quick "can I reach the server?" check. It sends nothing private and
// returns a small result object; it never throws.
export async function pingSupabase() {
  if (!isSupabaseConfigured) {
    return { ok: false, status: null, error: 'Supabase settings are missing (.env.local).' };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(`${supabaseUrl}/auth/v1/health`, {
      headers: { apikey: supabaseKey },
      signal: controller.signal,
    });
    return { ok: res.ok, status: res.status, error: null };
  } catch (err) {
    return { ok: false, status: null, error: err?.message || 'Network request failed' };
  } finally {
    clearTimeout(timer);
  }
}