export const FILM_FPS = 30;
export const FILM_WIDTH = 3840;
export const FILM_HEIGHT = 2160;
export const LOGICAL_WIDTH = 1920;
export const LOGICAL_HEIGHT = 1080;

export const CHAPTERS = {
  ch1Start: 0,
  ch1Duration: 660,     // 0:00 - 0:22 (22s)
  ch2Start: 660,
  ch2Duration: 720,     // 0:22 - 0:46 (24s)
  ch3Start: 1380,
  ch3Duration: 600,     // 0:46 - 1:06 (20s)
  ch4Start: 1980,
  ch4Duration: 1170,    // 1:06 - 1:45 (39s)
  ch5Start: 3150,
  ch5Duration: 600,     // 1:45 - 2:05 (20s)
  totalFrames: 3750,    // 2:05 total
} as const;

export const Palette = {
  jade: '#173F38',
  jadeDeep: '#0F2B26',
  jadeLight: '#23564D',
  ivory: '#F3EFE5',
  ivorySoft: '#FAF7F2',
  brass: '#C49A5A',
  brassDark: '#8E6830',
  brassWash: '#F8F1E2',
  clay: '#A9634E',
  clayDeep: '#8C4C39',
  clayWash: '#F6ECE6',
  eucalyptus: '#82958A',
  eucalyptusDeep: '#3B584E',
  eucalyptusWash: '#E9EFEA',
  limestone: '#DCD8CC',
  moss: '#29332F',
  mossMuted: '#4A5651',
  white: '#FFFFFF',
} as const;

export const Fonts = {
  serif: '"Iowan Old Style", "Palatino Linotype", Georgia, serif',
  sans: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif',
  deva: '"Kohinoor Devanagari", "Devanagari Sangam MN", "Noto Sans Devanagari", sans-serif',
} as const;
