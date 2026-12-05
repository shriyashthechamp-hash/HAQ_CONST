import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../theme/colors';
import { Typography } from '../../theme/typography';
import { Radius, Spacing } from '../../theme/spacing';
import { Language } from '@haq/shared';
import { HapticFeedback } from '../../services/haptics';

export interface OfflineBannerProps {
  isConnected: boolean;
  language: Language;
  onRetry?: () => void;
  context?: 'dashboard' | 'assistant' | 'documents';
}

/**
 * Restrained Editorial Offline Status Strip.
 * Communicates offline truth and cached local access without
 * visually overpowering the screen's primary editorial hero.
 */
export const OfflineBanner: React.FC<OfflineBannerProps> = ({
  isConnected,
  language,
  onRetry,
  context = 'dashboard',
}) => {
  if (isConnected) return null;

  const getMessage = () => {
    if (context === 'assistant') {
      if (language === 'mr') return 'ऑफलाइन • थेट AI साठी इंटरनेट आवश्यक';
      if (language === 'hi') return 'ऑफ़लाइन • लाइव AI हेतु इंटरनेट आवश्यक';
      return 'Offline • Live AI requires internet';
    }
    if (language === 'mr') return 'ऑफलाइन मोड • जतन केलेली चेकलिस्ट उपलब्ध';
    if (language === 'hi') return 'ऑफ़लाइन मोड • सहेजी गई चेकलिस्ट उपलब्ध';
    return 'Offline Mode • Saved checklist available';
  };

  const retryLabel =
    language === 'mr' ? 'पुन्हा तपासा' : language === 'hi' ? 'पुनः जांचें' : 'Retry';

  return (
    <View
      style={styles.strip}
      accessible={true}
      accessibilityRole="alert"
      accessibilityLabel={getMessage()}
    >
      <View style={styles.leftRow}>
        <View style={styles.statusDot} />
        <Text style={styles.statusText} numberOfLines={1}>
          {getMessage()}
        </Text>
      </View>

      {onRetry && (
        <TouchableOpacity
          onPress={() => {
            HapticFeedback.lightTap();
            onRetry();
          }}
          style={styles.retryBtn}
          accessibilityRole="button"
          accessibilityLabel={retryLabel}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="refresh" size={12} color={Colors.inkNavy} />
          <Text style={styles.retryText}>{retryLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  strip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.subtleSurface,
    borderWidth: 1,
    borderColor: Colors.warmBorder,
    borderRadius: Radius.full,
    paddingLeft: Spacing.md,
    paddingRight: Spacing.xs + 2,
    paddingVertical: 6,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: Spacing.sm,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.terracotta,
  },
  statusText: {
    ...Typography.caption,
    fontSize: 12,
    fontWeight: '600',
    color: Colors.inkNavy,
    flex: 1,
  },
  retryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.pureWhite,
    borderWidth: 1,
    borderColor: Colors.stone,
    borderRadius: Radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  retryText: {
    ...Typography.meta,
    fontSize: 11,
    fontWeight: '700',
    color: Colors.inkNavy,
  },
});
