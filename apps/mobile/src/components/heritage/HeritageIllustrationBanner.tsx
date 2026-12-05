import React from 'react';
import { Image, ImageSourcePropType, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Colors } from '../../theme/colors';
import { Typography } from '../../theme/typography';
import { Radius, Spacing } from '../../theme/spacing';
import { AnimatedIllustration } from '../animations/AnimatedIllustration';

export interface HeritageIllustrationBannerProps {
  source: ImageSourcePropType;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  imageHeight?: number;
  layout?: 'horizontal' | 'stacked';
  tone?: 'ivory' | 'clay' | 'eucalyptus' | 'brass';
  motionVariant?: 'entrance' | 'idleFloat' | 'celebration';
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Reusable Framed Artwork Banner for Contemporary Maharashtrian Illustrations.
 * Integrates approved Warli/Wada/Character illustrations cleanly with
 * Earth & Elements surface tones (Ivory, Burnt Clay, Eucalyptus, Antique Brass).
 */
export const HeritageIllustrationBanner: React.FC<HeritageIllustrationBannerProps> = ({
  source,
  eyebrow,
  title,
  subtitle,
  imageHeight = 110,
  layout = 'horizontal',
  tone = 'ivory',
  motionVariant = 'entrance',
  accessibilityLabel,
  style,
}) => {
  const toneStyle =
    tone === 'clay'
      ? {
          bg: Colors.surfaceWarm,
          border: Colors.borderClay,
          eyebrowColor: Colors.burntClayDeep,
          imgBg: Colors.pureWhite,
        }
      : tone === 'eucalyptus'
      ? {
          bg: Colors.surfaceCool,
          border: Colors.borderEucalyptus,
          eyebrowColor: Colors.eucalyptusDeep,
          imgBg: Colors.pureWhite,
        }
      : tone === 'brass'
      ? {
          bg: Colors.surfaceBrass,
          border: Colors.saffronBorder,
          eyebrowColor: Colors.antiqueBrassDark,
          imgBg: Colors.pureWhite,
        }
      : {
          bg: Colors.pureWhite,
          border: Colors.warmLimestone,
          eyebrowColor: Colors.burntClay,
          imgBg: Colors.naturalIvory,
        };

  if (layout === 'stacked') {
    return (
      <View style={[styles.stackedCard, { borderColor: toneStyle.border }, style]}>
        <View style={[styles.stackedImageWrap, { height: imageHeight, backgroundColor: toneStyle.imgBg }]}>
          <AnimatedIllustration variant={motionVariant} style={styles.imageContain}>
            <Image
              source={source}
              style={styles.imageContain}
              resizeMode="contain"
              accessible={Boolean(accessibilityLabel)}
              accessibilityLabel={accessibilityLabel}
            />
          </AnimatedIllustration>
        </View>
        <View style={[styles.stackedTextWrap, { backgroundColor: toneStyle.bg, borderTopColor: toneStyle.border }]}>
          {eyebrow ? <Text style={[styles.eyebrow, { color: toneStyle.eyebrowColor }]}>{eyebrow}</Text> : null}
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.horizontalCard,
        { backgroundColor: toneStyle.bg, borderColor: toneStyle.border },
        style,
      ]}
    >
      <View style={styles.horizontalTextCol}>
        {eyebrow ? <Text style={[styles.eyebrow, { color: toneStyle.eyebrowColor }]}>{eyebrow}</Text> : null}
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      <View
        style={[
          styles.horizontalImageWrap,
          { width: imageHeight, height: imageHeight, backgroundColor: toneStyle.imgBg },
        ]}
      >
        <AnimatedIllustration variant={motionVariant} style={styles.imageContain}>
          <Image
            source={source}
            style={styles.imageContain}
            resizeMode="contain"
            accessible={Boolean(accessibilityLabel)}
            accessibilityLabel={accessibilityLabel}
          />
        </AnimatedIllustration>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  horizontalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.pureWhite,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.warmLimestone,
    padding: Spacing.md + 2,
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  horizontalTextCol: {
    flex: 1,
  },
  horizontalImageWrap: {
    borderRadius: Radius.md,
    backgroundColor: Colors.naturalIvory,
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stackedCard: {
    backgroundColor: Colors.pureWhite,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.warmLimestone,
    overflow: 'hidden',
    marginBottom: Spacing.md,
  },
  stackedImageWrap: {
    width: '100%',
    backgroundColor: Colors.pureWhite,
    paddingTop: Spacing.sm,
    paddingHorizontal: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stackedTextWrap: {
    padding: Spacing.md + 2,
    backgroundColor: Colors.naturalIvory,
    borderTopWidth: 1,
    borderTopColor: Colors.warmLimestone,
  },
  imageContain: {
    width: '100%',
    height: '100%',
  },
  eyebrow: {
    ...Typography.editorialKicker,
    fontSize: 10,
    color: Colors.burntClay,
    marginBottom: 3,
  },
  title: {
    ...Typography.cardTitle,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
    color: Colors.forestJade,
    marginBottom: 3,
  },
  subtitle: {
    ...Typography.caption,
    fontSize: 12.5,
    lineHeight: 18,
    color: Colors.secondaryText,
  },
});
