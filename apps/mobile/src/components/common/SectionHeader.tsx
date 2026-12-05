import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../theme/colors';
import { Typography } from '../../theme/typography';
import { Spacing } from '../../theme/spacing';

export interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onActionPress?: () => void;
}

/**
 * Swiss Editorial Section Header.
 * Establishes crisp typographic hierarchy with generous rhythm.
 */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  actionLabel,
  onActionPress,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.textCol}>
        {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
        <Text style={styles.title} accessibilityRole="header">
          {title}
        </Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>

      {actionLabel && onActionPress ? (
        <TouchableOpacity
          onPress={onActionPress}
          style={styles.actionBtn}
          accessibilityRole="button"
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.actionText}>{actionLabel}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm + 2,
  },
  textCol: {
    flex: 1,
    paddingRight: Spacing.sm,
  },
  eyebrow: {
    ...Typography.meta,
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    color: Colors.terracotta,
    marginBottom: 2,
  },
  title: {
    ...Typography.sectionTitle,
    fontSize: 18,
    lineHeight: 25,
    fontWeight: '700',
    color: Colors.inkNavy,
    letterSpacing: -0.2,
  },
  subtitle: {
    ...Typography.caption,
    fontSize: 12.5,
    lineHeight: 18,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  actionBtn: {
    paddingVertical: 6,
    paddingHorizontal: Spacing.xs,
    minHeight: 36,
    justifyContent: 'center',
  },
  actionText: {
    ...Typography.badgeText,
    color: Colors.textAccent,
    fontWeight: '700',
  },
});
