// app/(auth)/sign-in.js
// Email + password sign-in for existing accounts.
//
// After a successful sign-in this screen does NOTHING else: the auth store
// updates, the root layout's protected navigation switches to the tabs, and
// this screen disappears by itself. That is what prevents redirect loops.

import { useRef, useState } from 'react';
import { Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import AuthShell from '../../src/components/auth/AuthShell';
import { Button, Field, PasswordField, FormMessage, TextLink } from '../../src/components/ui';
import { useTheme, textStyles } from '../../src/theme';
import { useAuthStore } from '../../src/store/authStore';
import { resendConfirmation } from '../../src/services/auth';
import { isSupabaseConfigured } from '../../src/lib/supabase';
import { haptics } from '../../src/lib/haptics';

export default function SignInScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const signIn = useAuthStore((s) => s.signIn);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState(null); // { message, code }
  const [notice, setNotice] = useState(null); // { variant, message }
  const [loading, setLoading] = useState(false);

  const passwordRef = useRef(null);

  const submit = async () => {
    if (loading) return;

    const cleanEmail = email.trim();
    const problems = {};
    if (!cleanEmail) problems.email = 'Enter your email.';
    if (!password) problems.password = 'Enter your password.';

    setFieldErrors(problems);
    setFormError(null);
    setNotice(null);
    if (problems.email || problems.password) {
      haptics.warning();
      return;
    }

    setLoading(true);
    const result = await signIn(cleanEmail, password);

    if (!result.ok) {
      setLoading(false);
      setFormError({ message: result.error, code: result.code });
      haptics.error();
    }
    // On success there is nothing to do here (see the note at the top).
  };

  // Shown when the project needs the email confirmed before signing in
  const resend = async () => {
    const result = await resendConfirmation(email.trim());
    setNotice(
      result.ok
        ? { variant: 'success', message: 'Confirmation email sent. Check your inbox.' }
        : { variant: 'error', message: result.error }
    );
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to pick up where you left off."
      footer={
        <>
          <Text style={[textStyles.muted, { color: colors.muted }]}>New to Fraim Watch?</Text>
          <TextLink label="Create account" onPress={() => router.push('/sign-up')} />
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
          actionLabel={formError.code === 'email_not_confirmed' ? 'Resend confirmation email' : undefined}
          onAction={formError.code === 'email_not_confirmed' ? resend : undefined}
        />
      ) : null}

      {notice ? <FormMessage variant={notice.variant} message={notice.message} /> : null}

      <Field
        label="EMAIL"
        value={email}
        onChangeText={(value) => {
          setEmail(value);
          if (fieldErrors.email) setFieldErrors((e) => ({ ...e, email: null }));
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
          if (fieldErrors.password) setFieldErrors((e) => ({ ...e, password: null }));
        }}
        error={fieldErrors.password}
        autoComplete="current-password"
        returnKeyType="go"
        onSubmitEditing={submit}
        editable={!loading}
      />

      <TextLink
        label="Forgot password?"
        align="right"
        onPress={() => router.push('/forgot-password')}
        disabled={loading}
        style={styles.forgot}
      />

      <Button
        title="Sign In"
        onPress={submit}
        loading={loading}
        disabled={!isSupabaseConfigured}
        haptic="light"
      />

      <Text style={[textStyles.small, styles.hint, { color: colors.muted }]}>
        Signed up with an email link and never set a password? Use "Forgot password?" to set one.
      </Text>
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  forgot: { marginTop: -4, marginBottom: 10 },
  hint: { marginTop: 14, textAlign: 'center' },
});