import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { Typography } from '../theme/typography';
import { Spacing, Radius } from '../theme/spacing';
import { AnimatedPressable } from './animations/AnimatedPressable';

export interface SchemeCardProps {
  id: string;
  title: string;
  description: string;
  categoryTag?: string;
  benefitAmount?: string;
  eligibilityStatus?: 'ELIGIBLE' | 'POTENTIALLY_ELIGIBLE' | 'NEEDS_VERIFICATION' | 'INELIGIBLE';
  sourceId?: string;
  tone?: 'elevated' | 'clay' | 'eucalyptus' | 'brass';
  onPress?: () => void;
  language?: string;
}

/**
 * Earth & Elements Scheme Dossier Card.
 * Differentiates welfare categories using deliberate Eucalyptus, Burnt Clay,
 * and Antique Brass material washes instead of uniform white boxes.
 */
export const SchemeCard: React.FC<SchemeCardProps> = ({
  title,
  description,
  categoryTag,
  benefitAmount,
  eligibilityStatus,
  sourceId,
  tone,
  onPress,
  language = 'mr',
}) => {
  const resolvedTone =
    tone ||
    (categoryTag === 'HOUSING'
      ? 'clay'
      : categoryTag === 'EDUCATION'
      ? 'brass'
      : categoryTag === 'REGISTRATION'
      ? 'eucalyptus'
      : 'elevated');

  const toneTheme =
    resolvedTone === 'clay'
      ? {
          cardBg: Colors.surfaceWarm,
          cardBorder: Colors.borderClay,
          accentRule: Colors.burntClay,
          stripBg: Colors.pureWhite,
          kickerColor: Colors.burntClayDeep,
          ctaColor: Colors.burntClayDeep,
        }
      : resolvedTone === 'brass'
      ? {
          cardBg: Colors.surfaceBrass,
          cardBorder: Colors.saffronBorder,
          accentRule: Colors.antiqueBrass,
          stripBg: Colors.pureWhite,
          kickerColor: Colors.antiqueBrassDark,
          ctaColor: Colors.forestJade,
        }
      : resolvedTone === 'eucalyptus'
      ? {
          cardBg: Colors.surfaceCool,
          cardBorder: Colors.borderEucalyptus,
          accentRule: Colors.eucalyptus,
          stripBg: Colors.pureWhite,
          kickerColor: Colors.eucalyptusDeep,
          ctaColor: Colors.forestJade,
        }
      : {
          cardBg: Colors.pureWhite,
          cardBorder: Colors.warmLimestone,
          accentRule: Colors.forestJade,
          stripBg: Colors.naturalIvory,
          kickerColor: Colors.burntClay,
          ctaColor: Colors.forestJade,
        };
  const getStatusBadge = () => {
    switch (eligibilityStatus) {
      case 'ELIGIBLE':
        return {
          label: language === 'mr' ? 'प्राथमिक निकष पूर्ण' : language === 'hi' ? 'प्राथमिक पात्र' : 'Preliminary Fit',
          bg: Colors.sageSurface,
          border: Colors.sageBorder,
          text: Colors.success,
        };
      case 'POTENTIALLY_ELIGIBLE':
        return {
          label: language === 'mr' ? 'संभाव्य पात्र' : language === 'hi' ? 'संभावित पात्र' : 'Potentially Eligible',
          bg: Colors.saffronSurface,
          border: Colors.saffronBorder,
          text: Colors.textAccent,
        };
      case 'INELIGIBLE':
        return {
          label: language === 'mr' ? 'अपात्र' : language === 'hi' ? 'अपात्र' : 'Not Eligible',
          bg: Colors.terracottaSurface,
          border: Colors.terracottaBorder,
          text: Colors.error,
        };
      default:
        return null;
    }
  };

  const badge = getStatusBadge();

  return (
    <AnimatedPressable
      style={[
        styles.card,
        {
          backgroundColor: toneTheme.cardBg,
          borderColor: toneTheme.cardBorder,
          borderLeftWidth: 4,
          borderLeftColor: toneTheme.accentRule,
        },
      ]}
      onPress={onPress}
      haptic={onPress ? 'light' : 'none'}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={`${title}. ${benefitAmount || ''}`}
    >
      <View style={styles.topRow}>
        {categoryTag ? (
          <Text style={[styles.categoryKicker, { color: toneTheme.kickerColor }]}>{categoryTag}</Text>
        ) : (
          <View />
        )}
        {badge ? (
          <View style={[styles.statusBadge, { backgroundColor: badge.bg, borderColor: badge.border }]}>
            <Text style={[styles.statusText, { color: badge.text }]}>{badge.label}</Text>
          </View>
        ) : null}
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description} numberOfLines={3}>
        {description}
      </Text>

      {benefitAmount ? (
        <View style={[styles.benefitStrip, { backgroundColor: toneTheme.stripBg }]}>
          <Text style={styles.benefitLabel}>
            {language === 'mr' ? 'अनुदान / लाभ' : language === 'hi' ? 'लाभ राशि' : 'STATUTORY BENEFIT'}
          </Text>
          <Text style={styles.benefitValue}>{benefitAmount}</Text>
        </View>
      ) : null}

      <View style={styles.metaRow}>
        {sourceId ? (
          <View style={styles.sourceTag}>
            <Ionicons name="shield-checkmark" size={11} color={Colors.eucalyptusDeep} />
            <Text style={styles.sourceText}>{sourceId}</Text>
          </View>
        ) : (
          <View />
        )}
        {onPress ? (
          <View style={styles.moreLink}>
            <Text style={[styles.moreLinkText, { color: toneTheme.ctaColor }]}>
              {language === 'mr' ? 'तपशील' : language === 'hi' ? 'विवरण' : 'Details'}
            </Text>
            <Ionicons name="arrow-forward" size={12} color={toneTheme.ctaColor} />
          </View>
        ) : null}
      </View>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.pureWhite,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.stone,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  categoryKicker: {
    ...Typography.editorialKicker,
    fontSize: 10,
    color: Colors.terracotta,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.xs,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 10.5,
    fontWeight: '700',
  },
  title: {
    ...Typography.cardTitle,
    fontSize: 16.5,
    lineHeight: 23,
    fontWeight: '700',
    color: Colors.inkNavy,
    marginBottom: 4,
  },
  description: {
    ...Typography.bodySecondary,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.secondaryText,
    marginBottom: Spacing.md,
  },
  benefitStrip: {
    backgroundColor: Colors.warmPaper,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.stone,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    marginBottom: Spacing.md,
  },
  benefitLabel: {
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 0.9,
    textTransform: 'uppercase',
    color: Colors.mutedText,
    marginBottom: 3,
  },
  benefitValue: {
    ...Typography.labelMedium,
    fontSize: 13.5,
    lineHeight: 20,
    fontWeight: '700',
    color: Colors.inkNavy,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sourceTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sourceText: {
    ...Typography.meta,
    fontSize: 10.5,
    fontWeight: '600',
    color: Colors.mutedText,
  },
  moreLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  moreLinkText: {
    ...Typography.badgeText,
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.inkNavy,
  },
});
