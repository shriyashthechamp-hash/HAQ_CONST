import React, { useEffect, useRef } from 'react';
import { Animated, StyleProp, ViewStyle } from 'react-native';
import { Motion } from '../../theme/motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface AnimatedIllustrationProps {
  children: React.ReactNode;
  variant?: 'entrance' | 'idleFloat' | 'celebration';
  delay?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Tasteful Motion Container for Approved Maharashtrian Artwork.
 * Animates the artwork's container using GPU-accelerated opacity, scale, and translateY.
 * Never distorts faces or crops illustrations, and immediately settles when Reduced Motion is active.
 */
export const AnimatedIllustration: React.FC<AnimatedIllustrationProps> = ({
  children,
  variant = 'entrance',
  delay = 0,
  style,
}) => {
  const reducedMotion = useReducedMotion();
  const opacity = useRef(new Animated.Value(reducedMotion ? 1 : 0)).current;
  const scale = useRef(
    new Animated.Value(
      reducedMotion ? 1 : variant === 'celebration' ? 0.92 : Motion.scale.artworkReveal
    )
  ).current;
  const translateY = useRef(new Animated.Value(reducedMotion ? 0 : 8)).current;

  useEffect(() => {
    if (reducedMotion) {
      opacity.setValue(1);
      scale.setValue(1);
      translateY.setValue(0);
      return;
    }

    const springConfig =
      variant === 'celebration' ? Motion.spring.celebration : Motion.spring.gentle;

    const entrance = Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: Motion.duration.moderate,
        delay,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        delay,
        damping: springConfig.damping,
        stiffness: springConfig.stiffness,
        mass: springConfig.mass,
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        delay,
        damping: springConfig.damping,
        stiffness: springConfig.stiffness,
        mass: springConfig.mass,
        useNativeDriver: true,
      }),
    ]);

    let floatLoop: Animated.CompositeAnimation | null = null;

    entrance.start(({ finished }) => {
      if (finished && variant === 'idleFloat' && !reducedMotion) {
        floatLoop = Animated.loop(
          Animated.sequence([
            Animated.timing(translateY, {
              toValue: -Motion.translate.idleFloatY,
              duration: 1800,
              useNativeDriver: true,
            }),
            Animated.timing(translateY, {
              toValue: 0,
              duration: 1800,
              useNativeDriver: true,
            }),
          ])
        );
        floatLoop.start();
      }
    });

    return () => {
      entrance.stop();
      floatLoop?.stop();
    };
  }, [delay, opacity, reducedMotion, scale, translateY, variant]);

  return (
    <Animated.View
      style={[
        style,
        {
          opacity,
          transform: [{ translateY }, { scale }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
};
