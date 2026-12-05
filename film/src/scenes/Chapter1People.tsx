import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Fonts, Palette } from '../theme';
import { HeritageCanvas } from '../components/HeritageCanvas';
import { ArchitecturalLineReveal } from '../components/ArchitecturalLineReveal';
import { KineticTypography } from '../components/KineticTypography';

/**
 * CHAPTER 01 — THE PEOPLE WHO BUILD OUR WORLD (0:00 – 0:22, 660 frames)
 * Dark Forest Jade atmosphere -> SVG architectural line-trace -> layered parallax
 * reveal of Maharashtrian construction community -> kinetic editorial statements.
 */
export const Chapter1People: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const artEntrance = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 24, stiffness: 70, mass: 1.1 },
  });

  const artScale = interpolate(frame, [90, 660], [0.96, 1.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const artOpacity = interpolate(frame, [85, 130], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Beat 1 text (0-280) fades out gracefully before Beat 2 text (310-630)
  const beat1Opacity = interpolate(frame, [260, 300], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const beat2Opacity = interpolate(frame, [305, 340], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const fadeOut = interpolate(frame, [625, 660], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ opacity: fadeOut }}>
      <HeritageCanvas variant="dark">
        <ArchitecturalLineReveal startFrame={0} durationFrames={150} />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.05fr 0.95fr',
            height: '100%',
            padding: '100px 104px',
            alignItems: 'center',
            gap: 72,
          }}
        >
          {/* Left Editorial Narrative */}
          <div style={{ position: 'relative', minHeight: 460 }}>
            <KineticTypography
              delay={18}
              style={{
                fontFamily: Fonts.sans,
                fontSize: 20,
                fontWeight: 800,
                letterSpacing: 3.4,
                color: Palette.brass,
                textTransform: 'uppercase',
                marginBottom: 28,
              }}
            >
              01 · THE PEOPLE WHO BUILD OUR WORLD
            </KineticTypography>

            {/* Beat 1 */}
            <div style={{ position: 'absolute', top: 64, left: 0, right: 0, opacity: beat1Opacity }}>
              <KineticTypography
                delay={35}
                style={{
                  fontFamily: Fonts.serif,
                  fontSize: 92,
                  lineHeight: 1.06,
                  fontWeight: 700,
                  color: Palette.ivory,
                  marginBottom: 32,
                }}
              >
                Every structure<br />has a <span style={{ color: Palette.brass }}>story.</span>
              </KineticTypography>

              <div
                style={{
                  width: interpolate(frame, [60, 120], [0, 120], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
                  height: 6,
                  backgroundColor: Palette.clay,
                  borderRadius: 3,
                  marginBottom: 30,
                }}
              />

              <KineticTypography
                delay={75}
                style={{
                  fontFamily: Fonts.sans,
                  fontSize: 32,
                  lineHeight: 1.45,
                  color: 'rgba(243, 239, 229, 0.88)',
                  maxWidth: 780,
                }}
              >
                Behind every home, road, bridge, and skyline across Maharashtra are the hands that raised it.
              </KineticTypography>
            </div>

            {/* Beat 2 */}
            <div style={{ position: 'absolute', top: 64, left: 0, right: 0, opacity: beat2Opacity }}>
              <KineticTypography
                delay={310}
                style={{
                  fontFamily: Fonts.serif,
                  fontSize: 82,
                  lineHeight: 1.08,
                  fontWeight: 700,
                  color: Palette.ivory,
                  marginBottom: 30,
                }}
              >
                The people who build<br />our cities deserve<br />
                <span style={{ color: Palette.brass }}>what they earned.</span>
              </KineticTypography>

              <KineticTypography
                delay={350}
                style={{
                  fontFamily: Fonts.deva,
                  fontSize: 36,
                  fontWeight: 700,
                  color: Palette.eucalyptus,
                }}
              >
                महाराष्ट्रातील बांधकाम कामगारांसाठी.
              </KineticTypography>
            </div>
          </div>

          {/* Right Framed Heritage Artwork */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              opacity: artOpacity,
              transform: `translateY(${interpolate(artEntrance, [0, 1], [48, 0])}px)`,
            }}
          >
            <div
              style={{
                width: 680,
                height: 760,
                backgroundColor: Palette.ivory,
                borderRadius: 36,
                padding: 20,
                border: `3.5px solid ${Palette.brass}`,
                overflow: 'hidden',
              }}
            >
              <Img
                src={staticFile('assets/maharashtra-community-arch.png')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: 22,
                  transform: `scale(${artScale})`,
                }}
              />
            </div>
          </div>
        </div>
      </HeritageCanvas>
    </div>
  );
};
