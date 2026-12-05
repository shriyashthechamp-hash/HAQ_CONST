import React from 'react';
import { Img, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Fonts, Palette } from '../theme';
import { HeritageCanvas } from '../components/HeritageCanvas';
import { DeviceShowcase } from '../components/DeviceShowcase';
import { KineticTypography } from '../components/KineticTypography';

interface BeatLayoutProps {
  kicker: string;
  title: string;
  subtitle: string;
  callouts: { tag: string; title: string; desc: string; border: string; bg: string }[];
  videoSrc?: string;
  imageSrc?: string;
  badgeText: string;
  badgeBg: string;
  badgeColor: string;
  artSrc?: string;
  durationFrames: number;
}

const ProductBeat: React.FC<BeatLayoutProps> = ({
  kicker,
  title,
  subtitle,
  callouts,
  videoSrc,
  imageSrc,
  badgeText,
  badgeBg,
  badgeColor,
  artSrc,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [durationFrames - 20, durationFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ opacity: fadeIn * fadeOut, width: '100%', height: '100%' }}>
      <HeritageCanvas variant="ivory">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '760px 1fr',
            height: '100%',
          }}
        >
          {/* Left Dark Forest Jade 3D Device Stage */}
          <div
            style={{
              backgroundColor: Palette.jade,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `url(${staticFile('assets/jaali-lattice-pattern.png')})`,
                backgroundRepeat: 'repeat',
                backgroundSize: '420px auto',
                opacity: 0.075,
              }}
            />
            <DeviceShowcase
              videoSrc={videoSrc}
              imageSrc={imageSrc}
              borderColor={badgeBg}
              badgeText={badgeText}
              badgeBg={badgeBg}
              badgeColor={badgeColor}
              rotateYFrom={-10}
              rotateYTo={-2}
            />
          </div>

          {/* Right Editorial Explanation */}
          <div
            style={{
              padding: '74px 86px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <KineticTypography
                delay={6}
                style={{
                  fontFamily: Fonts.sans,
                  fontSize: 20,
                  fontWeight: 800,
                  letterSpacing: 2.8,
                  color: Palette.clay,
                  marginBottom: 14,
                }}
              >
                {kicker}
              </KineticTypography>

              <KineticTypography
                delay={16}
                style={{
                  fontFamily: Fonts.serif,
                  fontSize: 64,
                  lineHeight: 1.08,
                  fontWeight: 700,
                  color: Palette.jade,
                  marginBottom: 18,
                }}
              >
                {title}
              </KineticTypography>

              <KineticTypography
                delay={28}
                style={{
                  fontFamily: Fonts.sans,
                  fontSize: 26,
                  lineHeight: 1.42,
                  color: Palette.mossMuted,
                  maxWidth: 920,
                }}
              >
                {subtitle}
              </KineticTypography>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {callouts.map((c, idx) => {
                const delay = 40 + idx * 18;
                const op = interpolate(frame, [delay, delay + 18], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                const x = interpolate(frame, [delay, delay + 18], [32, 0], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                return (
                  <div
                    key={c.title}
                    style={{
                      opacity: op,
                      transform: `translateX(${x}px)`,
                      backgroundColor: c.bg,
                      border: `1.5px solid ${Palette.limestone}`,
                      borderLeft: `7px solid ${c.border}`,
                      borderRadius: 22,
                      padding: '22px 26px',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: Fonts.sans,
                        fontSize: 15,
                        fontWeight: 800,
                        letterSpacing: 1.6,
                        color: c.border,
                        textTransform: 'uppercase',
                        marginBottom: 6,
                      }}
                    >
                      {c.tag}
                    </div>
                    <div
                      style={{
                        fontFamily: Fonts.sans,
                        fontSize: 27,
                        fontWeight: 800,
                        color: Palette.jade,
                        marginBottom: 6,
                      }}
                    >
                      {c.title}
                    </div>
                    <div
                      style={{
                        fontFamily: Fonts.sans,
                        fontSize: 22,
                        lineHeight: 1.38,
                        color: Palette.moss,
                      }}
                    >
                      {c.desc}
                    </div>
                  </div>
                );
              })}
            </div>

            {artSrc && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <div
                  style={{
                    width: 82,
                    height: 82,
                    borderRadius: 18,
                    backgroundColor: Palette.white,
                    border: `1.5px solid ${Palette.limestone}`,
                    padding: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Img src={staticFile(artSrc)} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                </div>
                <div style={{ fontFamily: Fonts.sans, fontSize: 19, fontWeight: 700, color: Palette.mossMuted }}>
                  HAQ guides, explains, and tracks — it never submits applications or guarantees official approval.
                </div>
              </div>
            )}
          </div>
        </div>
      </HeritageCanvas>
    </div>
  );
};

/**
 * CHAPTER 04 — THE REAL PRODUCT EXPERIENCE (1:06 – 1:45, 1170 frames)
 * Showcases genuine live iOS Simulator video recording + real Marathi & English screens.
 */
export const Chapter4Product: React.FC = () => {
  return (
    <div style={{ width: 1920, height: 1080, position: 'relative' }}>
      {/* Beat 1: Live iOS Simulator Recording of Dashboard (0 - 330f, 11s) */}
      <Sequence from={0} durationInFrames={330}>
        <ProductBeat
          durationFrames={330}
          kicker="04 · THE REAL PRODUCT EXPERIENCE"
          title="Designed around the worker, not the paperwork."
          subtitle="Genuine live capture from the HAQ mobile app — tactile Khadi surfaces, instant trilingual switching, and voice-first navigation."
          imageSrc="screens/dashboard_ios.png"
          badgeText="● LIVE iOS SIMULATOR CAPTURE"
          badgeBg={Palette.brass}
          badgeColor={Palette.moss}
          artSrc="assets/welfare-schemes-emblem.png"
          callouts={[
            {
              tag: 'EARTH & ELEMENTS CRAFT UI',
              title: 'Warm, Dignified Maharashtrian Identity',
              desc: 'Forest Jade, Natural Ivory, Antique Brass & Burnt Clay with 48dp accessible touch targets.',
              border: Palette.jade,
              bg: Palette.eucalyptusWash,
            },
            {
              tag: 'VOICE-FIRST ENTRY',
              title: 'Instant Marathi, Hindi & English Access',
              desc: 'Tap the central Voice Orb to ask about schemes, Form-V, or eligibility in your own language.',
              border: Palette.clay,
              bg: Palette.clayWash,
            },
          ]}
        />
      </Sequence>

      {/* Beat 2: Eligibility & Voice Companion (330 - 610f, 9.3s) */}
      <Sequence from={330} durationInFrames={280}>
        <ProductBeat
          durationFrames={280}
          kicker="04 · PRELIMINARY ELIGIBILITY & VOICE STUDIO"
          title="Clear statutory checks in Marathi, Hindi & English."
          subtitle="Deterministic Rule 33(1) screening paired with Sarvam AI speech-to-text, audio playback, and critical-number confirmation."
          imageSrc="screens/eligibility.png"
          badgeText="● LIVE APP SCREEN · ELIGIBILITY (मराठी)"
          badgeBg={Palette.clay}
          badgeColor={Palette.ivorySoft}
          artSrc="assets/voice-companion-dialogue.png"
          callouts={[
            {
              tag: 'DETERMINISTIC RULE 33(1) ENGINE',
              title: '4-Step Preliminary Eligibility Check',
              desc: 'Checks age (18–60), 90-day construction work threshold, trade & residence with statutory source IDs.',
              border: Palette.clay,
              bg: Palette.clayWash,
            },
            {
              tag: 'BUILT-IN VOICE SAFEGUARDS',
              title: 'Confirm Spoken Numbers Before Sending',
              desc: 'Highlights spoken ages, workdays, and rupee amounts so workers verify accuracy first.',
              border: Palette.brassDark,
              bg: Palette.brassWash,
            },
          ]}
        />
      </Sequence>

      {/* Beat 3: Offline Document Dossier & Form-V (610 - 890f, 9.3s) */}
      <Sequence from={610} durationInFrames={280}>
        <ProductBeat
          durationFrames={280}
          kicker="04 · OFFLINE DOCUMENT DOSSIER & FORM-V"
          title="Every required proof organised — even offline."
          subtitle="Built for unreliable job-site networks: locally cached checklists and printable Draft Form-V certificates ready for attestation."
          imageSrc="screens/documents.png"
          badgeText="● LIVE APP SCREEN · DOCUMENTS (मराठी)"
          badgeBg={Palette.eucalyptus}
          badgeColor={Palette.jadeDeep}
          artSrc="assets/warli-document-folder.png"
          callouts={[
            {
              tag: 'ASYNCSTORAGE OFFLINE-FIRST',
              title: 'Personalised Document Checklist',
              desc: 'Tracks Aadhaar, bank DBT passbook, photos, residence proof & 90-day work proof locally on-device.',
              border: Palette.eucalyptusDeep,
              bg: Palette.eucalyptusWash,
            },
            {
              tag: 'RULE 33(1) · SECTION 12(2)',
              title: 'Draft Form-V PDF & Contractor Letter',
              desc: 'Generates print-ready draft certificates watermarked for contractor, Gramsevak, or municipal stamp.',
              border: Palette.clay,
              bg: Palette.clayWash,
            },
          ]}
        />
      </Sequence>

      {/* Beat 4: 5-Stage Guided Journey (890 - 1170f, 9.3s) */}
      <Sequence from={890} durationInFrames={280}>
        <ProductBeat
          durationFrames={280}
          kicker="04 · FIVE-STAGE REGISTRATION JOURNEY"
          title="Clear visibility from preparation to official filing."
          subtitle="Step-by-step progress tracking with direct mahabocw.in and Aaple Sarkar Kendra handoff — gated on real acknowledgment slips."
          imageSrc="screens/journey.png"
          badgeText="● LIVE APP SCREEN · JOURNEY (मराठी)"
          badgeBg={Palette.brass}
          badgeColor={Palette.moss}
          artSrc="assets/deccan-fort-gateway.png"
          callouts={[
            {
              tag: 'ANTI-FRAUD SUBMISSION GATING',
              title: 'Verified Receipt Token Required',
              desc: 'Prevents false "Submitted" states until the worker records an official acknowledgment or CSC receipt.',
              border: Palette.jade,
              bg: Palette.eucalyptusWash,
            },
            {
              tag: 'HONEST PORTAL HANDOFF',
              title: 'Prepared Worker, Official Portal',
              desc: 'Workers arrive at mahabocw.in or Aaple Sarkar Kendra with every document verified and ready.',
              border: Palette.brassDark,
              bg: Palette.brassWash,
            },
          ]}
        />
      </Sequence>
    </div>
  );
};
