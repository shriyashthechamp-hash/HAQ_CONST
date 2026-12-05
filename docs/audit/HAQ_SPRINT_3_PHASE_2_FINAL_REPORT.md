# HAQ SPRINT 3 — PHASE 2 FINAL REPORT
# GOVERNMENT SCHEME DATA & LEGAL ACCURACY AUDIT

**Product:** HAQ — Benefits, Unlocked (आपला हक्क, तुमचा साथी)  
**Team:** The Underdocs  
**Milestone:** HAQ Android Release Candidate 1.0.0  
**Branch:** `feature/haq-3-android-release`  
**Audit Completed:** November 18, 2026  
**Auditor Roles:** Government Benefits Domain Researcher, Legal-Information Verification Engineer, AI Safety Engineer, Senior Full-Stack Developer  
**Status:** **AUDITED, CORRECTED & COMPREHENSIVELY VERIFIED**

---

## 1. EXECUTIVE SUMMARY & AUDIT MANDATE

HAQ is an AI-powered multilingual welfare benefits assistant for construction workers in Maharashtra, India. The application targets blue-collar workers with varying levels of literacy and digital access.

Because the system assists workers in obtaining statutory government benefits under the **Maharashtra Building and Other Construction Workers Welfare Board (MAHABOCW)**, false representations, inaccurate legal citations, or unqualified promises of government grants pose severe risks:
1. **Legal & Regulatory Risk:** Misrepresenting statutory rules (e.g., claiming non-existent rules) creates liability under administrative law.
2. **Deceptive Document Presentation:** Presenting uncertified, app-generated PDFs as "Official Certificates" risks fraud allegations or document rejection at citizen service centers (Aaple Sarkar / CSC).
3. **Harm to Vulnerable Beneficiaries:** Overpromising unconditional grants (e.g., promising ₹2,00,000 housing grants without explaining conditions like 1-year active registration) leads to worker disillusionment, wasted time, and travel expenses.

During Sprint 3 Phase 2, a comprehensive audit was executed across the entire repository (`apps/mobile`, `apps/api`, `packages/shared`, `docs/`, and AI prompt chains). All 14 statutory and scheme claims were inventoried, cross-referenced against authoritative sources, and reconciled.

### Key Audit Highlights:
- **14 Claims Inventoried:** 14 factual government claims categorized (CLM-001 through CLM-014).
- **Critical Discrepancies Rectified:** 3 Critical risks, 2 High risks, 2 Medium risks successfully eliminated.
- **Statutory Provision Restored:** Erroneous citation `"Rule 282"` eradicated from 100% of application code, replaced by **Rule 33(1)** of Maharashtra BOCW Rules, 2007 read with **Section 12(2)** of the BOCW Act, 1996.
- **Deceptive Document Classification Removed:** App-generated Form-V PDF explicitly re-designated as a **Draft for Attestation** (*प्रमाणपत्राचा मसुदा*), preventing misrepresentation as a pre-attested official certificate.
- **Preliminary Eligibility Safeguards Enforced:** Unqualified voice affirmation (`"तुम्ही पात्र आहात"`) replaced with statutory preliminary advice clarifying that official approval is subject to Board verification.
- **Verification & Testing:** 12 dedicated legal accuracy tests implemented; 56/56 total automated unit/integration tests passing; zero TypeScript compilation errors.

---

## 2. INVENTORIED CLAIMS & VERIFICATION REGISTER

