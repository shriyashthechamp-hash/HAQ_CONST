/**
 * HAQ Definitive Colour System — Earth & Elements
 * Organic Modernism × Contemporary Maharashtrian Craft
 * "Rooted in Heritage. Built for Today."
 *
 * Approved Canonical Palette:
 * - Forest Jade:    #173F38 (Primary brand identity, hero surfaces, active states)
 * - Natural Ivory:  #F3EFE5 (Main application Khadi-inspired canvas)
 * - Antique Brass:  #C49A5A (Premium selective accent & voice highlights)
 * - Burnt Clay:     #A9634E (Secondary warm accent & essential callouts)
 * - Eucalyptus:     #82958A (Supporting & reassuring positive states)
 * - Warm Limestone: #DCD8CC (Borders, dividers & neutral surfaces)
 * - Charcoal Moss:  #29332F (High-contrast primary typography)
 */
export const Colors = {
  // Definitive Earth & Elements Canonical Tokens
  forestJade: '#173F38',
  forestJadeDeep: '#0F2B26',
  forestJadeLight: '#23564D',
  naturalIvory: '#F3EFE5',
  antiqueBrass: '#C49A5A',
  antiqueBrassDark: '#8E6830',
  burntClay: '#A9634E',
  burntClayDeep: '#8C4C39',
  eucalyptus: '#82958A',
  eucalyptusDeep: '#3B584E',
  warmLimestone: '#DCD8CC',
  charcoalMoss: '#29332F',

  // Expressive Tinted Material Surfaces (prevents flat white-card monotony)
  surfaceWarm: '#F6ECE6',          // Subtle Burnt Clay terracotta wash
  surfaceCool: '#E9EFEA',          // Subtle Eucalyptus botanical wash
  surfaceBrass: '#F8F1E2',         // Subtle Antique Brass parchment wash
  surfaceLimestone: '#EAE5D9',     // Warm Limestone tactile card
  surfaceNeutral: '#FFFFFF',       // Crisp Editorial Paper

  // Semantic Brand & Interactive Roles
  brandPrimary: '#173F38',         // Forest Jade
  brandSecondary: '#A9634E',       // Burnt Clay
  brandAccent: '#C49A5A',          // Antique Brass
  brandSupport: '#82958A',         // Eucalyptus

  backgroundPrimary: '#F3EFE5',    // Natural Ivory
  borderNeutral: '#DCD8CC',        // Warm Limestone
  borderAccent: '#C49A5A',         // Antique Brass
  borderClay: 'rgba(169, 99, 78, 0.34)',
  borderEucalyptus: 'rgba(130, 149, 138, 0.42)',

  interactivePrimary: '#173F38',   // Forest Jade CTA
  interactiveSecondary: '#A9634E', // Burnt Clay supporting CTA
  interactiveAccent: '#C49A5A',    // Antique Brass highlight CTA
  interactiveSupport: '#82958A',   // Eucalyptus calm CTA
  interactiveDisabled: '#C9C4B8',  // Muted Limestone

  statusSuccess: '#25634E',        // Grounded Jade-Eucalyptus
  statusWarning: '#9A6E2A',        // Deep Antique Brass
  statusError: '#9F4736',          // Grounded Burnt Clay Red
  statusInfo: '#173F38',           // Forest Jade Info

  // Accessible Foreground-on-Surface Text Tokens (WCAG AA)
  textOnJade: '#F3EFE5',           // Natural Ivory on Forest Jade
  textOnClay: '#FAF7F2',           // Warm Ivory on Burnt Clay
  textOnBrass: '#29332F',          // Charcoal Moss on Antique Brass
  textOnEucalyptus: '#173F38',     // Forest Jade on Eucalyptus

  // Supporting Editorial Neutrals
  deepInk: '#0F2B26',
  subtleSurface: '#EAE4D7',
  warmBorder: '#CFC8B8',
  secondaryText: '#55615C',       // WCAG AA on Natural Ivory & White
  mutedText: '#76827C',

  // Semantic Core Roles
  primary: '#173F38',             // Forest Jade
  background: '#F3EFE5',          // Natural Ivory
  accent: '#C49A5A',              // Antique Brass
  secondary: '#55615C',           // Warm Muted Moss
  surface: '#FFFFFF',             // Crisp Editorial Paper
  border: '#DCD8CC',              // Warm Limestone
  success: '#25634E',             // Grounded Jade-Eucalyptus (WCAG AA)
  warning: '#9A6E2A',             // Deep Antique Brass
  error: '#9F4736',               // Grounded Burnt Clay Red

  // Semantic Surface Tints
  sageSurface: 'rgba(130, 149, 138, 0.14)',
  sageBorder: 'rgba(130, 149, 138, 0.34)',
  terracottaSurface: 'rgba(169, 99, 78, 0.11)',
  terracottaBorder: 'rgba(169, 99, 78, 0.28)',
  saffronSurface: 'rgba(196, 154, 90, 0.15)',
  saffronBorder: 'rgba(196, 154, 90, 0.36)',
  jadeSurface: 'rgba(23, 63, 56, 0.08)',
  jadeBorder: 'rgba(23, 63, 56, 0.20)',

  // Unified Cross-Screen Aliases (ensures every screen seamlessly inherits Earth & Elements)
  inkNavy: '#173F38',
  warmPaper: '#F3EFE5',
  harvestSaffron: '#C49A5A',
  terracotta: '#A9634E',
  mutedSage: '#82958A',
  stone: '#DCD8CC',

  primaryNavy: '#173F38',
  backgroundWarm: '#F3EFE5',
  cardSurface: '#FFFFFF',
  accentSaffron: '#C49A5A',
  accentSaffronDark: '#8E6830',

  midnightNavy: '#173F38',
  midnightNavyLight: '#23564D',
  warmIvory: '#F3EFE5',
  warmIvoryAlt: '#EAE4D7',
  saffronOrange: '#C49A5A',
  saffronOrangeLight: '#F9F3E6',
  saffronOrangeDark: '#8E6830',
  mutedSlate: '#55615C',
  softGrey: '#DCD8CC',
  pureWhite: '#FFFFFF',

  // Surfaces & Backgrounds
  backgroundSecondary: '#EAE4D7',
  surfaceElevated: '#FFFFFF',
  surfaceCard: '#FFFFFF',
  surfaceSubtle: '#EFEAE0',

  // Typography
  textPrimary: '#29332F',         // Charcoal Moss — crisp on Natural Ivory & White
  textSecondary: '#55615C',       // Muted Moss
  textMuted: '#76827C',           // Subtle captions
  textInverse: '#F3EFE5',         // Natural Ivory on Forest Jade surfaces
  textOnAccent: '#173F38',        // High-contrast Forest Jade on Antique Brass
  textAccent: '#8E6830',          // Accessible Antique Brass text on light surfaces

  // Borders & Dividers
  borderSubtle: '#E6E1D6',
  borderHighlight: '#C9C2B3',

  // Subtle Tints & Glows
  accentGlow: 'rgba(196, 154, 90, 0.20)',
  navyGlow: 'rgba(23, 63, 56, 0.09)',
  successSurface: 'rgba(130, 149, 138, 0.14)',
  successBorder: 'rgba(130, 149, 138, 0.34)',
  warningSurface: 'rgba(196, 154, 90, 0.14)',
  warningBorder: 'rgba(196, 154, 90, 0.34)',
  errorSurface: 'rgba(169, 99, 78, 0.12)',
  errorBorder: 'rgba(169, 99, 78, 0.32)',
  infoSurface: 'rgba(23, 63, 56, 0.07)',
  infoBorder: 'rgba(23, 63, 56, 0.18)',
  info: '#173F38',

  // Document status badges
  statusAvailable: '#25634E',
  statusNeedsVerification: '#9A6E2A',
  statusMissing: '#55615C',
  statusActionRequired: '#A9634E',

  // Legacy compatibility aliases
  primaryCobalt: '#173F38',
  primaryCobaltMuted: '#23564D',
  constructionOrange: '#C49A5A',
  constructionOrangeMuted: '#8E6830',
  constructionOrangeGlow: 'rgba(196, 154, 90, 0.20)',
};
