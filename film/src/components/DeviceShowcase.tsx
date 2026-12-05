import React from 'react';
import { Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Palette } from '../theme';

interface DeviceShowcaseProps {
  videoSrc?: string;
  imageSrc?: string;
  borderColor?: string;
  width?: number;
  height?: number;
  rotateYFrom?: number;
  rotateYTo?: number;
  delay?: number;
  badgeText?: string;
  badgeBg?: string;
  badgeColor?: string;
}

/**
 * 3D Perspective Smartphone Stage for Genuine HAQ App Recordings & Screens.
 * Uses GPU-composited CSS 3D perspective for ultra-crisp 4K rendering.
 */
export const DeviceShowcase: React.FC<DeviceShowcaseProps> = ({
  videoSrc,
  imageSrc,
  borderColor = Palette.brass,
  width = 410,
  height = 860,
  rotateYFrom = -14,
  rotateYTo = -4,
  delay = 0,
  badgeText,
  badgeBg = Palette.brass,
  badgeColor = Palette.moss,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - delay);

  const entrance = spring({
    frame: local,
    fps,
    config: { damping: 20, stiffness: 90, mass: 1 },
  });

  const rotateY = interpolate(local, [0, 300], [rotateYFrom, rotateYTo], {
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(entrance, [0, 1], [60, 0]);
  const scale = interpolate(entrance, [0, 1], [0.92, 1]);
  const opacity = interpolate(local, [0, 18], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        perspective: 1800,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        opacity,
      }}
    >
      <div
        style={{
          width,
          height,
          backgroundColor: '#131817',
          borderRadius: 52,
          padding: 13,
          border: `4px solid ${borderColor}`,
          boxShadow: '0 36px 80px rgba(0, 0, 0, 0.48)',
          transform: `translateY(${translateY}px) scale(${scale}) rotateY(${rotateY}deg)`,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 40,
            overflow: 'hidden',
            backgroundColor: Palette.ivory,
          }}
        >
          {videoSrc ? (
            <OffthreadVideo
              src={staticFile(videoSrc)}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : imageSrc ? (
            <Img
              src={staticFile(imageSrc)}
              style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'top center', backgroundColor: Palette.ivory }}
            />
          ) : null}
        </div>
      </div>

      {badgeText && (
        <div
          style={{
            marginTop: 22,
            padding: '8px 22px',
            borderRadius: 999,
            backgroundColor: badgeBg,
            color: badgeColor,
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
          }}
        >
          {badgeText}
        </div>
      )}
    </div>
  );
};
