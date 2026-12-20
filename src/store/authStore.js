// src/store/authStore.js
// The single source of truth for "who is signed in?".
//
// status is one of:
//   'loading'    still reading the stored session (the splash screen stays up)
//   'signedOut'  nobody is signed in
//   'signedIn'   a user is signed in
//
// How to use it in any component:
//   const status = useAuthStore((s) => s.status);
//   const name   = useAuthStore((s) => s.displayName);
//
// The store listens to Supabase for changes (sign in, sign out, token renewal),
// so screens never have to track that themselves.

import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import * as authService from '../services/auth';
import { fetchDisplayName, initialDisplayName } from '../services/profile';
import { useThemeStore } from './themeStore';

// If the stored session somehow can't be read, don't leave the splash screen up
// forever: after this long, treat the user as signed out.
const FAILSAFE_MS = 8000;

// Anything tied to ONE user must be cleared when that user leaves, so the next
// person to sign in never inherits it. Add future user-specific stores here.
function resetUserScopedStores() {
  useThemeStore.getState().clearPathway();
}

export const useAuthStore = create((set, get) => ({
  status: 'loading',
  session: null,
  user: null,
  displayName: '',

  // Start listening. Called once from app/_layout.js. Safe to call again.
  init: () => {
    // Remove any earlier listener (happens during development Fast Refresh),
    // so we never end up with two listeners.
    if (globalThis.__fraimWatchAuthSub) {
      globalThis.__fraimWatchAuthSub.unsubscribe();
      globalThis.__fraimWatchAuthSub = null;
    }
    if (globalThis.__fraimWatchAuthFailsafe) {
      clearTimeout(globalThis.__fraimWatchAuthFailsafe);
    }

    // IMPORTANT: Supabase can freeze if other Supabase calls are made directly
    // inside this callback. So it only updates local state and defers all
    // other work (see applySession).
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (
        event === 'INITIAL_SESSION' ||
        event === 'SIGNED_IN' ||
        event === 'TOKEN_REFRESHED' ||
        event === 'USER_UPDATED'
      ) {
        applySession(session);
      } else if (event === 'SIGNED_OUT') {
        applySession(null);
      }
    });
    globalThis.__fraimWatchAuthSub = data.subscription;

    // Backup path: ask for the stored session directly in case the
    // INITIAL_SESSION event above never arrives.
    supabase.auth
      .getSession()
      .then(({ data: result }) => {
        if (get().status === 'loading') applySession(result?.session ?? null);
      })
      .catch((err) => {
        console.warn('[auth] Could not read the stored session:', err?.message);
        if (get().status === 'loading') applySession(null);
      });

    // Last-resort safety net against an endless splash screen.
    globalThis.__fraimWatchAuthFailsafe = setTimeout(() => {
      if (get().status === 'loading') {
        console.warn('[auth] Session check took too long; continuing as signed out.');
        applySession(null);
      }
    }, FAILSAFE_MS);
  },

  // Each action below returns the plain result object from src/services/auth.js
  // ({ ok: true, ... } or { ok: false, error: '...' }), so screens can show
  // result.error directly.
  signIn: async (email, password) => {
    const result = await authService.signIn(email, password);
    if (result.ok && result.session) applySession(result.session);
    return result;
  },

  signUp: async (details) => {
    const result = await authService.signUp(details);
    // Only a signed-in result carries a session; 'confirmEmail' does not.
    if (result.ok && result.status === 'signedIn' && result.session) {
      applySession(result.session);
    }
    return result;
  },

  signOut: async () => {
    const result = await authService.signOut();
    applySession(null);
    return result;
  },
}));

// ---------------------------------------------------------------------------
// Turns a Supabase session (or null) into store state. It can be called any
// number of times with the same data and does nothing harmful: the sign-in
// action and the Supabase listener both call it.
// ---------------------------------------------------------------------------
function applySession(session) {
  const previous = useAuthStore.getState();
  const user = session?.user ?? null;

  // Nobody is signed in
  if (!user) {
    if (previous.user) resetUserScopedStores(); // a user just left
    useAuthStore.setState({
      status: 'signedOut',
      session: null,
      user: null,
      displayName: '',
    });
    return;
  }

  const sameUser = previous.status === 'signedIn' && previous.user?.id === user.id;

  // A different account replaced the previous one: clear the old user's data
  if (previous.user && previous.user.id !== user.id) resetUserScopedStores();

  useAuthStore.setState({
    status: 'signedIn',
    session,
    user,
    // Keep the name we already have when only the token was renewed
    displayName: sameUser ? previous.displayName : initialDisplayName(user),
  });

  // New sign-in: load the saved profile name. This is deferred so it runs
  // AFTER the Supabase listener has finished (see the note in init).
  if (!sameUser) {
    setTimeout(async () => {
      const name = await fetchDisplayName(user);
      // Ignore the answer if someone else signed in while we were waiting
      if (useAuthStore.getState().user?.id === user.id) {
        useAuthStore.setState({ displayName: name });
      }
    }, 0);
  }
}