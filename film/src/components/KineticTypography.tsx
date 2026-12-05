import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface KineticTypographyProps {
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
  direction?: 'up' | 'down' | 'none';
}

/**
 * Editorial Masked Reveal Typography (HyperFrames / Huashu inspired).
 * Crisp upward glide with restrained spring deceleration and zero overshoot jitter.
 */
export const KineticTypography: React.FC<KineticTypographyProps> = ({
  children,
  delay = 0,
  style,
  direction = 'up',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - delay);

  const progress = spring({
    frame: localFrame,
    fps,
    config: { damping: 22, stiffness: 120, mass: 0.9 },
  });

  const opacity = interpolate(localFrame, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const shift =
    direction === 'up'
      ? interpolate(progress, [0, 1], [36, 0])
      : direction === 'down'
      ? interpolate(progress, [0, 1], [-28, 0])
      : 0;

  return (
    <div style={{ overflow: 'hidden' }}>
      <div
        style={{
          opacity,
          transform: `translateY(${shift}px)`,
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  );
};
