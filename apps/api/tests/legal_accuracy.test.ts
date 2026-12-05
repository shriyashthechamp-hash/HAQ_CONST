import { describe, it, expect, vi } from 'vitest';

// Initialize globalThis.expo for Node test environment
(globalThis as any).expo = {
  EventEmitter: class EventEmitter {
    addListener() { return { remove: () => {} }; }
    removeListeners() {}
    emit() {}
  },
  modules: {},
};

vi.mock('expo-modules-core', () => ({
  EventEmitter: class EventEmitter {
    addListener() { return { remove: () => {} }; }
    removeListeners() {}
    emit() {}
  },
  NativeModulesProxy: {},
  requireNativeModule: () => ({}),
  requireOptionalNativeModule: () => null,
  Platform: { OS: 'web' },
}));

vi.mock('expo-constants', () => ({
  default: {
    expoConfig: {
      hostUri: 'localhost:8081',
    },
  },
}));

vi.mock('expo-print', () => ({
  printAsync: vi.fn(async () => {}),
  printToFileAsync: vi.fn(async () => ({ uri: 'file:///tmp/mock-form-v.pdf' })),
}));

vi.mock('expo-sharing', () => ({
  isAvailableAsync: vi.fn(async () => true),
  shareAsync: vi.fn(async () => {}),
}));

vi.mock('react-native', () => ({
  Platform: {
    OS: 'web',
  },
}));

// Mock Prisma client for deterministic, hermetic testing of knowledge sources & assessments
vi.mock('../src/prisma', () => ({
  prisma: {
    knowledgeSource: {
      findUnique: vi.fn(async ({ where }: { where: { id: string } }) => {
        if (where.id === 'MAHABOCW-SRC-FORM-05') {
          return {
            id: 'MAHABOCW-SRC-FORM-05',
            title: 'MAHABOCW Form-V (Certificate of 90 Days Work)',
            url: 'https://mahabocw.in/en/download/',
            sourceType: 'OFFICIAL_FORM',
            checkedAt: new Date('2026-11-18T00:00:00Z'),
            version: '2024.1',
            reviewStatus: 'REVIEWED',
            excerpt:
              'Form-V (Prescribed under Rule 33(1) of Maharashtra BOCW Rules, 2007 read with Section 12(2) of the Act): Certificate of employment for 90 days in the preceding 12 months.',
            reviewerNotes: 'Statutory reference: Rule 33(1) of Maharashtra BOCW Rules 2007.',
          };
        }
        if (where.id === 'MAHABOCW-SCH-AWAS') {
          return {
            id: 'MAHABOCW-SCH-AWAS',
            title: 'Atal Bandhkam Kamgar Awas Yojana (Rural & Urban)',
            url: 'https://mahabocw.in/en/housing-schemes/',
            sourceType: 'GOVERNMENT_RESOLUTION',
            checkedAt: new Date('2026-11-18T00:00:00Z'),
            version: '2024.1',
            reviewStatus: 'REVIEWED',
            excerpt:
              'Atal Bandhkam Kamgar Awas Yojana: Financial subsidy of up to Rs. 2,00,000 for construction or purchase of a permanent house. Conditional on 1 year continuous active registration and PMAY convergence.',
            reviewerNotes: 'Government Resolution No. BCA-2018/C.R.108/Lab-7.',
          };
        }
        if (where.id === 'MAHABOCW-SCH-EDU') {
          return {
            id: 'MAHABOCW-SCH-EDU',
            title: 'MAHABOCW Kamgar Kalyan Educational Assistance & Scholarships',
            url: 'https://mahabocw.in/en/educational-schemes/',
            sourceType: 'GOVERNMENT_RESOLUTION',
            checkedAt: new Date('2026-11-18T00:00:00Z'),
            version: '2024.1',
            reviewStatus: 'REVIEWED',
            excerpt:
              'Educational assistance for children: Class 1-7: Rs. 2,500/yr up to Medical (MBBS/BDS): Rs. 1,00,000/yr. Requires active registration.',
            reviewerNotes: 'Direct benefit transfer (DBT).',
          };
        }
        if (where.id === 'MAHABOCW-SRC-REG-01') {
          return {
            id: 'MAHABOCW-SRC-REG-01',
            title: 'MAHABOCW Official Worker Registration Criteria',
            url: 'https://mahabocw.in/en/workers-registration/',
            sourceType: 'OFFICIAL_PORTAL',
            checkedAt: new Date('2026-11-18T00:00:00Z'),
            version: '2024.1',
            reviewStatus: 'REVIEWED',
            excerpt:
              'Section 12(1) of BOCW Act, 1996: age 18-60, 90 days work in preceding 12 months.',
            reviewerNotes: 'Verified against Section 12.',
          };
        }
        return null;
      }),
    },
    eligibilityAssessment: {
      create: vi.fn(async ({ data }: any) => ({
        id: 'mock-assessment-id-123',
        ...data,
        createdAt: new Date(),
      })),
    },
  },
}));

