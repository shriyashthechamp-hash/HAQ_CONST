import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { Palette } from '../theme';

interface ArchitecturalLineRevealProps {
  startFrame?: number;
  durationFrames?: number;
}

/**
 * Pure SVG Architectural Line-Trace Reveal (Huashu Art Motion technique).
 * Traces a rising construction crane, modern skyline, and traditional Deccan arch
 * emerging smoothly from Forest Jade darkness.
 */
export const ArchitecturalLineReveal: React.FC<ArchitecturalLineRevealProps> = ({
  startFrame = 0,
  durationFrames = 140,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const dash = (len: number, offsetFactor = 1) => ({
    strokeDasharray: len,
    strokeDashoffset: len * (1 - Math.min(1, progress * offsetFactor)),
  });

  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      fill="none"
      style={{ position: 'absolute', inset: 0, opacity: 0.55 }}
    >
      {/* Horizon Foundation Line */}
      <line
        x1="80"
        y1="880"
        x2="1840"
        y2="880"
        stroke={Palette.brass}
        strokeWidth="2.5"
        {...dash(1760, 1.3)}
      />

      {/* Rising Building Towers (Left & Center) */}
      <path
        d="M180 880 V520 H340 V880 M390 880 V380 H570 V880 M620 880 V470 H760 V880"
        stroke={Palette.ivory}
        strokeWidth="2"
        strokeOpacity="0.45"
        {...dash(2200, 1.1)}
      />

      {/* Construction Crane Silhouette */}
      <path
        d="M470 380 V210 H820 M470 250 L620 210 M470 210 L350 245 M760 210 V340"
        stroke={Palette.brass}
        strokeWidth="2.5"
        {...dash(1400, 1.0)}
      />

      {/* Traditional Maharashtrian Wada Arch Framing Right */}
      <path
        d="M1140 880 V360 Q1140 240 1290 220 Q1440 200 1440 150 Q1440 200 1590 220 Q1740 240 1740 360 V880"
        stroke={Palette.brass}
        strokeWidth="3"
        strokeOpacity="0.8"
        {...dash(2000, 0.95)}
      />

      {/* Inner Architectural Grid Hairlines */}
      <path
        d="M1180 880 V380 H1700 V880 M180 620 H340 M390 480 H570 M390 580 H570 M390 680 H570"
        stroke={Palette.eucalyptus}
        strokeWidth="1.5"
        strokeOpacity="0.35"
        {...dash(2400, 0.9)}
      />
    </svg>
  );
};