| Claim ID | Domain / Scope | Initial State in Codebase | Authoritative Source & Grounding | Audit Status | Action Executed |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CLM-001** | Age Limit | 18 to 60 years | Sec 12(1), BOCW Act 1996; Rule 33, MH BOCW Rules 2007 | **VERIFIED** | Retained. Fully compliant. |
| **CLM-002** | Work Criterion | 90 days in last 12 months | Sec 12(1), BOCW Act 1996; Rule 33(1), MH BOCW Rules 2007 | **VERIFIED** | Retained. Fully compliant. |
| **CLM-003** | Form-V Rule Reference | Citing "Rule 282" | Maharashtra BOCW Rules 2007, Rule 33(1) & Act Sec 12(2) | **RECTIFIED (CRITICAL)** | Replaced all instances with Rule 33(1) & Sec 12(2). |
| **CLM-004** | Form-V Classification | "९० दिवस काम केल्याचे अधिकृत प्रमाणपत्र" | MH BOCW Rules 2007, Rule 33(1) (Requires official attestation) | **RECTIFIED (CRITICAL)** | Changed to "९० दिवस कामाच्या प्रमाणपत्राचा मसुदा (नमुना ५ - स्वाक्षरीसाठी)". |
| **CLM-005** | Eligibility Voice Script | "अभिनंदन! तुम्ही मंडळासाठी पात्र आहात." | Sec 12(2) & 12(3), BOCW Act 1996 (Board sole approving authority) | **RECTIFIED (CRITICAL)** | Added explicit preliminary advisory disclaimer in MR, HI, EN. |
| **CLM-006** | Total Scheme Count | "२८ हून अधिक कल्याणकारी योजना" | MAHABOCW Official Portal (32+ active schemes) | **RECTIFIED (LOW)** | Harmonized to "३० हून अधिक कल्याणकारी योजना" (30+ Schemes). |
| **CLM-007** | Housing Grant | "₹२,००,००० थेट गृहनिर्माण अनुदान" | GR No. BCA-2018/C.R.108/Lab-7 (Atal Bandhkam Kamgar Awas Yojana) | **RECTIFIED (MEDIUM)** | Added mandatory conditions (1-yr active registration, kutcha house, PMAY). |
| **CLM-008** | Education Scholarship | Mobile quoted "₹२,५०० ते ₹५०,०००" | MAHABOCW Kamgar Kalyan Scholarship Scale (Class 1 to MBBS) | **RECTIFIED (HIGH)** | Harmonized to "₹२,५०० ते ₹१,००,०००" across all languages. |
| **CLM-009** | Scheme Citations in DB | Missing `MAHABOCW-SCH-AWAS` & `MAHABOCW-SCH-EDU` | MAHABOCW Official Portal & Resolutions | **RECTIFIED (HIGH)** | Seeded sources and enhanced KnowledgeService fallback resolution. |
| **CLM-010** | Statewide Helpline | 1800-889-2816 / 022-26573832 | MAHABOCW Official Portal Contact Directory | **VERIFIED** | Retained; added operational hours (10:00 AM - 6:00 PM). |
| **CLM-011** | Pune Labour Office | PMT Building, 4th Floor, Swargate, Pune - 411042 | Office of Deputy Commissioner of Labour, Pune Division | **VERIFIED** | Retained. Validated physical address. |
| **CLM-012** | Registration Fees | ₹25 Registration + ₹12/yr Subscription | MH BOCW Rules 2007, Rule 34 (Fees) & Rule 36 (Subscription) | **VERIFIED** | Retained in knowledge base. Fully grounded. |
| **CLM-013** | Authorized Certifiers | Contractor, Gramsevak, Municipal Officer, Union | MAHABOCW Official Registration Guidelines | **VERIFIED** | Retained all 4 certifier classifications. |
| **CLM-014** | Interstate Workers | Site work in Maharashtra >= 90 days | Sec 12, BOCW Act 1996 (Subject to non-duplication) | **VERIFIED** | Grounded in Section 12. |

---

## 3. DETAILED BREAKDOWN OF REMEDIATED RISKS

### Remediation 1: Statutory Citation Rectification (CLM-003)
- **The Issue:** The codebase and generated Form-V PDFs previously cited `"महाराष्ट्र इमारत व इतर बांधकाम कामगार नियम २००७, नियम २८२ / Rule 282"`. Rule 282 in the model/treasury context governs fund disbursement accounts, not beneficiary worker registration.
- **The Statutory Truth:** Under the **Maharashtra Building and Other Construction Workers (Regulation of Employment and Conditions of Service) Rules, 2007**, worker registration and Form-V application are prescribed under **Rule 33(1)** (*"Every building worker who has completed eighteen years of age... shall be registered as a beneficiary under the Act on an application made in Form V to the Board"*), made pursuant to **Section 12(2)** of the Central Act 27 of 1996.
- **Remediation Applied:**
  - `apps/mobile/src/services/formVGenerator.ts`: Corrected citation header to `"महाराष्ट्र इमारत व इतर बांधकाम कामगार (रोजगार नियमन व सेवाशर्ती) नियम २००७, नियम ३३(१) आणि कायदा कलम १२(२) अन्वये"`.
  - `apps/mobile/app/form-v.tsx`: Provenance banner and preview subheader updated to `[ नियम ३३(१) व कलम १२(२) पहा / See Rule 33(1) & Sec 12(2) ]`.
  - `apps/mobile/app/eligibility.tsx`: Incomplete work explanation updated to Rule 33(1).
  - `apps/mobile/src/services/voiceGuidance.ts`: English and Marathi audio scripts updated to Rule 33(1).
  - `apps/api/prisma/seed.ts` & `knowledgeService.ts`: Form-V source metadata updated to Rule 33(1).

