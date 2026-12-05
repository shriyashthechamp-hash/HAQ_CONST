import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { Typography } from '../theme/typography';
import { Spacing, Radius, Shadows } from '../theme/spacing';
import { Motion } from '../theme/motion';
import { useApp } from '../context/AppContext';
import { AnimatedPressable } from './animations/AnimatedPressable';

/**
 * Swiss Editorial Bottom Navigation Dock.
 * Clean Stone top rule, restrained Ink Navy active states with subtle
 * Harvest Saffron indicator dot, and sculptural central Voice Orb.
 */
export const BottomNav: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { language } = useApp();

  const labels: Record<string, { mr: string; hi: string; en: string }> = {
    home: { mr: 'मुख्य', hi: 'मुख्य', en: 'Home' },
    assistant: { mr: 'HAQ बोला', hi: 'HAQ बोलें', en: 'Ask HAQ' },
    documents: { mr: 'कागदपत्रे', hi: 'दस्तावेज', en: 'Documents' },
    eligibility: { mr: 'पात्रता', hi: 'पात्रता', en: 'Eligibility' },
    journey: { mr: 'प्रवास', hi: 'यात्रा', en: 'Journey' },
  };

  const navItems = [
    {
      key: 'home',
      route: '/',
      icon: 'home-outline' as const,
      activeIcon: 'home' as const,
      label: labels.home[language] || 'Home',
    },
    {
      key: 'eligibility',
      route: '/eligibility',
      icon: 'shield-checkmark-outline' as const,
      activeIcon: 'shield-checkmark' as const,
      label: labels.eligibility[language] || 'Eligibility',
    },
    {
      key: 'assistant',
      route: '/assistant',
      icon: 'mic-outline' as const,
      activeIcon: 'mic' as const,
      label: labels.assistant[language] || 'Ask HAQ',
      isVoiceHighlight: true,
    },
    {
      key: 'documents',
      route: '/documents',
      icon: 'document-text-outline' as const,
      activeIcon: 'document-text' as const,
      label: labels.documents[language] || 'Documents',
    },
    {
      key: 'journey',
      route: '/journey',
      icon: 'navigate-outline' as const,
      activeIcon: 'navigate' as const,
      label: labels.journey[language] || 'Journey',
    },
  ];

  return (
    <View style={styles.container}>
      {navItems.map((item) => {
        const isActive =
          item.route === '/'
            ? pathname === '/' || pathname === ''
            : pathname.startsWith(item.route);

        return (
          <View key={item.key} style={styles.navItemCol}>
            <AnimatedPressable
              onPress={() => {
                if (!isActive) {
                  router.push(item.route as any);
                }
              }}
              haptic={isActive ? 'none' : item.isVoiceHighlight ? 'medium' : 'selection'}
              scaleTo={item.isVoiceHighlight ? Motion.scale.pressMic : Motion.scale.pressTab}
              style={styles.navButton}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={item.label}
            >
              {item.isVoiceHighlight ? (
                <View style={[styles.voiceOrbOuter, isActive && styles.voiceOrbOuterActive]}>
                  <View style={[styles.voiceOrbInner, isActive && styles.voiceOrbInnerActive]}>
                    <Ionicons name="mic" size={21} color={Colors.pureWhite} />
                  </View>
                </View>
              ) : (
                <View style={styles.iconWrapper}>
                  <Ionicons
                    name={isActive ? item.activeIcon : item.icon}
                    size={21}
                    color={isActive ? Colors.forestJade : Colors.eucalyptus}
                  />
                  {isActive && <View style={styles.activeDot} />}
                </View>
              )}

              <Text
                style={[
                  styles.labelText,
                  isActive && styles.labelTextActive,
                  item.isVoiceHighlight && styles.labelTextVoice,
                ]}
                numberOfLines={1}
              >
                {item.label}
              </Text>
            </AnimatedPressable>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.naturalIvory,
    borderTopWidth: 1,
    borderTopColor: Colors.warmLimestone,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    paddingTop: Spacing.sm,
    paddingBottom: Platform.OS === 'ios' ? 22 : Spacing.sm + 2,
    paddingHorizontal: Spacing.xs,
  },
  navItemCol: {
    flex: 1,
    alignItems: 'center',
  },
  navButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    minHeight: 48,
  },
  iconWrapper: {
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
  },
  activeDot: {
    width: 14,
    height: 3,
    borderRadius: 2,
    backgroundColor: Colors.antiqueBrass,
    marginTop: 3,
  },
  voiceOrbOuter: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(196, 154, 90, 0.28)',
    borderWidth: 1.5,
    borderColor: Colors.antiqueBrass,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -18,
    marginBottom: 2,
  },
  voiceOrbOuterActive: {
    backgroundColor: 'rgba(169, 99, 78, 0.24)',
    borderColor: Colors.burntClay,
  },
  voiceOrbInner: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.forestJade,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.sm,
  },
  voiceOrbInnerActive: {
    backgroundColor: Colors.burntClay,
  },
  labelText: {
    ...Typography.tabLabel,
    color: Colors.eucalyptusDeep,
    fontSize: 10.5,
    lineHeight: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  labelTextActive: {
    color: Colors.forestJade,
    fontWeight: '700',
  },
  labelTextVoice: {
    color: Colors.burntClayDeep,
    fontWeight: '700',
  },
});
