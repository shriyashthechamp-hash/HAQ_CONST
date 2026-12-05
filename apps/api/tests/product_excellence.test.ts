import { describe, it, expect, vi } from 'vitest';
import fs from 'fs';
import path from 'path';

vi.mock('react-native', () => ({
  Platform: { OS: 'android' },
  StyleSheet: { create: (s: any) => s },
  AccessibilityInfo: {
    isReduceMotionEnabled: vi.fn(async () => false),
    addEventListener: vi.fn(() => ({ remove: vi.fn() })),
  },
}));

vi.mock('expo-haptics', () => ({
  selectionAsync: vi.fn(async () => {}),
  impactAsync: vi.fn(async () => {}),
  notificationAsync: vi.fn(async () => {}),
  ImpactFeedbackStyle: { Light: 'light', Medium: 'medium', Heavy: 'heavy' },
  NotificationFeedbackType: { Success: 'success', Warning: 'warning', Error: 'error' },
}));

import { Colors } from '../../mobile/src/theme/colors';
import { Motion } from '../../mobile/src/theme/motion';
import { Spacing, Radius, Shadows } from '../../mobile/src/theme/spacing';
import { HapticFeedback } from '../../mobile/src/services/haptics';

// Pure helper mirrored from VoiceReviewModal critical-value extraction
const extractCriticalValues = (text: string): string[] => {
  const matches = text.match(/(?:₹\s*)?[0-9०-९]+(?:[.,][0-9०-९]+)*/g);
  if (!matches) return [];
  return Array.from(new Set(matches.map((m) => m.trim()))).slice(0, 4);
};