### Remediation 2: Deceptive Document Classification Eliminated (CLM-004)
- **The Issue:** The generated Form-V document contained the header `"९० दिवस काम केल्याचे अधिकृत प्रमाणपत्र"` ("Official Certificate of 90 Days Work"). If printed without signatures, this could mislead workers or authorities into believing the document had already been officially certified by the State.
- **The Statutory Truth:** An app-generated document is a user-drafted template for official attestation. It becomes a legal certificate only after physical verification, signature, and stamp by an authorized contractor, Gramsevak, or municipal authority.
- **Remediation Applied:**
  - Re-titled the generated document: `"९० दिवस कामाच्या प्रमाणपत्राचा मसुदा (नमुना ५ - स्वाक्षरी व प्रमाणिकरणासाठी)"` / `"DRAFT 90-DAY WORK CERTIFICATE FOR ATTESTATION"`.
  - Form-V preview sheet displays prominent watermarks and legal notices: `"अधिकृत स्वाक्षरीसाठी मसुदा / DRAFT FOR OFFICIAL ATTESTATION"`.
  - Added warning that un-attested copies do not constitute official proof of employment.

### Remediation 3: AI Safety & Preliminary vs. Official Approval (CLM-005)
- **The Issue:** In `voiceGuidance.ts`, when a user entered age between 18-60 and >= 90 days work, the voice assistant declared: `"अभिनंदन! तुम्ही महाराष्ट्र इमारत व इतर बांधकाम कामगार मंडळासाठी पात्र आहात."` ("Congratulations! You are eligible for the Board.").
- **The Statutory Truth:** Under Section 12(3) of the Act, the Board (or an authorized registering officer) holds the sole statutory authority to verify physical documents and grant registration. Self-reported responses indicate only *preliminary rule alignment*.
- **Remediation Applied:**
  - Marathi Voice Script: `"तुमच्या दिलेल्या माहितीनुसार तुम्ही महाराष्ट्र इमारत व इतर बांधकाम कामगार मंडळासाठी प्राथमिकदृष्ट्या पात्र दिसता. कृपया लक्षात घ्या: अधिकृत नोंदणी व लाभ मंडळाकडून कागदपत्रे व ९० दिवसांच्या प्रमाणपत्राची पडताळणी झाल्यानंतरच मंजूर केले जातात. आता कागदपत्रे तपासा."`
  - Hindi Voice Script: `"आपके द्वारा दी गई जानकारी के अनुसार आप महाराष्ट्र भवन एवं अन्य संनिर्माण कर्मकार कल्याण मंडल के लिए प्रथम दृष्टया पात्र प्रतीत होते हैं। कृपया ध्यान दें: अंतिम आधिकारिक पंजीकरण व लाभ मंडल द्वारा दस्तावेजों के सत्यापन के पश्चात ही स्वीकृत होते हैं।"`
  - English Voice Script: `"Based on your answers, you appear preliminarily eligible for the Maharashtra Building and Construction Workers Board. Please note: Official registration and benefits are subject to document verification and approval by the Board."`

### Remediation 4: Educational Scholarship Limits Harmonization (CLM-008)
- **The Issue:** The mobile UI claimed education assistance was `"₹२,५०० ते ₹५०,०००"`, while the backend orchestrator quoted up to `"₹१,००,०००"`.
- **The Statutory Truth:** Official MAHABOCW Kamgar Kalyan Scholarship guidelines specify:
  - Class 1–7: ₹2,500/yr
  - Class 8–10: ₹5,000/yr
  - Class 11–12: ₹10,000/yr
  - Graduation Degree: ₹20,000/yr
  - Professional Engineering Degree: ₹60,000/yr
  - Medical Degree (MBBS/BDS): ₹1,00,000/yr
- **Remediation Applied:**
  - Mobile translations updated across MR, HI, EN to: `"वार्षिक ₹२,५०० ते ₹१,००,००० पर्यंत शिष्यवृत्ती (इयत्ता १ ली ते उच्च/वैद्यकीय शिक्षण)"`.

### Remediation 5: Housing Scheme (Atal Bandhkam Kamgar Awas Yojana) Conditioning (CLM-007)
- **The Issue:** Presented as `"₹२,००,००० थेट गृहनिर्माण अनुदान"` without qualification, implying unconditional cash grant.
- **The Statutory Truth:** Maharashtra Government Resolution No. BCA-2018/C.R.108/Lab-7 establishes that the subsidy requires:
  1. Minimum 1 year of continuous, active registration with MAHABOCW.
  2. Ownership of land or existing kutcha house.
  3. Strict convergence with Pradhan Mantri Awas Yojana (PMAY).
