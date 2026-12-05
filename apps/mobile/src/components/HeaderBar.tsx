import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Colors } from '../theme/colors';
import { Typography } from '../theme/typography';
import { Spacing, Radius } from '../theme/spacing';
import { useApp } from '../context/AppContext';
import { Language } from '@haq/shared';
import { BrandLogo } from './BrandLogo';
import { HapticFeedback } from '../services/haptics';

interface HeaderBarProps {
  title?: string;
  showLanguageToggle?: boolean;
}

/**
 * Swiss Editorial Integrated Header Bar.
 * Sits seamlessly on the Warm Paper (#F7F4EC) canvas with restrained
 * Ink Navy language controls and crisp horizontal alignment.
 */
export const HeaderBar: React.FC<HeaderBarProps> = ({ title, showLanguageToggle = true }) => {
  const { language, setLanguage } = useApp();

  const languages: { code: Language; label: string }[] = [
    { code: 'mr', label: 'मराठी' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'en', label: 'EN' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.brandRow}>
        <BrandLogo size="compact" containerBackground="card" />
        {title ? <Text style={styles.titleText}>{title}</Text> : null}
      </View>

      {showLanguageToggle && (
        <View style={styles.langSelector} accessibilityRole="radiogroup">
          {languages.map((l) => {
            const isActive = language === l.code;
            return (
              <TouchableOpacity
                key={l.code}
                onPress={() => {
                  HapticFeedback.selection();
                  setLanguage(l.code);
                }}
                style={[styles.langChip, isActive && styles.langChipActive]}
                accessibilityRole="button"
                accessibilityState={{ selected: isActive }}
                accessibilityLabel={`Switch language to ${l.label}`}
                hitSlop={{ top: 6, bottom: 6, left: 4, right: 4 }}
                activeOpacity={0.8}
              >
                <Text style={[styles.langText, isActive && styles.langTextActive]}>
                  {l.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'transparent',
    paddingHorizontal: Spacing.screenPadding,
    paddingTop: Platform.OS === 'android' ? 38 : 8,
    paddingBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  titleText: {
    ...Typography.sectionTitle,
    color: Colors.inkNavy,
    marginLeft: Spacing.xs,
  },
  langSelector: {
    flexDirection: 'row',
    backgroundColor: Colors.subtleSurface,
    borderRadius: Radius.full,
    padding: 3,
    borderWidth: 1,
    borderColor: Colors.warmBorder,
  },
  langChip: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: Radius.full,
  },
  langChipActive: {
    backgroundColor: Colors.inkNavy,
  },
  langText: {
    ...Typography.badgeText,
    fontSize: 11,
    color: Colors.secondaryText,
  },
  langTextActive: {
    color: Colors.pureWhite,
    fontWeight: '700',
  },
});