describe('HAQ Product Excellence, Design System & Native Motion Verification', () => {
  const mobileRoot = path.resolve(__dirname, '../../mobile');

  describe('1. Approved Earth & Elements Heritage Palette', () => {
    it('defines all 7 approved core Earth & Elements color tokens accurately', () => {
      expect(Colors.forestJade).toBe('#173F38');
      expect(Colors.naturalIvory).toBe('#F3EFE5');
      expect(Colors.antiqueBrass).toBe('#C49A5A');
      expect(Colors.burntClay).toBe('#A9634E');
      expect(Colors.eucalyptus).toBe('#82958A');
      expect(Colors.warmLimestone).toBe('#DCD8CC');
      expect(Colors.charcoalMoss).toBe('#29332F');
    });

    it('maps semantic roles and backward-compatible aliases to Earth & Elements', () => {
      expect(Colors.primary).toBe(Colors.forestJade);
      expect(Colors.background).toBe(Colors.naturalIvory);
      expect(Colors.accent).toBe(Colors.antiqueBrass);
      expect(Colors.border).toBe(Colors.warmLimestone);
      expect(Colors.textPrimary).toBe(Colors.charcoalMoss);
    });
  });

  describe('2. Native Motion Engine & Haptics Foundation', () => {
    it('defines responsive, low-latency motion durations and spring physics', () => {
      expect(Motion.duration.fast).toBeLessThanOrEqual(200);
      expect(Motion.duration.normal).toBeLessThanOrEqual(300);
      expect(Motion.spring.press.damping).toBeGreaterThan(0);
      expect(Motion.spring.gentle.stiffness).toBeGreaterThan(0);
      expect(Motion.scale.pressButton).toBeLessThan(1);
      expect(Motion.scale.pressButton).toBeGreaterThan(0.9);
    });

    it('executes all semantic HapticFeedback methods safely without throwing', () => {
      expect(() => HapticFeedback.selection()).not.toThrow();
      expect(() => HapticFeedback.lightTap()).not.toThrow();
      expect(() => HapticFeedback.mediumTap()).not.toThrow();
      expect(() => HapticFeedback.success()).not.toThrow();
      expect(() => HapticFeedback.warning()).not.toThrow();
      expect(() => HapticFeedback.error()).not.toThrow();
    });

    it('enforces 48dp minimum touch targets and modular 4/8pt spacing', () => {
      expect(Spacing.touchTargetMin).toBeGreaterThanOrEqual(48);
      expect(Spacing.xs).toBe(4);
      expect(Spacing.sm).toBe(8);
      expect(Spacing.lg).toBe(16);
      expect(Radius.full).toBe(9999);
      expect(Shadows.card.shadowColor).toBe('#173F38');
    });
  });

  describe('3. Voice Critical-Value Confirmation & Real Metering', () => {
    it('extracts ASCII and Devanagari critical numbers (ages, workdays, rupee amounts)', () => {
      expect(extractCriticalValues('मी 90 दिवस काम केले आणि माझे वय 32 आहे')).toEqual(['90', '32']);
      expect(extractCriticalValues('माझे वय ३५ वर्षे आणि ९० दिवस काम केले, ₹१,००,००० शिष्यवृत्ती')).toEqual([
        '३५',
        '९०',
        '₹१,००,०००',
      ]);
      expect(extractCriticalValues('Hello HAQ, how do I register?')).toEqual([]);
    });

    it('VoiceRecordingService enables hardware audio metering (isMeteringEnabled: true)', () => {
      const src = fs.readFileSync(
        path.join(mobileRoot, 'src/services/voiceRecordingService.ts'),
        'utf8'
      );
      expect(src).toContain('isMeteringEnabled: true');
      expect(src).toContain('meteringLevel');
    });
  });

  describe('4. Screen & Component Architecture Verification', () => {
    it('Root layout wraps app in GestureHandlerRootView', () => {
      const layout = fs.readFileSync(path.join(mobileRoot, 'app/_layout.tsx'), 'utf8');
      expect(layout).toContain('GestureHandlerRootView');
    });

    it('Dashboard uses OfflineBanner, FadeInView, AnimatedPressable, AnimatedProgress, and SectionHeader', () => {
      const dashboard = fs.readFileSync(path.join(mobileRoot, 'app/index.tsx'), 'utf8');
      expect(dashboard).toContain('OfflineBanner');
      expect(dashboard).toContain('FadeInView');
      expect(dashboard).toContain('AnimatedPressable');
      expect(dashboard).toContain('AnimatedProgress');
      expect(dashboard).toContain('SectionHeader');
      // Ensure hardcoded off-palette colors were removed from quickServices
      expect(dashboard).not.toContain('#2563EB');
      expect(dashboard).not.toContain('#7C3AED');
    });

    it('Documents screen includes honest privacy notice, OfflineBanner, and AnimatedProgress', () => {
      const docs = fs.readFileSync(path.join(mobileRoot, 'app/documents.tsx'), 'utf8');
      expect(docs).toContain('OfflineBanner');
      expect(docs).toContain('AnimatedProgress');
      expect(docs).toContain('privacyNoticeCard');
      expect(docs).toContain('HapticFeedback.success()');
    });

    it('SourceCitationCard surfaces verifiedAt, statutoryProvision, and authorityLevel metadata', () => {
      const card = fs.readFileSync(
        path.join(mobileRoot, 'src/components/SourceCitationCard.tsx'),
        'utf8'
      );
      expect(card).toContain('citation.statutoryProvision');
      expect(card).toContain('citation.verifiedAt');
      expect(card).toContain('citation.authorityLevel');
    });
  });

  describe('5. Contemporary Maharashtrian Craft Asset Library & Heritage Components', () => {
    const requiredAssets = [
      'assets/brand/logo/haq-logo.png',
      'assets/illustrations/characters/worker-hero-blueprint.png',
      'assets/illustrations/onboarding/workers-community-trio.png',
      'assets/illustrations/dashboard/maharashtra-community-arch.png',
      'assets/illustrations/dashboard/worker-family-education.png',
      'assets/illustrations/dashboard/welfare-schemes-emblem.png',
      'assets/illustrations/voice/voice-companion-dialogue.png',
      'assets/illustrations/documents/worker-verified-dossier.png',
      'assets/illustrations/documents/warli-document-folder.png',
      'assets/illustrations/success/worker-milestone-celebration.png',
      'assets/textures/khadi-paper/khadi-ivory-texture.png',
      'assets/textures/basalt/forest-jade-texture.png',
      'assets/textures/terracotta/burnt-clay-texture.png',
      'assets/patterns/paithani/paithani-peacock-border.png',
      'assets/patterns/warli/warli-community-band.png',
      'assets/patterns/jaali/jaali-lattice-pattern.png',
      'assets/architecture/wada/wada-carved-arch.png',
      'assets/architecture/fort/deccan-fort-gateway.png',
    ];

    it('contains all 18 organised brand & Maharashtrian heritage assets plus documentation', () => {
      for (const rel of requiredAssets) {
        const fullPath = path.join(mobileRoot, rel);
        expect(fs.existsSync(fullPath)).toBe(true);
        expect(fs.statSync(fullPath).size).toBeGreaterThan(5000);
      }

      expect(fs.existsSync(path.join(mobileRoot, 'src/assets/index.ts'))).toBe(true);
      expect(fs.existsSync(path.join(mobileRoot, 'assets/documentation/asset-catalogue.md'))).toBe(true);
      expect(fs.existsSync(path.join(mobileRoot, 'assets/documentation/asset-usage.md'))).toBe(true);
      expect(fs.existsSync(path.join(mobileRoot, 'assets/documentation/visual-guidelines.md'))).toBe(true);
    });

    it('integrates heritage components and HaqAssets across all 6 core screens', () => {
      const screens = [
        'app/index.tsx',
        'app/assistant.tsx',
        'app/documents.tsx',
        'app/eligibility.tsx',
        'app/journey.tsx',
        'app/form-v.tsx',
      ];
      for (const screen of screens) {
        const src = fs.readFileSync(path.join(mobileRoot, screen), 'utf8');
        expect(src).toContain('HaqAssets');
        expect(src).toContain('HeritageBackground');
        expect(src).toMatch(/Heritage(HeroCard|IllustrationBanner|Band)/);
      }
    });

    it('provides layered HeritageBackground variants with non-blocking pointerEvents and Signature Motion Engine', () => {
      const bg = fs.readFileSync(
        path.join(mobileRoot, 'src/components/heritage/HeritageBackground.tsx'),
        'utf8'
      );
      expect(bg).toContain('pointerEvents="none"');
      expect(bg).toContain('khadiIvory');
      expect(bg).toContain('jaaliLattice');
      expect(bg).toContain('wadaArch');
      expect(bg).toContain('warliBand');
      expect(bg).toContain('paithaniBorder');
      expect(bg).toContain('celebration');

      const animIllus = fs.readFileSync(
        path.join(mobileRoot, 'src/components/animations/AnimatedIllustration.tsx'),
        'utf8'
      );
      expect(animIllus).toContain('useReducedMotion');
      expect(animIllus).toContain('idleFloat');
      expect(animIllus).toContain('celebration');

      const bottomNav = fs.readFileSync(
        path.join(mobileRoot, 'src/components/BottomNav.tsx'),
        'utf8'
      );
      expect(bottomNav).toContain('AnimatedPressable');

      const layout = fs.readFileSync(path.join(mobileRoot, 'app/_layout.tsx'), 'utf8');
      expect(layout).toContain('Stack');
      expect(layout).toContain('Motion.duration');
    });

    it('provides expressive Earth & Elements Button and Card variant systems and semantic surface washes', () => {
      expect(Colors.brandPrimary).toBe('#173F38');
      expect(Colors.brandSecondary).toBe('#A9634E');
      expect(Colors.brandAccent).toBe('#C49A5A');
      expect(Colors.brandSupport).toBe('#82958A');
      expect(Colors.surfaceWarm).toBeDefined();
      expect(Colors.surfaceCool).toBeDefined();
      expect(Colors.surfaceBrass).toBeDefined();
      expect(Colors.textOnClay).toBeDefined();
      expect(Colors.textOnBrass).toBe('#29332F');

      const btn = fs.readFileSync(
        path.join(mobileRoot, 'src/components/common/HaqButton.tsx'),
        'utf8'
      );
      expect(btn).toContain('Colors.burntClay');
      expect(btn).toContain('Colors.antiqueBrass');
      expect(btn).toContain('Colors.surfaceCool');

      const card = fs.readFileSync(
        path.join(mobileRoot, 'src/components/common/HaqCard.tsx'),
        'utf8'
      );
      expect(card).toContain('claySolid');
      expect(card).toContain('eucalyptus');
      expect(card).toContain('brass');
    });
  });
});
