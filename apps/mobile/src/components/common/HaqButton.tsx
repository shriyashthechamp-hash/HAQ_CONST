import React from 'react';
import { StyleProp, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../theme/colors';
import { Typography } from '../../theme/typography';
import { Radius, Spacing } from '../../theme/spacing';
import { Motion } from '../../theme/motion';
import { AnimatedPressable, HapticVariant } from '../animations/AnimatedPressable';

export type HaqButtonVariant =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'supporting'
  | 'outline'
  | 'ghost';

export type HaqButtonOutlineTone = 'jade' | 'clay' | 'brass' | 'eucalyptus';

export interface HaqButtonProps {
  label: string;
  onPress: () => void;
  variant?: HaqButtonVariant;
  outlineTone?: HaqButtonOutlineTone;
  icon?: keyof typeof Ionicons.glyphMap;
  trailingIcon?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  haptic?: HapticVariant;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  accessibilityLabel?: string;
}

/**
 * HAQ Earth & Elements Expressive Button System
 *
 * Variants:
 * - primary:    Forest Jade surface + Natural Ivory text
 * - secondary:  Burnt Clay surface + Warm Ivory text
 * - accent:     Antique Brass surface + Charcoal Moss text (WCAG AA)
 * - supporting: Eucalyptus surface + Forest Jade text (WCAG AA)
 * - outline:    Natural Ivory surface + semantic coloured border
 * - ghost:      Minimal transparent surface + semantic accent text
 */
export const HaqButton: React.FC<HaqButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  outlineTone = 'jade',
  icon,
  trailingIcon,
  disabled = false,
  haptic = 'light',
  style,
  textStyle,
  accessibilityLabel,
}) => {
  const palette = getVariantStyle(variant, outlineTone, disabled);

  return (
    <AnimatedPressable
      onPress={onPress}
      disabled={disabled}
      haptic={haptic}
      scaleTo={Motion.scale.pressButton}
      style={[
        styles.base,
        {
          backgroundColor: palette.bg,
          borderColor: palette.border,
          borderWidth: palette.borderWidth,
        },
        style,
      ]}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || label}
      accessibilityState={{ disabled }}
    >
      <View style={styles.innerRow}>
        {icon ? <Ionicons name={icon} size={17} color={palette.fg} /> : null}
        <Text style={[styles.label, { color: palette.fg }, textStyle]} numberOfLines={1}>
          {label}
        </Text>
        {trailingIcon ? <Ionicons name={trailingIcon} size={16} color={palette.fg} /> : null}
      </View>
    </AnimatedPressable>
  );
};

function getVariantStyle(
  variant: HaqButtonVariant,
  outlineTone: HaqButtonOutlineTone,
  disabled: boolean
) {
  if (disabled) {
    return {
      bg: Colors.interactiveDisabled,
      fg: Colors.secondaryText,
      border: Colors.warmLimestone,
      borderWidth: 1,
    };
  }

  switch (variant) {
    case 'secondary':
      return {
        bg: Colors.burntClay,
        fg: Colors.textOnClay,
        border: Colors.burntClayDeep,
        borderWidth: 1,
      };
    case 'accent':
      return {
        bg: Colors.antiqueBrass,
        fg: Colors.textOnBrass,
        border: Colors.antiqueBrassDark,
        borderWidth: 1,
      };
    case 'supporting':
      return {
        bg: Colors.surfaceCool,
        fg: Colors.forestJade,
        border: Colors.borderEucalyptus,
        borderWidth: 1,
      };
    case 'outline': {
      const toneColor =
        outlineTone === 'clay'
          ? Colors.burntClay
          : outlineTone === 'brass'
          ? Colors.antiqueBrassDark
          : outlineTone === 'eucalyptus'
          ? Colors.eucalyptusDeep
          : Colors.forestJade;
      return {
        bg: Colors.naturalIvory,
        fg: toneColor,
        border: toneColor,
        borderWidth: 1.25,
      };
    }
    case 'ghost':
      return {
        bg: 'transparent',
        fg: Colors.burntClay,
        border: 'transparent',
        borderWidth: 0,
      };
    case 'primary':
    default:
      return {
        bg: Colors.forestJade,
        fg: Colors.textOnJade,
        border: Colors.forestJadeDeep,
        borderWidth: 1,
      };
  }
}

const styles = StyleSheet.create({
  base: {
    minHeight: Spacing.touchTargetMin,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  label: {
    ...Typography.labelMedium,
    fontSize: 14,
    fontWeight: '700',
  },
});
