import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../src/theme/colors';
import { Typography } from '../src/theme/typography';
import { Spacing, Radius, Shadows } from '../src/theme/spacing';
import { Motion } from '../src/theme/motion';
import { useApp } from '../src/context/AppContext';
import { HeaderBar } from '../src/components/HeaderBar';
import { BottomNav } from '../src/components/BottomNav';
import { SchemeCard } from '../src/components/SchemeCard';
import { AnimatedPressable } from '../src/components/animations/AnimatedPressable';
import { AnimatedIllustration } from '../src/components/animations/AnimatedIllustration';
import { FadeInView } from '../src/components/animations/FadeInView';
import { AnimatedProgress } from '../src/components/animations/AnimatedProgress';
import { OfflineBanner } from '../src/components/common/OfflineBanner';
import { SectionHeader } from '../src/components/common/SectionHeader';
import { HaqButton } from '../src/components/common/HaqButton';
import { HeritageBackground } from '../src/components/heritage/HeritageBackground';
import { HeritageHeroCard } from '../src/components/heritage/HeritageHeroCard';
import { HeritageIllustrationBanner } from '../src/components/heritage/HeritageIllustrationBanner';
import { HeritageBand } from '../src/components/heritage/HeritageBand';
import { HaqAssets } from '../src/assets';
import { ChecklistOfflineService } from '../src/services/checklistCache';
import { ApiService } from '../src/services/api';

