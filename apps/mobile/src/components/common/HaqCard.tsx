import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { Colors } from '../../theme/colors';
import { Radius, Shadows, Spacing } from '../../theme/spacing';

export type HaqCardVariant =
  | 'jade'
  | 'clay'
  | 'claySolid'
  | 'eucalyptus'
  | 'brass'
  | 'ivory'
  | 'limestone'
  | 'elevated';

export interface HaqCardProps {
  variant?: HaqCardVariant;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

/**
 * HAQ Earth & Elements Expressive Card Architecture.
 * Provides controlled, tactile surface variety across Forest Jade,
 * Burnt Clay, Eucalyptus, Antique Brass, Natural Ivory, and Warm Limestone.
 */
export const HaqCard: React.FC<HaqCardProps> = ({
  variant = 'elevated',
  style,
  children,
}) => {
  return <View style={[styles.base, variantStyles[variant], style]}>{children}</View>;
};

const styles = StyleSheet.create({
  base: {
    borderRadius: Radius.lg,
    borderWidth: 1,
    padding: Spacing.lg,
  },
});

const variantStyles: Record<HaqCardVariant, ViewStyle> = {
  jade: {
    backgroundColor: Colors.forestJade,
    borderColor: 'rgba(196, 154, 90, 0.32)',
    ...Shadows.md,
  },
  clay: {
    backgroundColor: Colors.surfaceWarm,
    borderColor: Colors.borderClay,
  },
  claySolid: {
    backgroundColor: Colors.burntClay,
    borderColor: Colors.burntClayDeep,
    ...Shadows.sm,
  },
  eucalyptus: {
    backgroundColor: Colors.surfaceCool,
    borderColor: Colors.borderEucalyptus,
  },
  brass: {
    backgroundColor: Colors.surfaceBrass,
    borderColor: Colors.saffronBorder,
  },
  ivory: {
    backgroundColor: Colors.naturalIvory,
    borderColor: Colors.warmLimestone,
  },
  limestone: {
    backgroundColor: Colors.surfaceLimestone,
    borderColor: Colors.warmBorder,
  },
  elevated: {
    backgroundColor: Colors.surfaceNeutral,
    borderColor: Colors.warmLimestone,
    ...Shadows.sm,
  },
};
