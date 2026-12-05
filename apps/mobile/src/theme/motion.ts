/**
 * HAQ Signature Motion & Background Immersion Tokens
 * Organic Modernism × Contemporary Maharashtrian Craft
 *
 * Principles:
 * - Short, responsive, purposeful transitions (100–360ms).
 * - Refined spring physics without excessive bounce.
 * - Low-end Android friendly (native driver / GPU transform & opacity only).
 * - Always respects system Reduced Motion accessibility setting.
 */
export const Motion = {
  duration: {
    instant: 100,
    fast: 160,
    normal: 240,
    moderate: 320,
    emphasized: 360,
    exit: 180,
    slow: 450,
    pulse: 900,
  },

  stagger: {
    tight: 35,
    normal: 55,
    editorial: 75,
  },

  spring: {
    // Tactile press compression (buttons, cards)
    press: {
      damping: 20,
      stiffness: 320,
      mass: 0.8,
    },
    // Smooth editorial entrance / sheet snap
    gentle: {
      damping: 22,
      stiffness: 190,
      mass: 0.9,
    },
    // Snappy status badge / progress indicator
    snappy: {
      damping: 18,
      stiffness: 260,
      mass: 0.85,
    },
    // Restrained celebratory reveal for meaningful milestones
    celebration: {
      damping: 16,
      stiffness: 210,
      mass: 0.9,
    },
  },

  scale: {
    pressButton: 0.97,
    pressCard: 0.985,
    pressTab: 0.94,
    pressMic: 0.92,
    artworkReveal: 0.96,
  },

  opacity: {
    pressActive: 0.92,
  },

  translate: {
    entranceY: 12,
    sheetOffset: 24,
    screenSlideX: 18,
    idleFloatY: 3.5,
  },

  backgroundOpacity: {
    khadiTexture: 0.34,
    jaaliPattern: 0.06,
    wadaSilhouette: 0.08,
    warliFrieze: 0.11,
    darkBasalt: 0.22,
    darkJaali: 0.08,
    celebrationGlow: 0.14,
  },
};
