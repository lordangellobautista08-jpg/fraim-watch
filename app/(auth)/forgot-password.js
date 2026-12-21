// app/(auth)/forgot-password.js
// Password recovery. Sends a reset email through Supabase.
//
// The email link opens the website (the project's configured Site URL), where
// the person can use "Set / Change Password", then they sign in here again.
// For privacy the message never says whether an account exists for the email.

import { useState } from 'react';
import { Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import AuthShell from '../../src/components/auth/AuthShell';
import { Button, Field, FormMessage, TextLink } from '../../src/components/ui';
import { useTheme, textStyles } from '../../src/theme';
import { requestPasswordReset, validateEmail } from '../../src/services/auth';
import { useCooldown } from '../../src/hooks/useCooldown';
import { isSupabaseConfigured } from '../../src/lib/supabase';
import { haptics } from '../../src/lib/haptics';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { colors } = useTheme();

  const [email, setEmail] = useState('');
  const [fieldError, setFieldError] = useState(null);
  const [formError, setFormError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [sentTo, setSentTo] = useState(null);
  const cooldown = useCooldown(60);

  const goToSignIn = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/sign-in');
  };

  const send = async () => {
    if (loading || cooldown.active) return;

    const cleanEmail = (sentTo || email).trim();
    const problem = validateEmail(cleanEmail);
    setFieldError(problem);
    setFormError(null);
    if (problem) {
      haptics.warning();
      return;
    }

    setLoading(true);
    const result = await requestPasswordReset(cleanEmail);
    setLoading(false);

    if (!result.ok) {
      setFormError(result.error);
      haptics.error();
      return;
    }

    setSentTo(cleanEmail);
    cooldown.start();
    haptics.success();
  };

  // -------- "Link sent" state --------
  // The "Back to sign in" button below is the only way back on this screen,
  // so there is no footer link here (it used to be shown twice).
  if (sentTo) {
    return (
      <AuthShell title="Check your email" subtitle="Your reset link is on its way.">
        <FormMessage
          variant="success"
          message={`If an account exists for ${sentTo}, we've sent a link to reset the password. Open it to choose a new one, then come back here and sign in.`}
        />
        <Text style={[textStyles.small, styles.note, { color: colors.muted }]}>
          The link opens the Fraim website, where you can use "Set / Change Password". Can't find
          the email? Check your spam folder.
        </Text>
        {formError ? <FormMessage variant="error" message={formError} /> : null}

        <Button
          title={cooldown.active ? `Resend link (${cooldown.remaining}s)` : 'Resend link'}
          variant="secondary"
          onPress={send}
          loading={loading}
          disabled={cooldown.active}
        />
        <Button title="Back to sign in" onPress={goToSignIn} style={styles.gap} />
      </AuthShell>
    );
  }

  // -------- The form --------
  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter your email and we'll send you a reset link."
      footer={<TextLink label="Back to sign in" onPress={goToSignIn} />}
    >
      {!isSupabaseConfigured ? (
        <FormMessage
          variant="error"
          message="The app isn't connected to its server yet. Check the .env.local settings and restart Expo."
        />
      ) : null}

      {formError ? <FormMessage variant="error" message={formError} /> : null}

      <Field
        label="EMAIL"
        value={email}
        onChangeText={(value) => {
          setEmail(value);
          if (fieldError) setFieldError(null);
        }}
        error={fieldError}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        returnKeyType="send"
        onSubmitEditing={send}
        editable={!loading}
      />

      <Button
        title="Send Reset Link"
        onPress={send}
        loading={loading}
        disabled={!isSupabaseConfigured}
        haptic="light"
      />

      <Text style={[textStyles.small, styles.note, { color: colors.muted }]}>
        This also works if you signed up with an email link and never set a password.
      </Text>
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  note: { marginTop: 12, marginBottom: 12, textAlign: 'center' },
  gap: { marginTop: 10 },
});