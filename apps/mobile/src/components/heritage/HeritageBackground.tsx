import React from 'react';
import { Image, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { HaqAssets } from '../../assets';
import { Colors } from '../../theme/colors';
import { Motion } from '../../theme/motion';

export type HeritageBackgroundVariant =
  | 'heritage'
  | 'architectural'
  | 'storytelling'
  | 'dark'
  | 'celebration';

export interface HeritageBackgroundProps {
  variant?: HeritageBackgroundVariant;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

/**
 * HAQ Layered Heritage Background System
 * Organic Modernism × Contemporary Maharashtrian Craft
 *
 * Composes 5 lightweight visual layers:
 * 1. Earth & Elements base colour (Natural Ivory or Forest Jade)
 * 2. Tactile Khadi handmade-paper or Deccan basalt texture
 * 3. Low-opacity Jaali / Warli / Wada decorative framing anchored to edges
 * 4. Soft ambient tonal framing
 * 5. Foreground screen content (100% unobstructed, WCAG AA legibility)
 *
 * All decorative layers use pointerEvents="none" and accessible={false}
 * so they never intercept touches or clutter screen readers.
 */
export const HeritageBackground: React.FC<HeritageBackgroundProps> = ({
  variant = 'heritage',
  style,
  children,
}) => {
  const isDark = variant === 'dark';

  return (
    <View style={[styles.root, isDark ? styles.darkBase : styles.ivoryBase, style]}>
      {/* Decorative Non-Interactive Backdrop Layer */}
      <View
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
        accessible={false}
        importantForAccessibility="no-hide-descendants"
      >
        {/* Layer 2: Tactile Material Texture */}
        <Image
          source={isDark ? HaqAssets.textures.forestJade : HaqAssets.textures.khadiIvory}
          style={[
            styles.textureLayer,
            {
              opacity: isDark
                ? Motion.backgroundOpacity.darkBasalt
                : Motion.backgroundOpacity.khadiTexture,
            },
          ]}
          resizeMode="cover"
        />

        {/* Layer 3 & 4: Variant-Specific Maharashtrian Craft Framing */}
        {variant === 'heritage' && (
          <>
            <Image
              source={HaqAssets.patterns.jaaliLattice}
              style={styles.topRightJaali}
              resizeMode="cover"
            />
            <Image
              source={HaqAssets.textures.burntClay}
              style={styles.warmTerracottaUndertone}
              resizeMode="cover"
            />
            <Image
              source={HaqAssets.architecture.wadaArch}
              style={styles.bottomLeftWada}
              resizeMode="contain"
            />
            <View style={styles.warmIvoryGlow} />
            <View style={styles.eucalyptusAmbientGlow} />
          </>
        )}

        {variant === 'architectural' && (
          <>
            <Image
              source={HaqAssets.architecture.wadaArch}
              style={styles.topRightWada}
              resizeMode="contain"
            />
            <Image
              source={HaqAssets.patterns.jaaliLattice}
              style={styles.bottomLeftJaali}
              resizeMode="cover"
            />
          </>
        )}

        {variant === 'storytelling' && (
          <>
            <Image
              source={HaqAssets.patterns.warliBand}
              style={styles.topWarliRibbon}
              resizeMode="cover"
            />
            <Image
              source={HaqAssets.patterns.jaaliLattice}
              style={styles.topRightJaaliSoft}
              resizeMode="cover"
            />
            <Image
              source={HaqAssets.patterns.warliBand}
              style={styles.bottomWarliRibbon}
              resizeMode="cover"
            />
          </>
        )}

        {variant === 'dark' && (
          <>
            <Image
              source={HaqAssets.patterns.jaaliLattice}
              style={styles.darkJaaliOverlay}
              resizeMode="cover"
            />
            <View style={styles.darkBrassAccentLine} />
          </>
        )}

        {variant === 'celebration' && (
          <>
            <Image
              source={HaqAssets.patterns.paithaniBorder}
              style={styles.celebrationPaithaniTop}
              resizeMode="cover"
            />
            <View style={styles.celebrationBrassGlow} />
            <Image
              source={HaqAssets.patterns.jaaliLattice}
              style={styles.topRightJaali}
              resizeMode="cover"
            />
          </>
        )}
      </View>

      {/* Layer 5: Foreground Interactive Content */}
      <View style={styles.contentLayer}>{children}</View>
    </View>
  );
};

export const ArchitecturalBackground: React.FC<Omit<HeritageBackgroundProps, 'variant'>> = (props) => (
  <HeritageBackground variant="architectural" {...props} />
);

export const StorytellingBackground: React.FC<Omit<HeritageBackgroundProps, 'variant'>> = (props) => (
  <HeritageBackground variant="storytelling" {...props} />
);

export const DarkHeritageBackground: React.FC<Omit<HeritageBackgroundProps, 'variant'>> = (props) => (
  <HeritageBackground variant="dark" {...props} />
);

export const SuccessBackground: React.FC<Omit<HeritageBackgroundProps, 'variant'>> = (props) => (
  <HeritageBackground variant="celebration" {...props} />
);

const styles = StyleSheet.create({
  root: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  ivoryBase: {
    backgroundColor: Colors.naturalIvory,
  },
  darkBase: {
    backgroundColor: Colors.forestJade,
  },
  contentLayer: {
    flex: 1,
  },
  textureLayer: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  topRightJaali: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 210,
    opacity: 0.045,
  },
  topRightJaaliSoft: {
    position: 'absolute',
    top: 36,
    left: 0,
    right: 0,
    height: 180,
    opacity: 0.04,
  },
  bottomLeftJaali: {
    position: 'absolute',
    bottom: 64,
    left: -48,
    width: 220,
    height: 200,
    opacity: Motion.backgroundOpacity.jaaliPattern * 0.8,
  },
  bottomLeftWada: {
    position: 'absolute',
    bottom: 56,
    left: -36,
    width: 220,
    height: 240,
    opacity: Motion.backgroundOpacity.wadaSilhouette,
  },
  topRightWada: {
    position: 'absolute',
    top: 52,
    right: -44,
    width: 210,
    height: 230,
    opacity: Motion.backgroundOpacity.wadaSilhouette,
  },
  warmTerracottaUndertone: {
    position: 'absolute',
    bottom: 64,
    right: -40,
    width: 240,
    height: 240,
    borderRadius: 120,
    opacity: 0.065,
  },
  warmIvoryGlow: {
    position: 'absolute',
    top: 120,
    left: -60,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: Colors.antiqueBrass,
    opacity: 0.06,
  },
  eucalyptusAmbientGlow: {
    position: 'absolute',
    top: 340,
    right: -70,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: Colors.eucalyptus,
    opacity: 0.08,
  },
  topWarliRibbon: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 36,
    opacity: Motion.backgroundOpacity.warliFrieze,
  },
  bottomWarliRibbon: {
    position: 'absolute',
    bottom: 64,
    left: 0,
    right: 0,
    height: 32,
    opacity: Motion.backgroundOpacity.warliFrieze * 0.9,
  },
  darkJaaliOverlay: {
    position: 'absolute',
    top: 24,
    right: -28,
    width: 260,
    height: 240,
    opacity: Motion.backgroundOpacity.darkJaali,
  },
  darkBrassAccentLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: Colors.antiqueBrass,
    opacity: 0.45,
  },
  celebrationPaithaniTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 20,
    opacity: 0.35,
  },
  celebrationBrassGlow: {
    position: 'absolute',
    top: 40,
    alignSelf: 'center',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: Colors.antiqueBrass,
    opacity: Motion.backgroundOpacity.celebrationGlow,
  },
});
