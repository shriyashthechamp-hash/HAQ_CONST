import React from 'react';
import { Composition } from 'remotion';
import { CHAPTERS, FILM_FPS, FILM_HEIGHT, FILM_WIDTH } from './theme';
import { HaqProductFilm } from './HaqProductFilm';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HaqProductFilm"
        component={HaqProductFilm}
        durationInFrames={CHAPTERS.totalFrames}
        fps={FILM_FPS}
        width={FILM_WIDTH}
        height={FILM_HEIGHT}
      />
    </>
  );
};
