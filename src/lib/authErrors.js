// src/lib/authErrors.js
// Supabase reports problems with technical codes and English sentences meant
// for developers. This file turns them into short messages a person can act on.
// It is used by src/services/auth.js, and the screens just display the result.

const NETWORK_HINTS = [
  'network request failed',
  'failed to fetch',
  'network error',
  'load failed',
  'timed out',
  'timeout',
];

// true when the problem is "the phone couldn't reach the server"
export function isNetworkError(error) {
  if (!error) return false;
  if (error.name === 'AuthRetryableFetchError') return true;
  const message = String(error.message || '').toLowerCase();
  return NETWORK_HINTS.some((hint) => message.includes(hint));
}

// Returns a friendly sentence for any error that comes back from Supabase Auth.
export function friendlyAuthError(error) {
  if (!error) return 'Something went wrong. Please try again.';

  if (isNetworkError(error)) {
    return "Can't reach the server. Check your internet connection and try again.";
  }

  const code = String(error.code || '').toLowerCase();
  const message = String(error.message || '');
  const lower = message.toLowerCase();
  const status = Number(error.status) || 0;

  // Wrong email or password. If the account was made with an email link and
  // never got a password, there is no password to match: same hint as the website.
  if (code === 'invalid_credentials' || lower.includes('invalid login credentials')) {
    return (
      "Email or password doesn't match. If you originally signed up with an email link and " +
      'never set a password, set one on the Fraim website first, then sign in here.'
    );
  }

  if (code === 'email_not_confirmed' || lower.includes('email not confirmed')) {
    return 'Please confirm your email first. Check your inbox for the confirmation link, then sign in.';
  }

  if (
    code === 'user_already_exists' ||
    code === 'email_exists' ||
    lower.includes('already registered') ||
    lower.includes('already been registered')
  ) {
    return 'An account with this email already exists. Try signing in instead.';
  }

  if (code === 'weak_password' || lower.includes('password should be at least')) {
    return 'That password is too weak. Use at least 6 characters.';
  }

  if (
    code === 'over_request_rate_limit' ||
    code === 'over_email_send_rate_limit' ||
    status === 429 ||
    lower.includes('rate limit')
  ) {
    return 'Too many attempts. Please wait a minute and try again.';
  }

  if (code === 'signup_disabled' || lower.includes('signups not allowed')) {
    return 'Creating new accounts is turned off right now.';
  }

  if (code === 'email_address_invalid' || lower.includes('invalid email')) {
    return "That email address doesn't look valid.";
  }

  if (code === 'user_banned') {
    return 'This account has been disabled.';
  }

  if (
    code === 'session_expired' ||
    code === 'refresh_token_not_found' ||
    code === 'refresh_token_already_used'
  ) {
    return 'Your session expired. Please sign in again.';
  }

  if (status >= 500) {
    return 'The server had a problem. Please try again in a moment.';
  }

  // Anything unexpected: show the server's own wording rather than hiding it.
  return message || 'Something went wrong. Please try again.';
}