- **Remediation Applied:**
  - Mobile copy updated across MR, HI, EN to: `"₹२,००,००० पर्यंत गृहनिर्माण अनुदान (अट: किमान १ वर्ष सक्रिय नोंदणी व पक्के घर नसलेल्या कामगारांसाठी)"` / `"Up to ₹2,00,000 Housing Subsidy (Subject to 1-yr active registration and PMAY eligibility criteria)"`.

### Remediation 6: Knowledge Base Citations & Trust System (CLM-009)
- **The Issue:** Dashboard linked to `MAHABOCW-SCH-AWAS` and `MAHABOCW-SCH-EDU`, but neither was seeded in the database.
- **Remediation Applied:**
  - Added full statutory records for both schemes in `apps/api/prisma/seed.ts`.
  - Updated `KnowledgeService.getCitation()` to provide verified fallback citations and rich metadata: `verifiedAt`, `statutoryProvision`, and `authorityLevel`.

---

## 4. VERIFICATION EVIDENCE & TEST RESULTS

### 4.1 Automated Test Execution Summary
A comprehensive test suite was executed covering legal citations, disclaimers, multilingual consistency, and offline generators:

```bash
> vitest run legal_accuracy.test.ts milestone2.test.ts milestone4.test.ts ui_revamp.test.ts

 ✓ tests/milestone2.test.ts (16 tests)
 ✓ tests/legal_accuracy.test.ts (12 tests)
 ✓ tests/ui_revamp.test.ts (16 tests)
 ✓ tests/milestone4.test.ts (12 tests)

Test Files:  4 passed (4)
Tests:       56 passed (56)
Duration:    611ms
```

### 4.2 TypeScript & Monorepo Build Integrity
- `@haq/shared`: `npm run build` -> Clean compile (`tsc`)
- `apps/mobile`: `npx tsc --noEmit` -> Zero errors (0 errors)
- `apps/api`: `npx tsc --noEmit` -> Zero errors (0 errors)

### 4.3 Static Inspection for Outdated Rules
```bash
git grep -n "282" apps/
# Result: 0 matches (Exit code 1)
```

---

## 5. STATUTORY & REGULATORY BIBLIOGRAPHY

1. **Central Statute:**  
   *The Building and Other Construction Workers (Regulation of Employment and Conditions of Service) Act, 1996* (Act No. 27 of 1996), Section 12 (*Registration of building workers as beneficiaries*). Published in the Gazette of India, Extraordinary, Part II, Section 1, dated 19th August, 1996.
2. **State Rules:**  
   *Maharashtra Building and Other Construction Workers (Regulation of Employment and Conditions of Service) Rules, 2007*, Rule 33 (*Application for registration*), Rule 34 (*Registration fee*), and Rule 36 (*Subscription*). Published by Government of Maharashtra, Industries, Energy and Labour Department.
3. **Official Board Portal:**  
   Maharashtra Building and Other Construction Workers Welfare Board (MAHABOCW), Government of Maharashtra. Official Portal: [https://mahabocw.in](https://mahabocw.in).
4. **Housing Scheme Resolution:**  
   Government of Maharashtra Resolution No. BCA-2018/C.R.108/Lab-7 (*Atal Bandhkam Kamgar Awas Yojana Guidelines & PMAY Convergence*).
5. **Scholarship Scheme Guidelines:**  
   MAHABOCW Kamgar Kalyan Educational Assistance Directive (*Pre-Matric, Post-Matric, Degree, Engineering & Medical Educational Assistance Direct Benefit Transfer*), mahabocw.in/educational-schemes/.
6. **Labour Office Directory:**  
   Office of the Deputy Commissioner of Labour, Pune Division, PMT Commercial Building No. 1, 4th Floor, Swargate, Pune - 411042.

---

## 6. RELEASE READINESS VERDICT

| Category | Assessment | Result |
| :--- | :--- | :--- |
| **Statutory Grounding** | 100% of claims verified against Gazette rules and official circulars | **PASSED** |
| **Citation Accuracy** | Zero references to Rule 282; Rule 33(1) and Act Section 12(2) strictly cited | **PASSED** |
| **Deceptive Presentation Prevention** | Form-V explicitly designated as draft template for attestation | **PASSED** |
| **AI Safety & Tone** | Preliminary advisory wording enforced across Marathi, Hindi, and English | **PASSED** |
| **Multilingual Harmony** | Benefit amounts, conditions, and counts identical across all 3 language bundles | **PASSED** |
| **Code & Build Integrity** | 56/56 unit/integration tests passing; zero TypeScript compilation errors | **PASSED** |

### FINAL VERDICT: **VERIFIED & APPROVED FOR ANDROID PRODUCTION RELEASE**

All government welfare claims, statutory rules, benefit scales, and document classifications in HAQ are now legally accurate, factually grounded, and safe for deployment to Maharashtra construction workers.
