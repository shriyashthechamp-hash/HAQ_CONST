import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { Typography } from '../theme/typography';
import { Spacing, Radius } from '../theme/spacing';
import { VoicePlaybackService } from '../services/voicePlaybackService';
import { Language } from '@haq/shared';
import { VoiceWaveform } from './voice/VoiceWaveform';
import { AnimatedProgress } from './animations/AnimatedProgress';
import { HapticFeedback } from '../services/haptics';

interface AudioPlayerBarProps {
  messageId: string;
  audioBase64?: string;
  textFallback: string;
  language?: Language;
}

/**
 * Audio Player Bar for Assistant Messages — Swiss Editorial × Warm Humanism.
 * Plays Sarvam bulbul:v3 synthesized speech or fallback OS TTS.
 * Reflects real playback progress via AnimatedProgress and VoiceWaveform.
 */
export const AudioPlayerBar: React.FC<AudioPlayerBarProps> = ({
  messageId,
  audioBase64,
  textFallback,
  language = 'mr',
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [playbackSource, setPlaybackSource] = useState<'SARVAM' | 'OS' | null>(null);
  const [progressPercent, setProgressPercent] = useState<number>(0);

  useEffect(() => {
    const currentId = VoicePlaybackService.getCurrentPlayingId();
    if (currentId !== messageId && isPlaying) {
      setIsPlaying(false);
      setProgressPercent(0);
    }
  }, [messageId, isPlaying]);

  const handleTogglePlay = async () => {
    HapticFeedback.lightTap();

    if (isPlaying) {
      await VoicePlaybackService.stop();
      setIsPlaying(false);
      setProgressPercent(0);
      return;
    }

    setIsLoading(true);
    setProgressPercent(0);
    try {
      const res = await VoicePlaybackService.playAudio({
        id: messageId,
        audioBase64,
        textFallback,
        language,
        callbacks: {
          onStart: () => {
            setIsLoading(false);
            setIsPlaying(true);
          },
          onProgress: (posMs, durMs) => {
            if (durMs > 0) {
              setProgressPercent(Math.min(100, (posMs / durMs) * 100));
            }
          },
          onFinish: () => {
            setIsPlaying(false);
            setProgressPercent(100);
          },
          onError: () => {
            setIsLoading(false);
            setIsPlaying(false);
            setProgressPercent(0);
          },
        },
      });

      setPlaybackSource(res.source === 'SARVAM_NATIVE' ? 'SARVAM' : 'OS');
    } catch (err) {
      console.warn('[AudioPlayerBar] Playback error:', err);
      setIsLoading(false);
      setIsPlaying(false);
      setProgressPercent(0);
    }
  };

  const label = isPlaying
    ? language === 'mr'
      ? 'आवाज सुरू आहे (थांबवा)'
      : language === 'hi'
      ? 'आवाज चल रहा है (रोकें)'
      : 'Playing voice (Tap to stop)'
    : language === 'mr'
    ? 'आवाज ऐका (Sarvam AI)'
    : language === 'hi'
    ? 'आवाज सुनें (Sarvam AI)'
    : 'Listen to answer';

  // Derive waveform level from real playback progress when playing
  const waveformLevel = isPlaying
    ? 0.35 + 0.55 * Math.abs(Math.sin((progressPercent / 100) * Math.PI * 6 + 0.4))
    : 0;

  return (
    <View style={[styles.container, isPlaying && styles.containerActive]}>
      <View style={styles.topRow}>
        <TouchableOpacity
          style={[styles.playBtn, isPlaying && styles.playBtnActive]}
          onPress={handleTogglePlay}
          disabled={isLoading}
          activeOpacity={0.8}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel={label}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color={Colors.textInverse} />
          ) : (
            <Ionicons
              name={isPlaying ? 'stop' : 'volume-high'}
              size={18}
              color={isPlaying ? Colors.textInverse : Colors.inkNavy}
            />
          )}
        </TouchableOpacity>

        <View style={styles.infoCol}>
          <Text style={[styles.labelText, isPlaying && styles.labelTextActive]}>{label}</Text>
          <Text style={styles.subtext}>
            {playbackSource === 'OS' ? 'Native OS Voice' : 'Sarvam bulbul:v3'}
          </Text>
        </View>

        <VoiceWaveform
          active={isPlaying}
          level={waveformLevel}
          barCount={5}
          color={Colors.harvestSaffron}
          maxHeight={18}
        />
      </View>

      {isPlaying && progressPercent > 0 && (
        <View style={styles.progressWrap}>
          <AnimatedProgress
            progress={progressPercent}
            height={4}
            fillColor={Colors.harvestSaffron}
            trackColor={Colors.stone}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.pureWhite,
    borderWidth: 1,
    borderColor: Colors.stone,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginTop: Spacing.sm,
  },
  containerActive: {
    borderColor: Colors.harvestSaffron,
    backgroundColor: Colors.saffronOrangeLight,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  playBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.warmPaper,
    borderWidth: 1,
    borderColor: Colors.stone,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm,
  },
  playBtnActive: {
    backgroundColor: Colors.harvestSaffron,
    borderColor: Colors.harvestSaffron,
  },
  infoCol: {
    flex: 1,
  },
  labelText: {
    ...Typography.badgeText,
    color: Colors.inkNavy,
  },
  labelTextActive: {
    color: Colors.textAccent,
  },
  subtext: {
    ...Typography.meta,
    fontSize: 10,
    color: Colors.textSecondary,
  },
  progressWrap: {
    marginTop: Spacing.xs + 2,
  },
});
