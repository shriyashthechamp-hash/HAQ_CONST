import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Fonts, Palette } from '../theme';
import { HeritageCanvas } from '../components/HeritageCanvas';
import { KineticTypography } from '../components/KineticTypography';

/**
 * CHAPTER 03 — THE HAQ REVEAL (0:46 – 1:06, 600 frames)
 * Smooth Forest Jade editorial reveal -> official HAQ logo spring entrance ->
 * oversized "HAQ — Benefits, Unlocked." & "आपला हक्क, तुमचा साथी." lockup.
 */
export const Chapter3Reveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 26], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [565, 600], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const logoSpring = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 18, stiffness: 100, mass: 0.9 },
  });

  const ruleWidth = interpolate(frame, [70, 140], [0, 240], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pillars = [
    { label: 'Marathi · Hindi · English', bg: Palette.clay, fg: Palette.ivorySoft },
    { label: 'Voice-First Guidance', bg: Palette.brass, fg: Palette.moss },
    { label: 'Offline-Ready Dossier', bg: Palette.eucalyptus, fg: Palette.jadeDeep },
  ];

  return (
    <div style={{ opacity: fadeIn * fadeOut }}>
      <HeritageCanvas variant="dark">
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '80px 120px',
            textAlign: 'center',
          }}
        >
          {/* Official HAQ Logo in Antique Brass Framed Ivory Medallion */}
          <div
            style={{
              backgroundColor: Palette.white,
              padding: '22px 44px',
              borderRadius: 28,
              border: `3.5px solid ${Palette.brass}`,
              marginBottom: 44,
              transform: `scale(${interpolate(logoSpring, [0, 1], [0.78, 1])}) translateY(${interpolate(logoSpring, [0, 1], [32, 0])}px)`,
              opacity: interpolate(frame, [20, 44], [0, 1], { extrapolateRight: 'clamp' }),
            }}
          >
            <Img src={staticFile('assets/haq-logo.png')} style={{ height: 112, display: 'block' }} />
          </div>

          <KineticTypography
            delay={45}
            style={{
              fontFamily: Fonts.serif,
              fontSize: 108,
              lineHeight: 1.05,
              fontWeight: 700,
              color: Palette.ivory,
              marginBottom: 24,
            }}
          >
            HAQ — <span style={{ color: Palette.brass }}>Benefits, Unlocked.</span>
          </KineticTypography>

          {/* Expanding Brass & Clay Editorial Rule */}
          <div style={{ display: 'flex', gap: 14, marginBottom: 28 }}>
            <div style={{ width: ruleWidth * 0.65, height: 6, borderRadius: 3, backgroundColor: Palette.clay }} />
            <div style={{ width: ruleWidth * 0.35, height: 6, borderRadius: 3, backgroundColor: Palette.brass }} />
          </div>

          <KineticTypography
            delay={85}
            style={{
              fontFamily: Fonts.deva,
              fontSize: 52,
              fontWeight: 700,
              color: Palette.brass,
              marginBottom: 34,
            }}
          >
            आपला हक्क, तुमचा साथी.
          </KineticTypography>

          <KineticTypography
            delay={120}
            style={{
              fontFamily: Fonts.sans,
              fontSize: 32,
              lineHeight: 1.45,
              color: 'rgba(243, 239, 229, 0.90)',
              maxWidth: 1180,
              marginBottom: 48,
            }}
          >
            One clear, voice-first companion guiding Maharashtra&apos;s construction workers from statutory rules to prepared documentation.
          </KineticTypography>

          {/* 3 Earth & Elements Pillar Pills */}
          <div style={{ display: 'flex', gap: 22 }}>
            {pillars.map((p, i) => {
              const op = interpolate(frame, [160 + i * 18, 185 + i * 18], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              const y = interpolate(frame, [160 + i * 18, 185 + i * 18], [18, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              return (
                <div
                  key={p.label}
                  style={{
                    opacity: op,
                    transform: `translateY(${y}px)`,
                    padding: '14px 30px',
                    borderRadius: 16,
                    backgroundColor: p.bg,
                    color: p.fg,
                    fontFamily: Fonts.sans,
                    fontSize: 22,
                    fontWeight: 800,
                  }}
                >
                  {p.label}
                </div>
              );
            })}
          </div>
        </div>
      </HeritageCanvas>
    </div>
  );
};
