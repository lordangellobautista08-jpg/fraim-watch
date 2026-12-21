// app/(auth)/sign-up.js
// Create a new account: display name, email, password.
//
// Two possible outcomes, depending on how the Supabase project is set up:
//   - signed in immediately: nothing to do here; the protected navigation
//     switches to the tabs by itself.
//   - email confirmation required: a "Check your email" message with a
//     Resend button (with a 60-second cooldown).

import { useRef, useState } from 'react';
import { Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import AuthShell from '../../src/components/auth/AuthShell';
import { Button, Field, PasswordField, FormMessage, TextLink } from '../../src/components/ui';
import { useTheme, textStyles } from '../../src/theme';
import { useAuthStore } from '../../src/store/authStore';
import {
  resendConfirmation,
  validateEmail,
  validatePassword,
  DISPLAY_NAME_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
} from '../../src/services/auth';
import { useCooldown } from '../../src/hooks/useCooldown';
import { isSupabaseConfigured } from '../../src/lib/supabase';
import { haptics } from '../../src/lib/haptics';

export default function SignUpScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const signUp = useAuthStore((s) => s.signUp);

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState(null); // { message, code }
  const [loading, setLoading] = useState(false);

  // Set after a successful sign-up that needs email confirmation
  const [sentTo, setSentTo] = useState(null);
  const [resendBusy, setResendBusy] = useState(false);
  const [resendNote, setResendNote] = useState(null); // { variant, message }
  const cooldown = useCooldown(60);

  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const goToSignIn = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/sign-in');
  };

  const clearError = (name) => {
    if (fieldErrors[name]) setFieldErrors((e) => ({ ...e, [name]: null }));
  };

  const submit = async () => {
    if (loading) return;

    const cleanName = displayName.trim();
    const cleanEmail = email.trim();
    const problems = {};
    if (!cleanName) problems.displayName = 'Choose a display name.';
    const emailProblem = validateEmail(cleanEmail);
    if (emailProblem) problems.email = emailProblem;
    const passwordProblem = validatePassword(password);
    if (passwordProblem) problems.password = passwordProblem;

    setFieldErrors(problems);
    setFormError(null);
    if (Object.keys(problems).length > 0) {
      haptics.warning();
      return;
    }

    setLoading(true);
    const result = await signUp({ email: cleanEmail, password, displayName: cleanName });

    if (!result.ok) {
      setLoading(false);
      setFormError({ message: result.error, code: result.code });
      haptics.error();
      return;
    }

    if (result.status === 'confirmEmail') {
      setLoading(false);
      setSentTo(cleanEmail);
      cooldown.start();
      haptics.success();
    }
    // status 'signedIn': nothing to do; the protected navigation takes over.
  };

  const resend = async () => {
    if (resendBusy || cooldown.active || !sentTo) return;
    setResendBusy(true);
    setResendNote(null);
    const result = await resendConfirmation(sentTo);
    setResendBusy(false);
    if (result.ok) {
      cooldown.start();
      setResendNote({ variant: 'success', message: 'Another email is on its way.' });
    } else {
      setResendNote({ variant: 'error', message: result.error });
    }
  };

  // -------- "Check your email" state --------
  // The "Back to sign in" button below is the only way back on this screen,
  // so there is no footer link here (it used to be shown twice).
  if (sentTo) {
    return (
      <AuthShell title="Check your email" subtitle="One more step before you can sign in.">
        <FormMessage
          variant="success"
          message={`We sent a confirmation link to ${sentTo}. Open it, then come back here and sign in.`}
        />
        {resendNote ? <FormMessage variant={resendNote.variant} message={resendNote.message} /> : null}

        <Button
          title={cooldown.active ? `Resend email (${cooldown.remaining}s)` : 'Resend email'}
          variant="secondary"
          onPress={resend}
          loading={resendBusy}
          disabled={cooldown.active}
        />
        <Button title="Back to sign in" onPress={goToSignIn} style={styles.gap} />
      </AuthShell>
    );
  }

  // -------- The form --------
  return (
    <AuthShell
      title="Create your account"
      subtitle="Track what you watch and pick up right where you left off."
      footer={
        <>
          <Text style={[textStyles.muted, { color: colors.muted }]}>Already have an account?</Text>
          <TextLink label="Sign in" onPress={goToSignIn} />
        </>
      }
    >
      {!isSupabaseConfigured ? (
        <FormMessage
          variant="error"
          message="The app isn't connected to its server yet. Check the .env.local settings and restart Expo."
        />
      ) : null}

      {formError ? (
        <FormMessage
          variant="error"
          message={formError.message}
          actionLabel={formError.code === 'user_already_exists' ? 'Go to sign in' : undefined}
          onAction={formError.code === 'user_already_exists' ? goToSignIn : undefined}
        />
      ) : null}

      <Field
        label="DISPLAY NAME"
        value={displayName}
        onChangeText={(value) => {
          setDisplayName(value);
          clearError('displayName');
        }}
        error={fieldErrors.displayName}
        maxLength={DISPLAY_NAME_MAX_LENGTH}
        autoCapitalize="words"
        autoComplete="name"
        placeholder="e.g. Iyo"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => emailRef.current?.focus()}
        editable={!loading}
      />

      <Field
        ref={emailRef}
        label="EMAIL"
        value={email}
        onChangeText={(value) => {
          setEmail(value);
          clearError('email');
        }}
        error={fieldErrors.email}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
        editable={!loading}
      />

      <PasswordField
        ref={passwordRef}
        label="PASSWORD"
        value={password}
        onChangeText={(value) => {
          setPassword(value);
          clearError('password');
        }}
        error={fieldErrors.password}
        hint={`At least ${PASSWORD_MIN_LENGTH} characters.`}
        autoComplete="new-password"
        returnKeyType="go"
        onSubmitEditing={submit}
        editable={!loading}
      />

      <Button
        title="Create Account"
        onPress={submit}
        loading={loading}
        disabled={!isSupabaseConfigured}
        haptic="light"
        style={styles.gap}
      />
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  gap: { marginTop: 10 },
});