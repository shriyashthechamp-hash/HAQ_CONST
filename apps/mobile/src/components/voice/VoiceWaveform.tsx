import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { Colors } from '../../theme/colors';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface VoiceWaveformProps {
  /** Active only when actually recording or playing audio */
  active: boolean;
  /**
   * Normalized audio energy level (0.0 to 1.0) derived from real
   * expo-av recording metering (dBFS) or real playback progress.
   */
  level?: number;
  barCount?: number;
  color?: string;
  maxHeight?: number;
}

/**
 * Real-Data-Driven Voice Waveform.
 * Driven by actual microphone metering (dBFS normalized 0..1) during recording,
 * or real playback progress ratio during TTS playback.
 * Never animates fake motion when inactive or when Reduced Motion is enabled.
 */
export const VoiceWaveform: React.FC<VoiceWaveformProps> = ({
  active,
  level = 0,
  barCount = 9,
  color = Colors.harvestSaffron,
  maxHeight = 28,
}) => {
  const reducedMotion = useReducedMotion();
  const clampedLevel = Math.max(0.08, Math.min(1, Number.isFinite(level) ? level : 0.12));

  // Pre-allocated animated values for bars
  const barsRef = useRef<Animated.Value[]>(
    Array.from({ length: barCount }, () => new Animated.Value(0.2))
  );

  useEffect(() => {
    const bars = barsRef.current;
    if (!active) {
      bars.forEach((b) => b.setValue(0.18));
      return;
    }

    // Center-weighted symmetric envelope modulated by real audio level
    const mid = (barCount - 1) / 2;
    const animations = bars.map((bar, idx) => {
      const distFromMid = Math.abs(idx - mid) / Math.max(1, mid);
      const envelope = 1 - distFromMid * 0.55;
      const targetScale = Math.max(0.18, Math.min(1, clampedLevel * envelope));

      if (reducedMotion) {
        bar.setValue(targetScale);
        return null;
      }

      return Animated.spring(bar, {
        toValue: targetScale,
        damping: 18,
        stiffness: 260,
        mass: 0.7,
        useNativeDriver: true,
      });
    });

    const validAnims = animations.filter(Boolean) as Animated.CompositeAnimation[];
    if (validAnims.length > 0) {
      Animated.parallel(validAnims).start();
    }
  }, [active, barCount, clampedLevel, reducedMotion]);

  if (!active) return null;

  return (
    <View
      style={[styles.container, { height: maxHeight }]}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    >
      {barsRef.current.map((bar, idx) => (
        <Animated.View
          key={idx}
          style={[
            styles.bar,
            {
              height: maxHeight,
              backgroundColor: color,
              transform: [{ scaleY: bar }],
            },
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  bar: {
    width: 3.5,
    borderRadius: 99,
  },
});