import { FormVGeneratorService, FormVParams } from '../../mobile/src/services/formVGenerator';
import { VoiceGuidanceService } from '../../mobile/src/services/voiceGuidance';
import { TRANSLATIONS } from '../../mobile/src/i18n/translations';
import { KnowledgeService } from '../src/services/knowledgeService';
import { EligibilityService } from '../src/services/eligibilityService';

describe('HAQ Government Welfare & Legal Accuracy Audit Suite (Sprint 3 Phase 2)', () => {
  const sampleParams: FormVParams = {
    workerName: 'Ramesh Maruti Jadhav',
    fatherOrHusbandName: 'Maruti Vithal Jadhav',
    age: 32,
    gender: 'MALE',
    address: 'Survey 44, Katraj-Kondhwa Road, Pune 411048',
    mobileNumber: '9876543210',
    aadhaarNumber: '123456789012',
    tradeType: 'Masonry (गवंडी काम)',
    siteNameAndLocation: 'Ganga Village Residency, Baner, Pune',
    workStartDate: '2023-11-01',
    workEndDate: '2024-03-15',
    daysWorked: 110,
    certifierName: 'Suresh Patil (Patil Infrastructure Pvt. Ltd.)',
    certifierDesignation: 'REGISTERED_CONTRACTOR',
    certifierRegistrationNumber: 'MH-PUN-CONTR-44910',
    issuePlace: 'Pune',
    issueDate: '2024-10-15',
    documentType: 'FORM_V_CERTIFICATE',
  };

  describe('1. Form-V Statutory Citation & Attestation Draft Safeguards', () => {
    it('Form-V correctly cites Rule 33(1) and Section 12(2) of BOCW Act, 1996', () => {
      const html = FormVGeneratorService.generateHtml(sampleParams);

      expect(html).toContain('महाराष्ट्र इमारत व इतर बांधकाम कामगार (रोजगार नियमन व सेवाशर्ती) नियम २००७, नियम ३३(१) आणि कायदा कलम १२(२) अन्वये');
      expect(html).not.toContain('२८२');
      expect(html).not.toContain('Rule 282');
    });

    it('Form-V is explicitly labeled as a draft for attestation, avoiding deceptive appearance of official certification', () => {
      const html = FormVGeneratorService.generateHtml(sampleParams);

      expect(html).toContain('९० दिवस कामाच्या प्रमाणपत्राचा मसुदा (नमुना ५ - स्वाक्षरी व प्रमाणिकरणासाठी)');
      expect(html).toContain('अधिकृत स्वाक्षरीसाठी मसुदा / DRAFT FOR OFFICIAL ATTESTATION');
      expect(html).toContain('या पत्रावर अधिकृत कंत्राटदार, ग्रामसेवक किंवा सक्षम प्राधिकाऱ्याची सही व शिक्का असल्याशिवाय हा अधिकृत पुरावा मानला जात नाही.');
    });
  });

  describe('2. Voice Guidance Disclaimers & Statutory Accuracy', () => {
    it('Audio script for ELIGIBILITY_ELIGIBLE presents preliminary assessment rather than unconditional approval', () => {
      const mrScript = VoiceGuidanceService.getScript('ELIGIBILITY_ELIGIBLE', 'mr');
      const hiScript = VoiceGuidanceService.getScript('ELIGIBILITY_ELIGIBLE', 'hi');
      const enScript = VoiceGuidanceService.getScript('ELIGIBILITY_ELIGIBLE', 'en');

      // Marathi checks
      expect(mrScript).toContain('प्राथमिकदृष्ट्या पात्र');
      expect(mrScript).toContain('अधिकृत नोंदणी व लाभ मंडळाकडून कागदपत्रे व ९० दिवसांच्या प्रमाणपत्राची पडताळणी झाल्यानंतरच मंजूर केले जातात');
      expect(mrScript).not.toContain('अभिनंदन! तुम्ही महाराष्ट्र इमारत व इतर बांधकाम कामगार मंडळासाठी पात्र आहात.');

      // Hindi checks
      expect(hiScript).toContain('प्रथम दृष्टया पात्र');
      expect(hiScript).toContain('अंतिम आधिकारिक पंजीकरण व लाभ मंडल द्वारा दस्तावेजों के सत्यापन के पश्चात ही स्वीकृत होते हैं');

      // English checks
      expect(enScript).toContain('preliminarily eligible');
      expect(enScript).toContain('Official registration and benefits are subject to document verification and approval by the Board');
    });

    it('Audio script for ELIGIBILITY_NOT_ELIGIBLE cites Rule 33(1) and does NOT cite Rule 282', () => {
      const enScript = VoiceGuidanceService.getScript('ELIGIBILITY_NOT_ELIGIBLE', 'en');

      expect(enScript).toContain('Rule 33(1) of Maharashtra BOCW Rules');
      expect(enScript).not.toContain('Rule 282');
    });
  });

  describe('3. Knowledge Base Source Citations & Trust Metadata', () => {
    it('Resolves Form-V citation with statutory provision metadata', async () => {
      const citation = await KnowledgeService.getCitation('MAHABOCW-SRC-FORM-05');

      expect(citation.sourceId).toBe('MAHABOCW-SRC-FORM-05');
      expect(citation.statutoryProvision).toContain('Rule 33(1)');
      expect(citation.statutoryProvision).toContain('Section 12(2)');
      expect(citation.authorityLevel).toBe('STATE_RULES');
      expect(citation.verifiedAt).toBeDefined();
    });

    it('Resolves Housing Scheme (MAHABOCW-SCH-AWAS) with conditional terms and official GR reference', async () => {
      const citation = await KnowledgeService.getCitation('MAHABOCW-SCH-AWAS');

      expect(citation.sourceId).toBe('MAHABOCW-SCH-AWAS');
      expect(citation.title).toContain('Atal Bandhkam Kamgar Awas Yojana');
      expect(citation.url).toBe('https://mahabocw.in/en/housing-schemes/');
      expect(citation.excerpt).toContain('2,00,000');
      expect(citation.excerpt).toContain('1 year continuous active registration');
      expect(citation.statutoryProvision).toContain('BCA-2018/C.R.108/Lab-7');
      expect(citation.authorityLevel).toBe('STATUTORY_BOARD');
    });

    it('Resolves Educational Scholarship (MAHABOCW-SCH-EDU) with scholarship ceiling up to ₹1,00,000', async () => {
      const citation = await KnowledgeService.getCitation('MAHABOCW-SCH-EDU');

      expect(citation.sourceId).toBe('MAHABOCW-SCH-EDU');
      expect(citation.title).toContain('Educational Assistance & Scholarships');
      expect(citation.url).toBe('https://mahabocw.in/en/educational-schemes/');
      expect(citation.excerpt).toContain('1,00,000');
      expect(citation.statutoryProvision).toBeDefined();
      expect(citation.authorityLevel).toBe('STATUTORY_BOARD');
    });

    it('Maps legacy alias MAHABOCW-REG-01 to canonical MAHABOCW-SRC-REG-01', async () => {
      const citation = await KnowledgeService.getCitation('MAHABOCW-REG-01');

      expect(citation.sourceId).toBe('MAHABOCW-SRC-REG-01');
      expect(citation.statutoryProvision).toContain('Section 12(1)');
    });
  });

  describe('4. Multilingual Welfare Claims Consistency', () => {
    it('Scholarship amounts are harmonized to up to ₹1,00,000 across all 3 languages', () => {
      expect(TRANSLATIONS.mr.schemeShikshanBenefit).toContain('₹१,००,०००');
      expect(TRANSLATIONS.hi.schemeShikshanBenefit).toContain('₹१,००,०००');
      expect(TRANSLATIONS.en.schemeShikshanBenefit).toContain('₹1,00,000');
    });

    it('Total scheme count reflects 30+ schemes in all 3 languages', () => {
      expect(TRANSLATIONS.mr.schemeNondaniBenefit).toContain('३० हून अधिक');
      expect(TRANSLATIONS.hi.schemeNondaniBenefit).toContain('३० से अधिक');
      expect(TRANSLATIONS.en.schemeNondaniBenefit).toContain('30+ Welfare Schemes');
    });

    it('Housing scheme copy clearly specifies conditional eligibility', () => {
      expect(TRANSLATIONS.mr.schemeAwasBenefit).toContain('अट: किमान १ वर्ष सक्रिय नोंदणी');
      expect(TRANSLATIONS.hi.schemeAwasBenefit).toContain('शर्त: न्यूनतम १ वर्ष का सक्रिय पंजीकरण');
      expect(TRANSLATIONS.en.schemeAwasBenefit).toContain('Subject to 1-yr active registration');
    });
  });

  describe('5. Eligibility Engine Disclaimer & Recommendation Safeguards', () => {
    it('Returns mandatory disclaimer in mr, hi, en clarifying preliminary advisory nature', async () => {
      const assessment = await EligibilityService.evaluateEligibility('session-test-audit-uuid', {
        age: 32,
        workedDaysLast12Months: 100,
        tradeType: 'Mason',
        isMaharashtraResident: true,
      });

      expect(assessment.disclaimer).toBeDefined();
      expect(assessment.disclaimer.mr).toContain('प्राथमिक मार्गदर्शन');
      expect(assessment.disclaimer.mr).toContain('कोणतीही अधिकृत सरकारी मंजुरी किंवा हमी नाही');
      expect(assessment.disclaimer.hi).toContain('प्रारंभिक मार्गदर्शन');
      expect(assessment.disclaimer.en).toContain('NOT an official government approval');
    });
  });
});
