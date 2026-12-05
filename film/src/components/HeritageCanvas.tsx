import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Palette } from '../theme';

interface HeritageCanvasProps {
  variant: 'dark' | 'ivory';
  showWada?: boolean;
  children: React.ReactNode;
}

/**
 * Atmospheric Film Backdrop with subtle Ken Burns camera drift.
 */
export const HeritageCanvas: React.FC<HeritageCanvasProps> = ({
  variant,
  showWada = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const driftScale = interpolate(frame, [0, 900], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });
  const driftX = interpolate(frame, [0, 900], [0, -18], {
    extrapolateRight: 'clamp',
  });

  const isDark = variant === 'dark';

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: isDark ? Palette.jade : Palette.ivory,
      }}
    >
      {/* Tactile Material Texture */}
      <Img
        src={staticFile(isDark ? 'assets/forest-jade-texture.png' : 'assets/khadi-ivory-texture.png')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: isDark ? 0.24 : 0.36,
          transform: `scale(${driftScale}) translateX(${driftX}px)`,
        }}
      />

      {/* Subtle Seamless Jaali Pattern */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${staticFile('assets/jaali-lattice-pattern.png')})`,
          backgroundRepeat: 'repeat',
          backgroundSize: '460px auto',
          opacity: isDark ? 0.065 : 0.045,
          transform: `translateX(${driftX * 0.6}px)`,
        }}
      />

      {showWada && (
        <Img
          src={staticFile('assets/wada-carved-arch.png')}
          style={{
            position: 'absolute',
            left: -40,
            bottom: 0,
            width: 420,
            height: 480,
            objectFit: 'contain',
            opacity: isDark ? 0.09 : 0.08,
          }}
        />
      )}

      {/* Soft Radial Vignette for Cinematic Depth */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: isDark
            ? 'radial-gradient(circle at 50% 45%, transparent 45%, rgba(10, 26, 23, 0.55) 100%)'
            : 'radial-gradient(circle at 50% 45%, transparent 55%, rgba(169, 99, 78, 0.08) 100%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 2, width: '100%', height: '100%' }}>
        {children}
      </div>
    </div>
  );
};
