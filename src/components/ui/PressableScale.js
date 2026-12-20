// src/components/ui/PressableScale.js
// THE reusable "tappable thing" of the app. Anything that can be pressed
// (buttons now; posters, tabs, chips and so on in later phases) is built on this.
//
// What it gives you:
//   1. Press feedback: shrinks very slightly while pressed, then eases back.
//      With "reduce motion" on, it dims briefly instead (no movement).
//   2. Optional haptic tick when pressed.
//   3. Focus ring: a visible outline and slight grow when focused with a
//      keyboard, D-pad or (later) TV remote. Touch users never see it.
//   4. Accessibility: role, label and disabled state.
//
// Example:
//   <PressableScale onPress={open} haptic="light" style={styles.card}>
//     <Text>Tap me</Text>
//   </PressableScale>
//
// Props (all optional except children):
//   onPress, onLongPress, onPressIn, onPressOut, onFocus, onBlur
//   disabled        true = not tappable and dimmed
//   haptic          false (default) | 'light' | 'medium' | 'selection' | 'success' | 'warning' | 'error'
//   scaleTo         how small it gets while pressed (default 0.97)
//   focusable       can it receive keyboard / remote focus? (default true)
//   focusRing       draw the focus outline? (default true)
//   focusScale      how much it grows when focused (default 1.05)
//   focusColor      outline color (default: the theme's text color, which stands
//                   out on both dark and accent backgrounds)
//   style           normal style object/array (should include borderRadius if
//                   the element is rounded, so the focus ring matches the shape)
//   accessibilityRole (default 'button'), accessibilityLabel, accessibilityState
// Any other Pressable props (hitSlop, testID, hasTVPreferredFocus, nextFocusUp,
// and so on) are passed straight through. That is how TV focus options will be
// added later without rewriting components.

import { forwardRef, useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { useTheme, motion, radii } from '../../theme';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { triggerHaptic } from '../../lib/haptics';

// Lets us animate the Pressable's style directly.
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const PressableScale = forwardRef(function PressableScale(
  {
    children,
    onPress,
    onLongPress,
    onPressIn,
    onPressOut,
    onFocus,
    onBlur,
    disabled = false,
    haptic = false,
    scaleTo = motion.scale.press,
    focusable = true,
    focusRing = true,
    focusScale = motion.scale.focus,
    focusColor,
    style,
    accessibilityRole = 'button',
    accessibilityState,
    ...rest
  },
  ref
) {
  const { colors } = useTheme();
  const reduced = useReducedMotion();

  // Two animated numbers: how pressed it is, and how focused it is.
  // They are multiplied into one scale. Both run on the native side.
  const pressScale = useRef(new Animated.Value(1)).current;
  const focusAnim = useRef(new Animated.Value(1)).current;
  const scale = useRef(Animated.multiply(pressScale, focusAnim)).current;

  // Used instead of scaling when reduced motion is on.
  const dim = useRef(new Animated.Value(1)).current;

  const [focused, setFocused] = useState(false);

  // If reduced motion is switched on, settle everything back to normal size.
  useEffect(() => {
  pressScale.setValue(1);
  focusAnim.setValue(1);
  dim.setValue(1);
}, [reduced, pressScale, focusAnim, dim]);

  // Stop any running animation if the component disappears.
  useEffect(() => {
    return () => {
      pressScale.stopAnimation();
      focusAnim.stopAnimation();
    };
  }, [pressScale, focusAnim]);

  const animatePress = (down) => {
    if (reduced) {
      dim.setValue(down ? motion.opacity.pressed : 1);
      return;
    }
    Animated.timing(pressScale, {
      toValue: down ? scaleTo : 1,
      duration: down ? motion.duration.instant : motion.duration.fast,
      easing: down ? motion.easing.standard : motion.easing.decelerate,
      useNativeDriver: true,
    }).start();
  };

  const animateFocus = (on) => {
    if (reduced || !focusRing) return;
    Animated.timing(focusAnim, {
      toValue: on ? focusScale : 1,
      duration: motion.duration.fast,
      easing: motion.easing.standard,
      useNativeDriver: true,
    }).start();
  };

  const handlePressIn = (event) => {
    animatePress(true);
    if (onPressIn) onPressIn(event);
  };

  const handlePressOut = (event) => {
    animatePress(false);
    if (onPressOut) onPressOut(event);
  };

  const handlePress = (event) => {
    triggerHaptic(haptic);
    if (onPress) onPress(event);
  };

  const handleFocus = (event) => {
    setFocused(true);
    animateFocus(true);
    if (onFocus) onFocus(event);
  };

  const handleBlur = (event) => {
    setFocused(false);
    animateFocus(false);
    if (onBlur) onBlur(event);
  };

  // Match the focus outline to the element's own rounded corners.
  const flat = StyleSheet.flatten(style) || {};
  const radius = flat.borderRadius ?? radii.sm + 1;
  const ringColor = focusColor || colors.text;

  return (
    <AnimatedPressable
      ref={ref}
      {...rest}
      onPress={handlePress}
      onLongPress={onLongPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onFocus={handleFocus}
      onBlur={handleBlur}
      disabled={disabled}
      focusable={focusable && !disabled}
      accessibilityRole={accessibilityRole}
      accessibilityState={{ disabled, ...(accessibilityState || {}) }}
      style={[
        style,
        { transform: [{ scale }], opacity: dim },
        disabled && styles.disabled,
      ]}
    >
      {children}

      {focused && focusRing ? (
        <View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            { borderRadius: radius, borderWidth: 2, borderColor: ringColor },
          ]}
        />
      ) : null}
    </AnimatedPressable>
  );
});

export default PressableScale;

const styles = StyleSheet.create({
  disabled: { opacity: motion.opacity.disabled },
});