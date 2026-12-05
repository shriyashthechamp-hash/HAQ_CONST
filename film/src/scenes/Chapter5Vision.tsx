import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Fonts, Palette } from '../theme';
import { HeritageCanvas } from '../components/HeritageCanvas';
import { KineticTypography } from '../components/KineticTypography';

const STACK = [
  'React Native · Expo 52',
  'Sarvam AI (STT / TTS)',
  'Node / Express + Groq LLM',
  'PostgreSQL + Prisma KB',
  'Offline-First AsyncStorage',
  '88 / 88 Automated QA Tests',
];

/**
 * CHAPTER 05 — TECHNOLOGY WITH A HUMAN PURPOSE & CINEMATIC OUTRO (1:45 – 2:05, 600 frames)
 * Beat 1 (0–280f): Multilingual convergence & verified architecture pillars.
 * Beat 2 (280–600f): Emotional closing brand lockup — HAQ, tagline, The Underdocs.
 */
export const Chapter5Vision: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 24], [0, 1], { extrapolateRight: 'clamp' });
  const beat1Opacity = interpolate(frame, [245, 280], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const beat2Opacity = interpolate(frame, [285, 325], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const outroSpring = spring({
    frame: Math.max(0, frame - 295),
    fps,
    config: { damping: 20, stiffness: 90 },
  });

  return (
    <div style={{ opacity: fadeIn }}>
      <HeritageCanvas variant="dark">
        {/* Beat 1: Technology with a Human Purpose */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: beat1Opacity,
            padding: '88px 104px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <KineticTypography
              delay={10}
              style={{
                fontFamily: Fonts.sans,
                fontSize: 20,
                fontWeight: 800,
                letterSpacing: 3,
                color: Palette.brass,
                marginBottom: 16,
              }}
            >
              05 · TECHNOLOGY WITH A HUMAN PURPOSE
            </KineticTypography>

            <KineticTypography
              delay={24}
              style={{
                fontFamily: Fonts.serif,
                fontSize: 74,
                lineHeight: 1.08,
                fontWeight: 700,
                color: Palette.ivory,
                maxWidth: 1450,
              }}
            >
              Three languages. Grounded rules.{' '}
              <span style={{ color: Palette.brass }}>Built to earn trust.</span>
            </KineticTypography>
          </div>

          {/* Multilingual Convergence Visual */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 0.75fr',
              gap: 56,
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div style={{ display: 'flex', gap: 18 }}>
                {[
                  { t: 'मराठी', sub: 'Marathi Voice & UI', c: Palette.clay },
                  { t: 'हिन्दी', sub: 'Hindi Voice & UI', c: Palette.brass },
                  { t: 'English', sub: 'Statutory Citations', c: Palette.eucalyptus },
                ].map((lang, idx) => (
                  <div
                    key={lang.t}
                    style={{
                      flex: 1,
                      backgroundColor: 'rgba(15, 43, 38, 0.85)',
                      border: `2px solid ${lang.c}`,
                      borderRadius: 22,
                      padding: '24px 26px',
                      opacity: interpolate(frame, [45 + idx * 14, 65 + idx * 14], [0, 1], {
                        extrapolateLeft: 'clamp',
                        extrapolateRight: 'clamp',
                      }),
                    }}
                  >
                    <div style={{ fontFamily: Fonts.deva, fontSize: 38, fontWeight: 700, color: Palette.ivory }}>
                      {lang.t}
                    </div>
                    <div style={{ fontFamily: Fonts.sans, fontSize: 19, color: lang.c, fontWeight: 700, marginTop: 6 }}>
                      {lang.sub}
                    </div>
                  </div>
                ))}
              </div>

              {/* Verified Stack Chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
                {STACK.map((item, idx) => (
                  <div
                    key={item}
                    style={{
                      padding: '12px 22px',
                      borderRadius: 12,
                      backgroundColor: 'rgba(243, 239, 229, 0.10)',
                      border: `1.5px solid rgba(196, 154, 90, 0.42)`,
                      color: Palette.ivory,
                      fontFamily: Fonts.sans,
                      fontSize: 20,
                      fontWeight: 700,
                      opacity: interpolate(frame, [95 + idx * 10, 115 + idx * 10], [0, 1], {
                        extrapolateLeft: 'clamp',
                        extrapolateRight: 'clamp',
                      }),
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Celebration Illustration */}
            <div
              style={{
                backgroundColor: Palette.ivory,
                borderRadius: 30,
                border: `3px solid ${Palette.brass}`,
                padding: 24,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 440,
              }}
            >
              <Img
                src={staticFile('assets/worker-milestone-celebration.png')}
                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
              />
            </div>
          </div>

          <div
            style={{
              fontFamily: Fonts.sans,
              fontSize: 22,
              color: 'rgba(243, 239, 229, 0.78)',
              letterSpacing: 0.6,
            }}
          >
            Making welfare information more understandable, accessible, and human.
          </div>
        </div>

        {/* Beat 2: Cinematic Closing Lockup */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: beat2Opacity,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '80px 120px',
            transform: `scale(${interpolate(outroSpring, [0, 1], [0.95, 1])})`,
          }}
        >
          <div
            style={{
              backgroundColor: Palette.white,
              padding: '24px 48px',
              borderRadius: 30,
              border: `3.5px solid ${Palette.brass}`,
              marginBottom: 44,
            }}
          >
            <Img src={staticFile('assets/haq-logo.png')} style={{ height: 118, display: 'block' }} />
          </div>

          <div
            style={{
              fontFamily: Fonts.serif,
              fontSize: 98,
              fontWeight: 700,
              color: Palette.ivory,
              lineHeight: 1.06,
              marginBottom: 22,
            }}
          >
            HAQ — <span style={{ color: Palette.brass }}>Benefits, Unlocked.</span>
          </div>

          <div
            style={{
              fontFamily: Fonts.deva,
              fontSize: 52,
              fontWeight: 700,
              color: Palette.brass,
              marginBottom: 46,
            }}
          >
            आपला हक्क, तुमचा साथी.
          </div>

          <div
            style={{
              width: 140,
              height: 5,
              borderRadius: 3,
              backgroundColor: Palette.clay,
              marginBottom: 34,
            }}
          />

          <div
            style={{
              fontFamily: Fonts.sans,
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: 4,
              color: Palette.ivory,
              marginBottom: 10,
            }}
          >
            THE UNDERDOCS
          </div>

          <div
            style={{
              fontFamily: Fonts.sans,
              fontSize: 24,
              fontWeight: 600,
              color: Palette.brass,
              marginBottom: 8,
            }}
          >
            Shriyash Deshmukh · Aarushi Singh · Krisha Jogiya
          </div>

          <div
            style={{
              fontFamily: Fonts.sans,
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: Palette.eucalyptus,
            }}
          >
            Newton School of Technology — Pune, India · Rooted in Heritage. Built for Today.
          </div>
        </div>
      </HeritageCanvas>
    </div>
  );
};
