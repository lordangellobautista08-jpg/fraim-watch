// src/services/profile.js
// Looks up the name to greet the user with.
//
// This only READS the existing "profiles" table (the same query the website
// makes). It never writes anything, and your RLS policies decide what comes back.
//
// Order of preference:
//   1. profiles.display_name         (what the website uses)
//   2. the name typed at sign-up     (stored with the login, a handy backup)
//   3. the part of the email before the @

import { supabase } from '../lib/supabase';

const LAST_RESORT_NAME = 'Marvel fan';

// A name that is available instantly, with no network request, so the greeting
// never flickers while the real profile is loading.
export function initialDisplayName(user) {
  const fromSignUp = String(user?.user_metadata?.display_name || '').trim();
  if (fromSignUp) return fromSignUp;

  const fromEmail = String(user?.email || '').split('@')[0].trim();
  return fromEmail || LAST_RESORT_NAME;
}

// Fetches the saved profile name. Never throws: on any problem you simply get
// the instant fallback name above.
export async function fetchDisplayName(user) {
  const fallback = initialDisplayName(user);
  if (!user?.id) return fallback;

  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('display_name')
      .eq('id', user.id)
      .maybeSingle();

    if (error) {
      console.warn('[profile] Could not read the profile:', error.message);
      return fallback;
    }

    const name = String(data?.display_name || '').trim();
    return name || fallback;
  } catch (err) {
    console.warn('[profile] Could not read the profile:', err?.message);
    return fallback;
  }
}