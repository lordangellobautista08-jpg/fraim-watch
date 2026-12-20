// src/components/ui/Field.js
// A labeled text box. The border turns accent-colored while you type in it.
// It accepts every normal TextInput prop (value, onChangeText, placeholder,
// secureTextEntry, keyboardType, autoCapitalize, ...).
//
// Example:
//   <Field label="EMAIL" value={email} onChangeText={setEmail}
//          keyboardType="email-address" autoCapitalize="none" />
//   <Field label="NOTES" multiline value={note} onChangeText={setNote} />

import { forwardRef, useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { useTheme, textStyles, fonts, radii } from '../../theme';

const Field = forwardRef(function Field(
  { label, error, multiline = false, style, inputStyle, onFocus, onBlur, ...rest },
  ref
) {
  const { colors, accent } = useTheme();
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.wrap, style]}>
      {label ? (
        <Text style={[textStyles.eyebrow, styles.label, { color: colors.muted }]}>
          {label}
        </Text>
      ) : null}

      <TextInput
        ref={ref}
        multiline={multiline}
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
          multiline && styles.multiline,
          inputStyle,
        ]}
        {...rest}
      />

      {error ? (
        <Text style={[textStyles.small, { color: accent.pale, marginTop: 4 }]}>{error}</Text>
      ) : null}
    </View>
  );
});

export default Field;

const styles = StyleSheet.create({
  wrap: { marginBottom: 12 },
  label: { marginBottom: 6, letterSpacing: 1 },
  input: {
    borderWidth: 1,
    borderRadius: radii.sm + 1,
    paddingVertical: 11,
    paddingHorizontal: 12,
    fontFamily: fonts.regular,
    fontSize: 15,
  },
  multiline: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
});