export default function HomeDashboardScreen() {
  const router = useRouter();
  const { sessionId, language, t, isBackendConnected, checkBackendHealth } = useApp();

  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [checklistProgress, setChecklistProgress] = useState<number>(0);
  const [totalDocs, setTotalDocs] = useState<number>(0);
  const [availableDocs, setAvailableDocs] = useState<number>(0);
  const [currentStageLabel, setCurrentStageLabel] = useState<string>('');
  const [whatToDoNext, setWhatToDoNext] = useState<string>('');

  useEffect(() => {
    loadDashboardData();
  }, [sessionId, language]);

  const loadDashboardData = async () => {
    try {
      const checklist = await ChecklistOfflineService.loadCachedChecklist(sessionId);
      setChecklistProgress(checklist.progressPercent || 0);
      setTotalDocs(checklist.items.length);
      const available = checklist.items.filter((i) => i.status === 'AVAILABLE').length;
      setAvailableDocs(available);

      const journey = await ApiService.getJourney(sessionId);
      if (journey) {
        const nextText =
          language === 'mr'
            ? journey.whatToDoNext.mr
            : language === 'hi'
            ? journey.whatToDoNext.hi
            : journey.whatToDoNext.en;
        setWhatToDoNext(nextText);

        const stageName =
          journey.currentStage === 'ELIGIBILITY_GUIDANCE'
            ? t('stage1')
            : journey.currentStage === 'DOCUMENT_PREPARATION'
            ? t('stage2')
            : journey.currentStage === 'PORTAL_HANDOFF'
            ? t('stage3')
            : journey.currentStage === 'SUBMITTED'
            ? t('stage4')
            : t('stage5');
        setCurrentStageLabel(stageName);
      }
    } catch {
      setWhatToDoNext(
        language === 'mr'
          ? 'कागदपत्र चेकलिस्टमध्ये तुमचे ९० दिवस कामाचे प्रमाणपत्र (फॉर्म-५) तयार करा.'
          : language === 'hi'
          ? 'दस्तावेज चेकलिस्ट में अपना ९० दिन कार्य प्रमाण पत्र (फॉर्म-५) तैयार करें।'
          : 'Prepare your 90-day work certificate (Form-V) in the Document Checklist.'
      );
      setCurrentStageLabel(t('stage2'));
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadDashboardData();
    setRefreshing(false);
  };

  const featuredServices = [
    {
      id: 'eligibility',
      index: '01',
      title: language === 'mr' ? 'पात्रता तपासा' : language === 'hi' ? 'पात्रता जांच' : 'Check Eligibility',
      desc: language === 'mr' ? 'वय १८-६० व ९० दिवस काम' : language === 'hi' ? 'आयु १८-६० व ९० दिन' : 'Age 18-60 & 90 days',
      icon: 'shield-checkmark-outline' as const,
      route: '/eligibility',
      accentColor: Colors.inkNavy,
      badge: undefined,
    },
    {
      id: 'form-v',
      index: '02',
      title: t('formVNavTitle'),
      desc: t('formVNavDesc'),
      icon: 'document-attach-outline' as const,
      route: '/form-v',
      accentColor: Colors.mutedSage,
      badge: language === 'mr' ? 'महत्त्वाचे' : language === 'hi' ? 'महत्वपूर्ण' : 'Essential',
    },
  ];

  const secondaryServices = [
    {
      id: 'documents',
      index: '03',
      title: language === 'mr' ? 'कागदपत्रे चेकलिस्ट' : language === 'hi' ? 'दस्तावेज चेकलिस्ट' : 'Document Checklist',
      desc: language === 'mr' ? 'आधार, फोटो, बँक पासबुक व फॉर्म-५ तयारी' : language === 'hi' ? 'आधार, फोटो, पासबुक व फॉर्म-५ तैयारी' : 'Aadhaar, photos, passbook & Form-V prep',
      icon: 'document-text-outline' as const,
      route: '/documents',
      accentColor: Colors.harvestSaffron,
    },
    {
      id: 'journey',
      index: '04',
      title: language === 'mr' ? 'नोंदणी प्रवास' : language === 'hi' ? 'पंजीकरण यात्रा' : 'Journey Tracker',
      desc: language === 'mr' ? 'पात्रतेपासून अधिकृत नोंदणीपर्यंतचा मार्ग' : language === 'hi' ? 'पात्रता से आधिकारिक पंजीकरण तक' : 'Guided steps from prep to official portal',
      icon: 'navigate-outline' as const,
      route: '/journey',
      accentColor: Colors.terracotta,
    },
  ];

  return (
    <HeritageBackground variant="heritage">
      <SafeAreaView style={styles.safeArea}>
        <HeaderBar />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
      >
        {/* Restrained Single-Line Editorial Offline Rail */}
        <OfflineBanner
          isConnected={isBackendConnected}
          language={language}
          onRetry={checkBackendHealth}
          context="dashboard"
        />

        {/* Forest Jade Textured Maharashtrian Heritage Masthead */}
        <FadeInView delay={0} playOnceKey="dashboard-hero">
          <HeritageHeroCard showPaithaniTrim showJaaliBackdrop style={styles.masthead}>
            <View style={styles.mastheadTopRow}>
              <Text style={styles.mastheadKicker}>MAHABOCW • MAHARASHTRA</Text>
              <View style={styles.sessionPill}>
                <View style={styles.sessionDot} />
                <Text style={styles.sessionPillText}>{t('activeSession')}</Text>
              </View>
            </View>

            <View style={styles.mastheadHeroRow}>
              <View style={styles.mastheadTextCol}>
                <Text style={styles.mastheadHeadline}>
                  {language === 'mr'
                    ? 'आपला हक्क,\nतुमचा साथी.'
                    : language === 'hi'
                    ? 'आपका हक,\nआपका साथी.'
                    : 'Benefits,\nUnlocked.'}
                </Text>

                <View style={styles.editorialRule} />

                <Text style={styles.mastheadSubcopy}>
                  {language === 'mr'
                    ? 'बांधकाम कामगार कल्याणकारी योजना, पात्रता आणि कागदपत्रांचे विश्वासार्ह मार्गदर्शन.'
                    : language === 'hi'
                    ? 'निर्माण श्रमिक कल्याणकारी योजनाओं, पात्रता और दस्तावेजों का विश्वसनीय मार्गदर्शन।'
                    : 'Clear, verified guidance on construction worker welfare schemes, eligibility & Form-V.'}
                </Text>
              </View>

              <AnimatedIllustration variant="entrance" delay={80} style={styles.heroArtworkFrame}>
                <Image
                  source={HaqAssets.illustrations.maharashtraCommunityArch}
                  style={styles.heroArtworkImage}
                  resizeMode="cover"
                  accessible
                  accessibilityLabel="Maharashtrian construction workers community illustration"
                />
              </AnimatedIllustration>
            </View>

            {/* Integrated Deep Forest Voice Companion Trigger */}
            <AnimatedPressable
              style={styles.voiceDock}
              onPress={() => router.push('/assistant')}
              haptic="medium"
              scaleTo={Motion.scale.pressButton}
              accessibilityRole="button"
              accessibilityLabel={t('dashboardVoicePrompt')}
            >
              <View style={styles.voiceOrbHalo}>
                <View style={styles.voiceOrbCore}>
                  <Ionicons name="mic" size={20} color={Colors.forestJade} />
                </View>
              </View>
              <View style={styles.voiceDockTextCol}>
                <Text style={styles.voiceDockTitle}>{t('dashboardVoicePrompt')}</Text>
                <Text style={styles.voiceDockSubtitle}>{t('dashboardVoiceSubtitle')}</Text>
              </View>
              <View style={styles.voiceDockArrow}>
                <Ionicons name="arrow-forward" size={16} color={Colors.naturalIvory} />
              </View>
            </AnimatedPressable>
          </HeritageHeroCard>
        </FadeInView>

        {/* Editorial Document Preparation Ledger */}
        <FadeInView delay={Motion.stagger.normal} playOnceKey="dashboard-ledger">
          <View style={styles.ledgerCard}>
            <View style={styles.ledgerHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.ledgerKicker}>{t('recentStatus')}</Text>
                <Text style={styles.ledgerStageTitle}>{currentStageLabel}</Text>
              </View>
              <View style={styles.ledgerMetricPill}>
                <Text style={styles.ledgerPercent}>{checklistProgress}%</Text>
                <Text style={styles.ledgerFraction}>
                  {availableDocs}/{totalDocs || 6}{' '}
                  {language === 'mr' ? 'तयार' : language === 'hi' ? 'तैयार' : 'ready'}
                </Text>
              </View>
            </View>

            <View style={styles.ledgerProgressWrap}>
              <AnimatedProgress
                progress={checklistProgress}
                height={7}
                fillColor={Colors.antiqueBrass}
                trackColor={Colors.warmLimestone}
                accessibilityLabel={t('recentStatus')}
              />
            </View>

            {whatToDoNext ? (
              <View style={styles.ledgerNextBox}>
                <Ionicons name="compass-outline" size={17} color={Colors.burntClay} style={{ marginTop: 2 }} />
                <Text style={styles.ledgerNextText}>{whatToDoNext}</Text>
              </View>
            ) : null}

            <View style={styles.ledgerFooterWrap}>
              <HaqButton
                label={t('proceedToChecklist')}
                variant="secondary"
                trailingIcon="arrow-forward"
                onPress={() => router.push('/documents')}
              />
            </View>
          </View>
        </FadeInView>

        {/* Asymmetric Swiss Bento — Quick Services */}
        <FadeInView delay={Motion.stagger.normal * 2} playOnceKey="dashboard-services">
          <SectionHeader
            eyebrow={language === 'mr' ? 'पुढील पाऊल' : language === 'hi' ? 'अगला कदम' : 'START HERE'}
            title={t('quickActions')}
          />

          {/* Row 1: Two Featured Editorial Cards (01 Eucalyptus & 02 Burnt Clay) */}
          <View style={styles.featuredRow}>
            {featuredServices.map((service) => {
              const isClayCard = service.id === 'form-v';
              return (
                <View key={service.id} style={styles.featuredCol}>
                  <AnimatedPressable
                    style={[
                      styles.featuredCard,
                      isClayCard ? styles.featuredCardClay : styles.featuredCardEucalyptus,
                    ]}
                    onPress={() => router.push(service.route as any)}
                    haptic="light"
                    accessibilityRole="button"
                    accessibilityLabel={service.title}
                  >
                    <View style={styles.featuredTop}>
                      <Text style={styles.indexNum}>{service.index}</Text>
                      {service.badge ? (
                        <View style={styles.essentialPill}>
                          <Text style={styles.essentialPillText}>{service.badge}</Text>
                        </View>
                      ) : (
                        <View style={[styles.iconChip, { backgroundColor: Colors.pureWhite }]}>
                          <Ionicons name={service.icon} size={18} color={Colors.forestJade} />
                        </View>
                      )}
                    </View>

                    {service.badge ? (
                      <View style={[styles.iconChip, { backgroundColor: Colors.pureWhite, marginBottom: Spacing.sm }]}>
                        <Ionicons name={service.icon} size={18} color={Colors.burntClay} />
                      </View>
                    ) : null}

                    <Text style={styles.featuredTitle}>{service.title}</Text>
                    <Text style={styles.featuredDesc} numberOfLines={2}>
                      {service.desc}
                    </Text>
                  </AnimatedPressable>
                </View>
              );
            })}
          </View>

          {/* Row 2: Two Sleek Horizontal Editorial List Rows (03 & 04) */}
          <View style={styles.listStack}>
            {secondaryServices.map((service) => (
              <AnimatedPressable
                key={service.id}
                style={styles.editorialRowCard}
                onPress={() => router.push(service.route as any)}
                haptic="light"
                accessibilityRole="button"
                accessibilityLabel={service.title}
              >
                <Text style={styles.rowIndexNum}>{service.index}</Text>
                <View style={[styles.rowIconBox, { backgroundColor: `${service.accentColor}16` }]}>
                  <Ionicons name={service.icon} size={20} color={service.accentColor} />
                </View>
                <View style={styles.rowTextCol}>
                  <Text style={styles.rowTitle}>{service.title}</Text>
                  <Text style={styles.rowDesc} numberOfLines={1}>
                    {service.desc}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={Colors.mutedText} />
              </AnimatedPressable>
            ))}
          </View>
        </FadeInView>

        {/* Major Welfare Schemes Dossier */}
        <FadeInView delay={Motion.stagger.normal * 3} playOnceKey="dashboard-schemes">
          <SectionHeader
            eyebrow="MAHABOCW"
            title={t('activeSchemes')}
            subtitle={
              language === 'mr'
                ? 'मंडळामार्फत मिळणारे प्रमुख वैधानिक लाभ'
                : language === 'hi'
                ? 'कल्याण मंडल द्वारा प्रमुख वैधानिक लाभ'
                : 'Core statutory benefits provided by MAHABOCW'
            }
          />

          <HeritageIllustrationBanner
            source={HaqAssets.illustrations.welfareSchemesEmblem}
            eyebrow={
              language === 'mr'
                ? 'महाराष्ट्र कल्याण मंडळ'
                : language === 'hi'
                ? 'महाराष्ट्र कल्याण मंडल'
                : 'MAHARASHTRA WELFARE BOARD'
            }
            title={
              language === 'mr'
                ? 'नोंदणी, शिक्षण व गृहनिर्माण सहाय्य'
                : language === 'hi'
                ? 'पंजीकरण, शिक्षा और आवास सहायता'
                : 'Registration, Education & Housing Support'
            }
            subtitle={
              language === 'mr'
                ? 'अधिकृत पात्रतेसाठी मंडळाची अंतिम पडताळणी आवश्यक आहे.'
                : language === 'hi'
                ? 'अंतिम पात्रता के लिए मंडल का आधिकारिक सत्यापन आवश्यक है।'
                : 'Preliminary guidance only — official eligibility is verified by MAHABOCW.'
            }
            imageHeight={92}
            layout="horizontal"
            tone="brass"
            accessibilityLabel="MAHABOCW welfare schemes emblem"
          />

          <SchemeCard
            id="scheme-nondani"
            title={t('schemeNondaniTitle')}
            description={
              language === 'mr'
                ? '१८ ते ६० वयोगटातील ९० दिवस काम केलेल्या कामगारांसाठी स्मार्ट कार्ड व नोंदणी.'
                : language === 'hi'
                ? '१८ से ६० आयु वर्ग में ९० दिन काम करने वाले श्रमिकों के लिए स्मार्ट कार्ड व पंजीयन।'
                : 'Smart registration card and welfare eligibility for workers completing 90 days work.'
            }
            benefitAmount={t('schemeNondaniBenefit')}
            categoryTag="REGISTRATION"
            eligibilityStatus="POTENTIALLY_ELIGIBLE"
            sourceId="MAHABOCW-SRC-REG-01"
            language={language}
            onPress={() => router.push('/eligibility')}
          />

          <SchemeCard
            id="scheme-awas"
            title={t('schemeAwasTitle')}
            description={
              language === 'mr'
                ? 'नोंदणीकृत बांधकाम कामगारांना स्वतःचे पक्के घर बांधण्यासाठी किंवा खरेदीसाठी आर्थिक अनुदान.'
                : language === 'hi'
                ? 'पंजीकृत श्रमिकों को अपना पक्का मकान बनाने अथवा खरीदने हेतु वित्तीय सहायता।'
                : 'Financial subsidy for registered construction workers to construct or purchase a permanent house.'
            }
            benefitAmount={t('schemeAwasBenefit')}
            categoryTag="HOUSING"
            eligibilityStatus="POTENTIALLY_ELIGIBLE"
            sourceId="MAHABOCW-SCH-AWAS"
            language={language}
            onPress={() => router.push('/assistant')}
          />

          <SchemeCard
            id="scheme-shikshan"
            title={t('schemeShikshanTitle')}
            description={
              language === 'mr'
                ? 'पहिली ते पदव्युत्तर शिक्षण घेणाऱ्या कामगारांच्या मुलांसाठी दरवर्षी थेट शिष्यवृत्ती.'
                : language === 'hi'
                ? 'कक्षा १ से उच्च शिक्षा प्राप्त करने वाले श्रमिक बच्चों हेतु प्रतिवर्ष छात्रवृत्ति।'
                : 'Annual educational financial grant deposited directly into children bank accounts from Class 1 to Higher Education.'
            }
            benefitAmount={t('schemeShikshanBenefit')}
            categoryTag="EDUCATION"
            eligibilityStatus="POTENTIALLY_ELIGIBLE"
            sourceId="MAHABOCW-SCH-EDU"
            language={language}
            onPress={() => router.push('/assistant')}
          />
        </FadeInView>

        {/* Restrained Contemporary Warli Craft Band + Editorial Colophon */}
        <HeritageBand variant="warli" height={18} rounded opacity={0.85} style={styles.colophonBand} />

        <View style={styles.colophon}>
          <View style={styles.colophonHeader}>
            <Ionicons name="shield-checkmark-outline" size={16} color={Colors.mutedSage} />
            <Text style={styles.colophonTitle}>
              {language === 'mr'
                ? 'अधिकृत व खाजगीपणाची हमी'
                : language === 'hi'
                ? 'आधिकारिक व गोपनीयता गारंटी'
                : 'Official Guidance • Privacy First'}
            </Text>
          </View>
          <Text style={styles.colophonDesc}>
            {language === 'mr'
              ? 'HAQ केवळ अचूक माहिती व कागदपत्रांसाठी सहाय्य करते. कोणतीही वैयक्तिक माहिती विकली किंवा सामायिक केली जात नाही.'
              : language === 'hi'
              ? 'HAQ केवल सही जानकारी व दस्तावेज तैयारी में मदद करता है। आपकी कोई भी निजी जानकारी साझा नहीं की जाती।'
              : 'HAQ provides preliminary guidance and document preparation only. No personal data is shared or sold.'}
          </Text>
        </View>
      </ScrollView>

      <BottomNav />
      </SafeAreaView>
    </HeritageBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    paddingHorizontal: Spacing.screenPadding,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xxxl,
  },

  // --- Forest Jade Textured Heritage Masthead ---
  masthead: {
    marginBottom: Spacing.lg,
  },
  mastheadTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  mastheadKicker: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.0,
    color: Colors.antiqueBrass,
    flexShrink: 0,
  },
  sessionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(243, 239, 229, 0.10)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.full,
    flexShrink: 1,
  },
  sessionDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.eucalyptus,
  },
  sessionPillText: {
    fontSize: 10,
    fontWeight: '600',
    color: 'rgba(243, 239, 229, 0.88)',
  },
  mastheadHeroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  mastheadTextCol: {
    flex: 1,
  },
  heroArtworkFrame: {
    width: 108,
    height: 122,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    backgroundColor: Colors.naturalIvory,
    borderWidth: 1.5,
    borderColor: 'rgba(196, 154, 90, 0.55)',
  },
  heroArtworkImage: {
    width: '100%',
    height: '100%',
  },
  mastheadHeadline: {
    ...Typography.editorialDisplay,
    fontSize: 30,
    lineHeight: 37,
    color: Colors.naturalIvory,
    marginBottom: Spacing.sm,
  },
  editorialRule: {
    width: 32,
    height: 3,
    borderRadius: 2,
    backgroundColor: Colors.antiqueBrass,
    marginBottom: Spacing.sm,
  },
  mastheadSubcopy: {
    ...Typography.bodySecondary,
    fontSize: 13,
    lineHeight: 19,
    color: 'rgba(243, 239, 229, 0.82)',
  },
  voiceDock: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.forestJadeDeep,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(196, 154, 90, 0.42)',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    gap: Spacing.md,
  },
  voiceOrbHalo: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(196, 154, 90, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  voiceOrbCore: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.antiqueBrass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  voiceDockTextCol: {
    flex: 1,
  },
  voiceDockTitle: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '700',
    color: Colors.naturalIvory,
  },
  voiceDockSubtitle: {
    fontSize: 12,
    lineHeight: 16,
    color: 'rgba(243, 239, 229, 0.72)',
    marginTop: 2,
  },
  voiceDockArrow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(243, 239, 229, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // --- Editorial Document Preparation Ledger (Antique Brass + Burnt Clay accents) ---
  ledgerCard: {
    backgroundColor: Colors.pureWhite,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.warmLimestone,
    borderTopWidth: 3.5,
    borderTopColor: Colors.antiqueBrass,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
  },
  ledgerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  ledgerKicker: {
    ...Typography.editorialKicker,
    color: Colors.burntClay,
    marginBottom: 4,
  },
  ledgerStageTitle: {
    ...Typography.sectionTitle,
    fontSize: 17,
    fontWeight: '700',
    color: Colors.forestJade,
  },
  ledgerMetricPill: {
    alignItems: 'flex-end',
    backgroundColor: Colors.surfaceBrass,
    borderWidth: 1,
    borderColor: Colors.saffronBorder,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
  },
  ledgerPercent: {
    ...Typography.tabularMetric,
    fontSize: 22,
    lineHeight: 26,
    color: Colors.antiqueBrassDark,
  },
  ledgerFraction: {
    ...Typography.meta,
    fontSize: 11,
    fontWeight: '600',
    color: Colors.charcoalMoss,
    marginTop: 1,
  },
  ledgerProgressWrap: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  ledgerNextBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    backgroundColor: Colors.surfaceWarm,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.borderClay,
  },
  ledgerNextText: {
    ...Typography.caption,
    fontSize: 12.5,
    lineHeight: 18,
    color: Colors.charcoalMoss,
    flex: 1,
  },
  ledgerFooterWrap: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },

  // --- Asymmetric Swiss Bento Quick Services ---
  featuredRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.sm + 2,
    marginBottom: Spacing.sm + 2,
  },
  featuredCol: {
    flex: 1,
  },
  featuredCard: {
    backgroundColor: Colors.pureWhite,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.stone,
    padding: Spacing.md + 2,
    minHeight: 148,
    justifyContent: 'space-between',
  },
  featuredCardEucalyptus: {
    backgroundColor: Colors.surfaceCool,
    borderColor: Colors.borderEucalyptus,
  },
  featuredCardClay: {
    backgroundColor: Colors.surfaceWarm,
    borderColor: Colors.borderClay,
  },
  featuredTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  indexNum: {
    ...Typography.indexNumber,
    color: Colors.mutedText,
  },
  essentialPill: {
    backgroundColor: Colors.terracottaSurface,
    borderWidth: 1,
    borderColor: Colors.terracottaBorder,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: Radius.xs,
  },
  essentialPillText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: Colors.terracotta,
  },
  iconChip: {
    width: 36,
    height: 36,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredTitle: {
    ...Typography.cardTitle,
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '700',
    color: Colors.inkNavy,
    marginBottom: 4,
  },
  featuredDesc: {
    ...Typography.caption,
    fontSize: 12,
    lineHeight: 17,
    color: Colors.secondaryText,
  },

  listStack: {
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  editorialRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.pureWhite,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.stone,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    gap: Spacing.sm + 2,
    minHeight: 68,
  },
  rowIndexNum: {
    ...Typography.indexNumber,
    width: 20,
  },
  rowIconBox: {
    width: 38,
    height: 38,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTextCol: {
    flex: 1,
  },
  rowTitle: {
    ...Typography.cardTitle,
    fontSize: 14.5,
    lineHeight: 20,
    fontWeight: '700',
    color: Colors.inkNavy,
  },
  rowDesc: {
    ...Typography.caption,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.secondaryText,
    marginTop: 2,
  },

  // --- Restrained Trust Colophon ---
  colophonBand: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  colophon: {
    marginTop: Spacing.xs,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.warmLimestone,
  },
  colophonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  colophonTitle: {
    ...Typography.badgeText,
    fontSize: 12,
    fontWeight: '700',
    color: Colors.inkNavy,
  },
  colophonDesc: {
    ...Typography.caption,
    fontSize: 12,
    lineHeight: 18,
    color: Colors.secondaryText,
  },
});
