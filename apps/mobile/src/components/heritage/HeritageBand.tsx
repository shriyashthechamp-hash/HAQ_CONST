import React from 'react';
import { Image, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { HaqAssets } from '../../assets';
import { Colors } from '../../theme/colors';
import { Radius } from '../../theme/spacing';

export interface HeritageBandProps {
  variant?: 'paithani' | 'warli' | 'jaali';
  height?: number;
  rounded?: boolean;
  opacity?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Restrained Contemporary Maharashtrian Craft Band.
 * Renders Paithani woven peacock trim, Warli community frieze,
 * or Jaali star-lattice strip as an intentional architectural accent.
 */
export const HeritageBand: React.FC<HeritageBandProps> = ({
  variant = 'paithani',
  height = 24,
  rounded = false,
  opacity = 1,
  style,
}) => {
  const source =
    variant === 'paithani'
      ? HaqAssets.patterns.paithaniBorder
      : variant === 'warli'
      ? HaqAssets.patterns.warliBand
      : HaqAssets.patterns.jaaliLattice;

  return (
    <View
      style={[
        styles.container,
        { height, opacity },
        rounded && styles.rounded,
        style,
      ]}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    >
      <Image source={source} style={styles.image} resizeMode="cover" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    overflow: 'hidden',
    backgroundColor: Colors.forestJade,
  },
  rounded: {
    borderRadius: Radius.sm,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
