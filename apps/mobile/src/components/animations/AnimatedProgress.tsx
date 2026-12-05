import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { Colors } from '../../theme/colors';
import { Radius } from '../../theme/spacing';
import { Motion } from '../../theme/motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface AnimatedProgressProps {
  progress: number; // 0 to 100
  height?: number;
  fillColor?: string;
  trackColor?: string;
  accessibilityLabel?: string;
}

/**
 * Smooth Animated Progress Indicator.
 * Animates width transitions cleanly without faking progress.
 */
export const AnimatedProgress: React.FC<AnimatedProgressProps> = ({
  progress,
  height = 8,
  fillColor = Colors.harvestSaffron,
  trackColor = Colors.stone,
  accessibilityLabel,
}) => {
  const clamped = Math.max(0, Math.min(100, Number.isFinite(progress) ? progress : 0));
  const reducedMotion = useReducedMotion();
  const animVal = useRef(new Animated.Value(clamped)).current;

  useEffect(() => {
    if (reducedMotion) {
      animVal.setValue(clamped);
      return;
    }
    Animated.timing(animVal, {
      toValue: clamped,
      duration: Motion.duration.moderate,
      useNativeDriver: false,
    }).start();
  }, [animVal, clamped, reducedMotion]);

  const widthInterpolated = animVal.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View
      style={[styles.track, { height, backgroundColor: trackColor }]}
      accessible={true}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped) }}
      accessibilityLabel={accessibilityLabel}
    >
      <Animated.View
        style={[
          styles.fill,
          {
            height,
            backgroundColor: fillColor,
            width: widthInterpolated,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    width: '100%',
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: Radius.full,
  },
});
