import React, { useEffect, useRef } from 'react';
import { Animated, StyleProp, ViewStyle } from 'react-native';
import { Motion } from '../../theme/motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const playedKeys = new Set<string>();

export interface FadeInViewProps {
  delay?: number;
  duration?: number;
  translateY?: number;
  /** Optional key so initial entrance choreography plays once per session instead of replaying on tab switches */
  playOnceKey?: string;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

/**
 * Editorial Staggered Entrance Wrapper.
 * Smooth fade + subtle upward glide using native GPU driver.
 * Immediately settles when system Reduced Motion is enabled or when already played.
 */
export const FadeInView: React.FC<FadeInViewProps> = ({
  delay = 0,
  duration = Motion.duration.normal,
  translateY = Motion.translate.entranceY,
  playOnceKey,
  style,
  children,
}) => {
  const reducedMotion = useReducedMotion();
  const alreadyPlayed = Boolean(playOnceKey && playedKeys.has(playOnceKey));
  const skipAnimation = reducedMotion || alreadyPlayed;

  const opacity = useRef(new Animated.Value(skipAnimation ? 1 : 0)).current;
  const shiftY = useRef(new Animated.Value(skipAnimation ? 0 : translateY)).current;

  useEffect(() => {
    if (skipAnimation) {
      opacity.setValue(1);
      shiftY.setValue(0);
      return;
    }

    if (playOnceKey) {
      playedKeys.add(playOnceKey);
    }

    const anim = Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration,
        delay,
        useNativeDriver: true,
      }),
      Animated.spring(shiftY, {
        toValue: 0,
        delay,
        damping: Motion.spring.gentle.damping,
        stiffness: Motion.spring.gentle.stiffness,
        mass: Motion.spring.gentle.mass,
        useNativeDriver: true,
      }),
    ]);

    anim.start();
    return () => anim.stop();
  }, [delay, duration, opacity, playOnceKey, shiftY, skipAnimation]);

  return (
    <Animated.View
      style={[
        style,
        {
          opacity,
          transform: [{ translateY: shiftY }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
};
