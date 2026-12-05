import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Fonts, Palette } from '../theme';
import { HeritageCanvas } from '../components/HeritageCanvas';
import { KineticTypography } from '../components/KineticTypography';

const BARRIERS = [
  { num: 'S1', title: 'ENTITLEMENT', desc: 'Hard-to-discover MAHABOCW schemes', color: Palette.clay, bg: Palette.clayWash },
  { num: 'S2', title: 'ELIGIBILITY', desc: 'Opaque Rule 33(1) & 90-day criteria', color: Palette.brassDark, bg: Palette.brassWash },
  { num: 'S3', title: 'DOCUMENTATION', desc: 'Form-V certificates & DBT passbooks', color: Palette.clay, bg: Palette.clayWash },
  { num: 'S4', title: 'APPLICATION', desc: 'English-heavy portals & site dropouts', color: Palette.eucalyptusDeep, bg: Palette.eucalyptusWash },
  { num: 'S5', title: 'FOLLOW-UP', desc: 'No clear visibility into next steps', color: Palette.jade, bg: Palette.white },
];

/**
 * CHAPTER 02 — THE INVISIBLE PROBLEM (0:22 – 0:46, 720 frames)
 * Khadi ivory & Burnt Clay atmosphere. Grounded worker figure on left while
 * systemic barriers drift from fragmented positions into a stark 5-stage friction wall.
 */
export const Chapter2Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 28], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [685, 720], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const workerScale = interpolate(frame, [0, 720], [0.98, 1.03], { extrapolateRight: 'clamp' });

  return (
    <div style={{ opacity: fadeIn * fadeOut }}>
      <HeritageCanvas variant="ivory" showWada>
        <div
          style={{
            padding: '74px 96px',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Header */}
          <div>
            <KineticTypography
              delay={12}
              style={{
                fontFamily: Fonts.sans,
                fontSize: 20,
                fontWeight: 800,
                letterSpacing: 3,
                color: Palette.clay,
                marginBottom: 14,
              }}
            >
              02 · THE INVISIBLE PROBLEM
            </KineticTypography>

            <KineticTypography
              delay={28}
              style={{
                fontFamily: Fonts.serif,
                fontSize: 70,
                lineHeight: 1.08,
                fontWeight: 700,
                color: Palette.jade,
                maxWidth: 1520,
              }}
            >
              Accessing a benefit should not be{' '}
              <span style={{ color: Palette.clay }}>harder than earning it.</span>
            </KineticTypography>
          </div>

          {/* Center Split: Dignified Worker + Systemic Friction Fragments */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '0.78fr 1.22fr',
              gap: 56,
              alignItems: 'center',
              flex: 1,
              marginTop: 28,
            }}
          >
            {/* Worker Anchor Card */}
            <div
              style={{
                backgroundColor: Palette.white,
                borderRadius: 30,
                border: `2px solid ${Palette.limestone}`,
                borderTop: `8px solid ${Palette.clay}`,
                padding: 30,
              }}
            >
              <div
                style={{
                  backgroundColor: Palette.clayWash,
                  borderRadius: 22,
                  height: 410,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 16,
                  marginBottom: 24,
                  overflow: 'hidden',
                }}
              >
                <Img
                  src={staticFile('assets/worker-hero-blueprint.png')}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain',
                    transform: `scale(${workerScale})`,
                  }}
                />
              </div>

              <div
                style={{
                  fontFamily: Fonts.sans,
                  fontSize: 25,
                  lineHeight: 1.42,
                  color: Palette.moss,
                  fontWeight: 500,
                }}
              >
                The barrier is never the worker&apos;s capability — it is a{' '}
                <strong style={{ color: Palette.clayDeep }}>fragmented, opaque system.</strong>
              </div>
            </div>

            {/* 5 Animated Systemic Friction Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {BARRIERS.map((b, idx) => {
                const start = 55 + idx * 36;
                const sp = spring({
                  frame: Math.max(0, frame - start),
                  fps,
                  config: { damping: 20, stiffness: 100 },
                });
                // Subtle organic horizontal drift simulating friction
                const drift = Math.sin((frame + idx * 25) * 0.03) * 4;
                const x = interpolate(sp, [0, 1], [110, 0]) + drift;
                const op = interpolate(frame, [start, start + 18], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });

                return (
                  <div
                    key={b.num}
                    style={{
                      opacity: op,
                      transform: `translateX(${x}px)`,
                      backgroundColor: b.bg,
                      border: `1.5px solid ${Palette.limestone}`,
                      borderLeft: `7px solid ${b.color}`,
                      borderRadius: 20,
                      padding: '20px 26px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 24,
                    }}
                  >
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: 16,
                        backgroundColor: Palette.white,
                        border: `1.5px solid ${b.color}`,
                        color: b.color,
                        fontSize: 22,
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {b.num}
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: Fonts.sans,
                          fontSize: 22,
                          fontWeight: 800,
                          letterSpacing: 1,
                          color: Palette.jade,
                          marginBottom: 4,
                        }}
                      >
                        {b.title}
                      </div>
                      <div
                        style={{
                          fontFamily: Fonts.sans,
                          fontSize: 23,
                          color: Palette.moss,
                        }}
                      >
                        {b.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </HeritageCanvas>
    </div>
  );
};
