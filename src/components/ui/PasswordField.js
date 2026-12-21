// src/components/ui/PasswordField.js
// A password box with a show / hide (eye) button. It mirrors the look of
// Field.js: same colors, corners, label style and accent focus border.
//
//   <PasswordField label="PASSWORD" value={password} onChangeText={setPassword}
//                  autoComplete="current-password" error={error} hint="At least 6 characters." />
//
// Everything else (editable, returnKeyType, onSubmitEditing, ...) is passed
// straight to the TextInput, and the ref points at the TextInput.

import { forwardRef, useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, textStyles, fonts, radii } from '../../theme';
import PressableScale from './PressableScale';

const PasswordField = forwardRef(function PasswordField(
  { label, error, hint, style, inputStyle, onFocus, onBlur, ...rest },
  ref
) {
  const { colors, accent } = useTheme();
  const [visible, setVisible] = useState(false);
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.wrap, style]}>
      {label ? (
        <Text style={[textStyles.eyebrow, styles.label, { color: colors.muted }]}>{label}</Text>
      ) : null}

      <View>
        <TextInput
          ref={ref}
          secureTextEntry={!visible}
          autoCapitalize="none"
          autoCorrect={false}
          spellCheck={false}
          placeholderTextColor={colors.muted}
          selectionColor={accent.main}
          cursorColor={accent.main}
          onFocus={(e) => {
            setFocused(true);
            if (onFocus) onFocus(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            if (onBlur) onBlur(e);
          }}
          style={[
            styles.input,
            {
              backgroundColor: colors.surfaceField,
              borderColor: error ? accent.pale : focused ? accent.main : colors.lineField,
              color: colors.white,
            },
            inputStyle,
          ]}
          {...rest}
        />

        <PressableScale
          onPress={() => setVisible((value) => !value)}
          haptic="selection"
          scaleTo={0.9}
          accessibilityRole="button"
          accessibilityLabel={visible ? 'Hide password' : 'Show password'}
          style={styles.toggle}
        >
          <Ionicons
            name={visible ? 'eye-off-outline' : 'eye-outline'}
            size={20}
            color={colors.muted}
          />
        </PressableScale>
      </View>

      {error ? (
        <Text style={[textStyles.small, { color: accent.pale, marginTop: 4 }]}>{error}</Text>
      ) : hint ? (
        <Text style={[textStyles.small, { color: colors.muted, marginTop: 4 }]}>{hint}</Text>
      ) : null}
    </View>
  );
});

export default PasswordField;

const styles = StyleSheet.create({
  wrap: { marginBottom: 12 },
  label: { marginBottom: 6, letterSpacing: 1 },
  input: {
    borderWidth: 1,
    borderRadius: radii.sm + 1,
    paddingVertical: 11,
    paddingLeft: 12,
    paddingRight: 48, // leaves room for the eye button
    fontFamily: fonts.regular,
    fontSize: 15,
  },
  toggle: {
    position: 'absolute',
    right: 4,
    top: 0,
    bottom: 0,
    width: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.sm,
  },
});