// src/services/auth.js
// The only place the app talks to Supabase Auth (sign in / sign up / sign out).
//
// Every function here:
//   - NEVER throws. It always returns a plain result object:
//         success: { ok: true, ... }
//         failure: { ok: false, error: 'friendly message', code: 'machine_code' | null }
//   - uses only the publishable key through src/lib/supabase.js
//
// The screens call these and just show result.error when ok is false.

import { supabase } from '../lib/supabase';
import { secureStorage } from '../lib/secureStorage';
import { friendlyAuthError } from '../lib/authErrors';

// Rules copied from the website
export const PASSWORD_MIN_LENGTH = 6;
export const DISPLAY_NAME_MAX_LENGTH = 24;

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

const fail = (error, code = null) => ({ ok: false, error, code });

// ---------------------------------------------------------------------------
// Input checks (each returns an error message, or null when the value is fine)
// ---------------------------------------------------------------------------
export function validateEmail(email) {
  const value = String(email || '').trim();
  if (!value) return 'Enter your email.';
  if (!EMAIL_PATTERN.test(value)) return "That email address doesn't look valid.";
  return null;
}

export function validatePassword(password) {
  if (!password) return 'Enter a password.';
  if (String(password).length < PASSWORD_MIN_LENGTH) {
    return `Password needs at least ${PASSWORD_MIN_LENGTH} characters.`;
  }
  return null;
}

// ---------------------------------------------------------------------------
// Sign in with email + password (existing accounts)
// ---------------------------------------------------------------------------
export async function signIn(email, password) {
  const cleanEmail = String(email || '').trim();

  if (!cleanEmail || !password) {
    return fail('Enter your email and password.', 'missing_fields');
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password,
    });

    if (error) return fail(friendlyAuthError(error), error.code || null);

    return { ok: true, session: data.session, user: data.user };
  } catch (err) {
    return fail(friendlyAuthError(err));
  }
}

// ---------------------------------------------------------------------------
// Create a new account (same call the website makes)
//   On success, status is:
//     'signedIn'     the account works immediately (a session came back)
//     'confirmEmail' the project requires email confirmation first
// ---------------------------------------------------------------------------
export async function signUp({ email, password, displayName }) {
  const cleanEmail = String(email || '').trim();
  const cleanName = String(displayName || '').trim().slice(0, DISPLAY_NAME_MAX_LENGTH);

  if (!cleanEmail || !password) {
    return fail('Enter your email and password.', 'missing_fields');
  }

  const emailProblem = validateEmail(cleanEmail);
  if (emailProblem) return fail(emailProblem, 'invalid_email');

  const passwordProblem = validatePassword(password);
  if (passwordProblem) return fail(passwordProblem, 'weak_password');

  try {
    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
      // The display name travels with the sign-up, exactly like the website.
      options: { data: { display_name: cleanName } },
    });

    if (error) return fail(friendlyAuthError(error), error.code || null);

    // When an account with this email already exists, Supabase hides it by
    // returning a user with NO identities (the website checks the same thing).
    if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      return fail(
        'An account with this email already exists. Try signing in instead.',
        'user_already_exists'
      );
    }

    if (data?.session) {
      return { ok: true, status: 'signedIn', session: data.session, user: data.user };
    }

    return { ok: true, status: 'confirmEmail', session: null, user: data?.user ?? null };
  } catch (err) {
    return fail(friendlyAuthError(err));
  }
}

// ---------------------------------------------------------------------------
// Sign out
//   Asks Supabase to end the session on this phone. If that fails (for
//   example you are offline) the stored login is removed anyway, so you are
//   never "stuck signed in". Same idea as the website's forced local clear.
// ---------------------------------------------------------------------------
export async function signOut() {
  let problem = null;

  try {
    const { error } = await supabase.auth.signOut({ scope: 'local' });
    if (error) problem = error;
  } catch (err) {
    problem = err;
  }

  if (problem) {
    try {
      const storageKey = supabase.auth.storageKey;
      if (storageKey) {
        await secureStorage.removeItem(storageKey);
      } else {
        console.warn('[auth] Could not find the session storage key to clear.');
      }
    } catch (err) {
      console.warn('[auth] Could not clear the stored session:', err?.message);
    }
  }

  return { ok: true, warning: problem ? friendlyAuthError(problem) : null };
}

// ---------------------------------------------------------------------------
// Password recovery (Stage 4)
//   Asks Supabase to email a reset link. NO redirect address is passed on
//   purpose: Supabase then uses your project's configured Site URL (the
//   website), so this works with no dashboard changes. An in-app reset screen
//   would need "fraimwatch://" added to Supabase's allowed redirect URLs.
//
//   For privacy, Supabase answers "ok" even if no account uses that email,
//   so the screen must not say whether an account exists.
// ---------------------------------------------------------------------------
export async function requestPasswordReset(email) {
  const cleanEmail = String(email || '').trim();

  const problem = validateEmail(cleanEmail);
  if (problem) return fail(problem, 'invalid_email');

  try {
    const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail);
    if (error) return fail(friendlyAuthError(error), error.code || null);
    return { ok: true };
  } catch (err) {
    return fail(friendlyAuthError(err));
  }
}

// ---------------------------------------------------------------------------
// Send the sign-up confirmation email again (used when the project requires
// email confirmation).
// ---------------------------------------------------------------------------
export async function resendConfirmation(email) {
  const cleanEmail = String(email || '').trim();
  if (!cleanEmail) return fail('Enter your email.', 'missing_fields');

  try {
    const { error } = await supabase.auth.resend({ type: 'signup', email: cleanEmail });
    if (error) return fail(friendlyAuthError(error), error.code || null);
    return { ok: true };
  } catch (err) {
    return fail(friendlyAuthError(err));
  }
}