/**
 * HAQ Central Static Asset Registry
 * Organic Modernism × Contemporary Maharashtrian Craft
 *
 * All assets are statically required so Metro/Expo bundles them locally
 * for 100% offline availability on low-end Android and iOS devices.
 */
export const HaqAssets = {
  brand: {
    logo: require('../../assets/brand/logo/haq-logo.png'),
  },

  illustrations: {
    workerHeroBlueprint: require('../../assets/illustrations/characters/worker-hero-blueprint.png'),
    workersCommunityTrio: require('../../assets/illustrations/onboarding/workers-community-trio.png'),
    maharashtraCommunityArch: require('../../assets/illustrations/dashboard/maharashtra-community-arch.png'),
    workerFamilyEducation: require('../../assets/illustrations/dashboard/worker-family-education.png'),
    welfareSchemesEmblem: require('../../assets/illustrations/dashboard/welfare-schemes-emblem.png'),
    voiceCompanionDialogue: require('../../assets/illustrations/voice/voice-companion-dialogue.png'),
    workerVerifiedDossier: require('../../assets/illustrations/documents/worker-verified-dossier.png'),
    warliDocumentFolder: require('../../assets/illustrations/documents/warli-document-folder.png'),
    workerMilestoneCelebration: require('../../assets/illustrations/success/worker-milestone-celebration.png'),
  },

  textures: {
    khadiIvory: require('../../assets/textures/khadi-paper/khadi-ivory-texture.png'),
    forestJade: require('../../assets/textures/basalt/forest-jade-texture.png'),
    burntClay: require('../../assets/textures/terracotta/burnt-clay-texture.png'),
  },

  patterns: {
    paithaniBorder: require('../../assets/patterns/paithani/paithani-peacock-border.png'),
    warliBand: require('../../assets/patterns/warli/warli-community-band.png'),
    jaaliLattice: require('../../assets/patterns/jaali/jaali-lattice-pattern.png'),
  },

  architecture: {
    wadaArch: require('../../assets/architecture/wada/wada-carved-arch.png'),
    deccanFortGateway: require('../../assets/architecture/fort/deccan-fort-gateway.png'),
  },
} as const;
