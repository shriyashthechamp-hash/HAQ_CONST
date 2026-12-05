import React, { useRef } from 'react';
import {
  Animated,
  Pressable,
  PressableProps,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { Motion } from '../../theme/motion';
import { HapticFeedback } from '../../services/haptics';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export type HapticVariant = 'none' | 'selection' | 'light' | 'medium';

export interface AnimatedPressableProps extends Omit<PressableProps, 'style'> {
  style?: StyleProp<ViewStyle>;
  scaleTo?: number;
  haptic?: HapticVariant;
  children: React.ReactNode;
}

/**
 * Tactile Spring Pressable — Swiss Editorial × Warm Humanism
 * Compresses gently on press with native-driven spring physics and optional haptic.
 */
export const AnimatedPressable: React.FC<AnimatedPressableProps> = ({
  style,
  scaleTo = Motion.scale.pressCard,
  haptic = 'none',
  onPressIn,
  onPressOut,
  onPress,
  disabled,
  children,
  ...rest
}) => {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;
  const reducedMotion = useReducedMotion();

  const handlePressIn: PressableProps['onPressIn'] = (e) => {
    if (!disabled) {
      if (reducedMotion) {
        opacity.setValue(Motion.opacity.pressActive);
      } else {
        Animated.parallel([
          Animated.spring(scale, {
            toValue: scaleTo,
            damping: Motion.spring.press.damping,
            stiffness: Motion.spring.press.stiffness,
            mass: Motion.spring.press.mass,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: Motion.opacity.pressActive,
            duration: Motion.duration.instant,
            useNativeDriver: true,
          }),
        ]).start();
      }
    }
    onPressIn?.(e);
  };

  const handlePressOut: PressableProps['onPressOut'] = (e) => {
    if (reducedMotion) {
      opacity.setValue(1);
    } else {
      Animated.parallel([
        Animated.spring(scale, {
          toValue: 1,
          damping: Motion.spring.press.damping,
          stiffness: Motion.spring.press.stiffness,
          mass: Motion.spring.press.mass,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: Motion.duration.fast,
          useNativeDriver: true,
        }),
      ]).start();
    }
    onPressOut?.(e);
  };

  const handlePress: PressableProps['onPress'] = (e) => {
    if (!disabled) {
      if (haptic === 'selection') HapticFeedback.selection();
      else if (haptic === 'light') HapticFeedback.lightTap();
      else if (haptic === 'medium') HapticFeedback.mediumTap();
    }
    onPress?.(e);
  };

  return (
    <Animated.View style={{ opacity, transform: [{ scale }] }}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
        disabled={disabled}
        style={style}
        {...rest}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
};
