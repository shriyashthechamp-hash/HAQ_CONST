import React from 'react';
import { Image, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { HaqAssets } from '../../assets';
import { Colors } from '../../theme/colors';
import { Radius, Shadows, Spacing } from '../../theme/spacing';
import { HeritageBand } from './HeritageBand';

export interface HeritageHeroCardProps {
  children: React.ReactNode;
  showPaithaniTrim?: boolean;
  showJaaliBackdrop?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * Forest Jade Textured Heritage Container.
 * Combines subtle basalt/felt texture, optional restrained Paithani trim,
 * and low-opacity Jaali geometry without compromising WCAG AA text contrast.
 */
export const HeritageHeroCard: React.FC<HeritageHeroCardProps> = ({
  children,
  showPaithaniTrim = true,
  showJaaliBackdrop = true,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <Image
        source={HaqAssets.textures.forestJade}
        style={styles.textureOverlay}
        resizeMode="cover"
        accessible={false}
      />

      {showJaaliBackdrop && (
        <Image
          source={HaqAssets.patterns.jaaliLattice}
          style={styles.jaaliOverlay}
          resizeMode="cover"
          accessible={false}
        />
      )}

      {showPaithaniTrim && <HeritageBand variant="paithani" height={22} />}

      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.forestJade,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: 'rgba(196, 154, 90, 0.28)',
    ...Shadows.md,
  },
  textureOverlay: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
    opacity: 0.22,
  },
  jaaliOverlay: {
    position: 'absolute',
    right: -20,
    top: 20,
    width: 220,
    height: 180,
    opacity: 0.08,
  },
  content: {
    padding: Spacing.xl,
  },
});
