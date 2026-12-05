import React from 'react';
import { Audio, Sequence, staticFile, useVideoConfig } from 'remotion';
import { CHAPTERS, LOGICAL_HEIGHT, LOGICAL_WIDTH, Palette } from './theme';
import { Chapter1People } from './scenes/Chapter1People';
import { Chapter2Problem } from './scenes/Chapter2Problem';
import { Chapter3Reveal } from './scenes/Chapter3Reveal';
import { Chapter4Product } from './scenes/Chapter4Product';
import { Chapter5Vision } from './scenes/Chapter5Vision';

/**
 * HAQ — Benefits, Unlocked | Master 5-Chapter Product Film Composition
 * Duration: 2:05 (3750 frames @ 30 FPS)
 * Supports 4K UHD (3840x2160), 1080p, and 720p seamlessly via responsive logical stage scaling.
 * Audio: Music + SFX stem mixed at -18 LUFS (zero AI narration; ready for future VO stem).
 */
export const HaqProductFilm: React.FC = () => {
  const { width } = useVideoConfig();
  const scaleFactor = width / LOGICAL_WIDTH;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: Palette.jade,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Master Audio: Energetic Uplifting D-Major Score + Shriyash Voiceover (Sidechain Ducked, -14 LUFS) */}
      <Audio src={staticFile('audio/master_mix_with_vo.mp3')} volume={1.0} />

      {/* Logical 1920x1080 Stage scaled natively to 4K (3840x2160) */}
      <div
        style={{
          width: LOGICAL_WIDTH,
          height: LOGICAL_HEIGHT,
          transformOrigin: 'top left',
          transform: `scale(${scaleFactor})`,
          position: 'relative',
        }}
      >
        <Sequence from={CHAPTERS.ch1Start} durationInFrames={CHAPTERS.ch1Duration}>
          <Chapter1People />
        </Sequence>

        <Sequence from={CHAPTERS.ch2Start} durationInFrames={CHAPTERS.ch2Duration}>
          <Chapter2Problem />
        </Sequence>

        <Sequence from={CHAPTERS.ch3Start} durationInFrames={CHAPTERS.ch3Duration}>
          <Chapter3Reveal />
        </Sequence>

        <Sequence from={CHAPTERS.ch4Start} durationInFrames={CHAPTERS.ch4Duration}>
          <Chapter4Product />
        </Sequence>

        <Sequence from={CHAPTERS.ch5Start} durationInFrames={CHAPTERS.ch5Duration}>
          <Chapter5Vision />
        </Sequence>
      </div>
    </div>
  );
};
