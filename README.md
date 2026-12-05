<div align="center">

<img src="apps/mobile/assets/brand/logo/haq-logo.png" alt="HAQ — Benefits, Unlocked." width="132" />

# HAQ — Benefits, Unlocked.

### **आपला हक्क, तुमचा साथी.**
*Voice-first, multilingual welfare navigation for construction workers in Pune, Maharashtra.*

<p>
  <img src="https://img.shields.io/badge/Identity-Earth_%26_Elements-173F38?style=flat-square" alt="Earth & Elements Design System" />
  <img src="https://img.shields.io/badge/Languages-मराठी_%7C_हिन्दी_%7C_English-A9634E?style=flat-square" alt="Marathi, Hindi, English" />
  <img src="https://img.shields.io/badge/Mobile-Expo_SDK_52_%7C_React_Native-173F38?style=flat-square" alt="Expo SDK 52" />
  <img src="https://img.shields.io/badge/Backend-Express_%7C_Prisma_%7C_PostgreSQL-82958A?style=flat-square" alt="Express Prisma PostgreSQL" />
  <img src="https://img.shields.io/badge/AI_Voice-Groq_%7C_Sarvam_AI-C49A5A?style=flat-square" alt="Groq and Sarvam AI" />
</p>

<p>
  <a href="https://drive.google.com/drive/folders/1rNzWG5oRxdTPzKELaypf6DyIumFDKuF1?usp=sharing"><strong>▶ Watch the Product Film</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="docs/HAQ_Product_Pitch_Deck.pdf"><strong>📄 View the Pitch Deck (PDF)</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="#getting-started"><strong>🚀 Getting Started</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="#how-it-works"><strong>🏛 Architecture</strong></a>
</p>

<br />

<img src="apps/mobile/assets/illustrations/dashboard/maharashtra-community-arch.png" alt="HAQ — Rooted in Heritage. Built for Today." width="680" />

<sub><em>Organic Modernism &times; Contemporary Maharashtrian Craft &times; Human-Centred Design &mdash; Rooted in Heritage. Built for Today.</em></sub>

</div>

---

## Table of Contents

- [The Problem](#the-problem)
- [The Solution](#the-solution)
- [Key Features](#key-features)
- [Product Experience](#product-experience)
- [How It Works](#how-it-works)
- [Design System — Earth & Elements](#design-system--earth--elements)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [Project Structure](#project-structure)
- [Security, Privacy & Responsible AI](#security-privacy--responsible-ai)
- [Project Status & Roadmap](#project-status--roadmap)
- [Product Film & Pitch Deck](#product-film--pitch-deck)
- [Team & Acknowledgements](#team--acknowledgements)
- [Licence](#licence)

---

## The Problem

Construction workers build Maharashtra's cities, homes, and infrastructure — yet navigating the **Maharashtra Building and Other Construction Workers Welfare Board (MAHABOCW)** registration and welfare ecosystem remains deeply difficult in practice:

- **Complex Legal & Administrative Language:** Eligibility rules, statutory forms, and renewal conditions are scattered across dense official portals and circulars.
- **Language & Literacy Barriers:** Most digital workflows assume comfort with formal English forms and desktop web portals, leaving Marathi- and Hindi-speaking workers underserved.
- **The 90-Day Form-V Bottleneck:** Proving 90+ days of construction work in the preceding 12 months requires obtaining a signed **Form-V** certificate from a contractor, employer, or authorised officer — often the hardest step to explain and request formally.
- **Fragmented Preparation:** Workers frequently reach welfare offices or portals without knowing which identity, address, bank, or work documents are missing or what alternatives are accepted.

---

## The Solution

**HAQ** (*"Right"*) is a dignified, voice-first mobile companion built to help construction workers in Pune understand potential MAHABOCW registration requirements and prepare their documentation step by step.

Rather than replacing official government systems or making unverified promises, HAQ bridges the clarity gap before submission:

1. **Guides Preliminary Eligibility** using deterministic backend rules grounded in reviewed MAHABOCW criteria.
2. **Organises Required Documents** into a visual checklist with readiness states, accepted alternatives, and Form-V preparation tools.
3. **Speaks & Listens Naturally** in **Marathi (मराठी)**, **Hindi (हिन्दी)**, and **English** using Sarvam AI speech services and a citation-grounded Groq assistant.
4. **Tracks Every Stage Honestly** from preliminary guidance through document readiness to official `mahabocw.in` portal handoff — gating submission status behind an actual receipt reference.

---

## Key Features

| Capability | Description |
| :--- | :--- |
| **Voice-First Multilingual UX** | Native **मराठी**, **हिन्दी**, and **English** interface with Sarvam AI Speech-to-Text (`saaras:v2`) and Text-to-Speech (`bulbul:v3`) plus device speech fallback. |
| **Deterministic Eligibility Guidance** | Guided questionnaire checking statutory criteria (Age 18–60, 90+ days of construction work in the past 12 months, trade category, Maharashtra residency) with explicit satisfied, unresolved, and unmet states. |
| **Smart Document Checklist** | Tracks 6 essential registration documents across 4 readiness states (`AVAILABLE`, `NEEDS_VERIFICATION`, `ACTION_REQUIRED`, `MISSING`) with accepted alternatives and progress calculation. |
| **Form-V & Contractor Letter Helper** | Interactive Form-V 90-day work certificate guide, printable PDF preview helper, and 1-tap formal contractor request letter generator. |
| **Grounded AI Benefits Assistant** | Conversational assistant powered by Groq (`qwen/qwen3.8-27b`) strictly constrained to reviewed MAHABOCW knowledge sources with clickable source citations and safe fallback responses. |
| **Gated Application Journey** | 5-stage progress tracker (`ELIGIBILITY_GUIDANCE` → `DOCUMENT_PREPARATION` → `PORTAL_HANDOFF` → `SUBMITTED` → `OUTCOME_RECORDED`) with official `mahabocw.in` portal handoff and receipt-gated submission. |

---

## Product Experience

All screens below are captured directly from the HAQ mobile application featuring the **Earth & Elements** Maharashtrian heritage design system.

<table>
  <tr>
    <td align="center" width="33%">
      <img src="docs/screenshots/dashboard.png" alt="HAQ Home Dashboard" width="240" /><br />
      <strong>Home Dashboard</strong><br />
      <sub>Heritage arch hero, language switcher, voice companion &amp; guided entry</sub>
    </td>
    <td align="center" width="33%">
      <img src="docs/screenshots/eligibility.png" alt="Preliminary Eligibility Checker" width="240" /><br />
      <strong>Preliminary Eligibility</strong><br />
      <sub>Deterministic 4-step rule evaluation with MAHABOCW source citations</sub>
    </td>
    <td align="center" width="33%">
      <img src="docs/screenshots/documents.png" alt="Smart Document Checklist" width="240" /><br />
      <strong>Document Checklist</strong><br />
      <sub>6 core documents, 4 readiness states, Form-V &amp; accepted alternatives</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%" colspan="1">
      <img src="docs/screenshots/assistant.png" alt="HAQ Voice & Benefits Assistant" width="240" /><br />
      <strong>Benefits Assistant</strong><br />
      <sub>Grounded multilingual Q&amp;A, voice playback &amp; contractor letter drafts</sub>
    </td>
    <td align="center" width="50%" colspan="2">
      <img src="docs/screenshots/journey.png" alt="Application Journey Tracker" width="240" /><br />
      <strong>Application Journey</strong><br />
      <sub>5-stage tracker with official portal handoff &amp; receipt-gated submission</sub>
    </td>
  </tr>
</table>

---

## How It Works

HAQ enforces a strict architectural separation between **deterministic legal/eligibility state machines** and **advisory AI/voice services**. API keys remain strictly server-side in `apps/api`.

```mermaid
flowchart LR
    subgraph Client["Mobile App — apps/mobile (Expo · React Native)"]
        UI["6 Heritage Screens<br/>Home · Eligibility · Documents<br/>Form-V · Assistant · Journey"]
        VoiceUI["Voice Controller & Audio Player<br/>मराठी · हिन्दी · English"]
    end

    subgraph Shared["Shared Contracts — packages/shared"]
        Zod["TypeScript Types &<br/>Zod Validation Schemas"]
    end

    subgraph API["Backend API — apps/api (Express · TypeScript)"]
        Det["Deterministic Core<br/>Eligibility Engine · Document Checklist<br/>Journey State Machine"]
        KB["Reviewed MAHABOCW<br/>Knowledge & Citations"]
        AI["Isolated Advisory Layer<br/>Agent Orchestrator · Letter Drafts"]
        VoiceSvc["Voice Proxy Service<br/>STT & TTS Orchestration"]
    end

    subgraph External["Data & External Inference"]
        PG[("PostgreSQL<br/>via Prisma ORM")]
        Groq["Groq LLM<br/>qwen/qwen3.8-27b"]
        Sarvam["Sarvam AI<br/>saaras:v2 · bulbul:v3"]
    end

    UI --> Zod
    VoiceUI --> Zod
    UI -->|"HTTPS / JSON"| Det
    UI -->|"HTTPS / JSON"| AI
    VoiceUI -->|"Audio / Text"| VoiceSvc

    Det --> PG
    KB --> PG
    AI --> KB
    AI -->|"Server-side API Key"| Groq
    VoiceSvc -->|"Server-side API Key"| Sarvam
```

---

## Design System — Earth & Elements

HAQ's visual identity blends **Organic Modernism** with **Contemporary Maharashtrian Craft** — warm limestone and natural ivory surfaces paired with deep forest jade, burnt clay, and antique brass accents for high-contrast outdoor readability and cultural warmth.

| Token | Hex | Role |
| :--- | :---: | :--- |
| **Forest Jade** | `#173F38` | Primary brand authority, hero surfaces, primary actions |
| **Natural Ivory** | `#F3EFE5` | Warm primary canvas background |
| **Warm Limestone** | `#DCD8CC` | Elevated cards, subtle borders, surface layering |
| **Antique Brass** | `#C49A5A` | Heritage motifs, badges, progress highlights |
| **Burnt Clay** | `#A9634E` | Action accents, attention indicators, warmth |
| **Eucalyptus** | `#82958A` | Calm secondary metadata, supportive indicators |
| **Charcoal Moss** | `#29332F` | High-contrast primary body typography |

---

## Tech Stack

| Layer | Technologies (Verified from Workspace Manifests) |
| :--- | :--- |
| **Mobile App (`@haq/mobile`)** | React Native `0.76.9`, Expo SDK `~52.0.0`, Expo Router `~4.0.0`, TypeScript `~5.4.5`, React Native Reanimated `~3.16.1`, `expo-av`, `expo-speech`, `expo-print`, `expo-sharing`, `expo-haptics`, AsyncStorage |
| **Backend API (`@haq/api`)** | Node.js, Express `^4.19.2`, Prisma ORM `^5.14.0`, PostgreSQL, Zod `^3.23.8`, `groq-sdk ^0.7.0`, `tsx`, `cors`, `dotenv` |
| **Shared Package (`@haq/shared`)** | TypeScript `^5.4.5`, Zod `^3.23.8` (shared domain types, enums, and request/response validation schemas) |
| **AI & Voice Providers** | Groq LLM (`qwen/qwen3.8-27b`), Sarvam AI Voice (`saaras:v2` STT & `bulbul:v3` TTS) |
| **Testing & Quality** | Vitest `^1.6.0`, Supertest `^7.0.0`, TypeScript strict checking (`tsc --noEmit`) |
| **Product Film (`film/`)** | Remotion `4`, React, TypeScript, Python (original score synthesis) |

---

## Getting Started

### Prerequisites

- **Node.js** `v18+` and **npm**
- **PostgreSQL** `14+` running locally (or a reachable PostgreSQL connection string)
- **Groq API Key** (for the grounded benefits assistant) and **Sarvam AI API Key** (for Indian-language STT/TTS)

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/shriyashthechamp-hash/HAQ_CONST.git
cd HAQ_CONST
npm install
```

*(The `postinstall` script automatically builds `@haq/shared`.)*

### 2. Configure Environment Variables

Copy the template into `apps/api/.env` and fill in your local PostgreSQL connection string and server-side API keys:

```bash
cp apps/api/.env.example apps/api/.env
```

### 3. Prepare the Database & Seed Reviewed MAHABOCW Data

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

### 4. Start the Backend API & Mobile App

Run each in its own terminal from the repository root:

```bash
# Terminal 1 — Start the Express API server (default port 4000)
npm run dev:api

# Terminal 2 — Start the Expo development server
npm run dev:mobile
```

> **Note for physical Android/iOS devices:** Set `EXPO_PUBLIC_API_URL` to your reachable backend URL (e.g., `http://<your-lan-ip>:4000` on local Wi-Fi or your deployed HTTPS endpoint) before launching the mobile app. Android emulators automatically resolve `http://10.0.2.2:4000`.

### 5. Run Verification Tests & Type Checks

```bash
# Run all workspace tests (@haq/shared type check + @haq/api Vitest suites)
npm test

# Type-check mobile and API individually
npx tsc --noEmit --project apps/mobile/tsconfig.json
npx tsc --noEmit --project apps/api/tsconfig.json
```

---

## Environment Configuration

Never commit `.env` files or real credentials. All secrets are strictly server-side (`apps/api/.env`) and excluded via `.gitignore`.

| Variable | Scope | Description | Example Placeholder |
| :--- | :--- | :--- | :--- |
| `PORT` | Backend (`apps/api`) | HTTP server port | `4000` |
| `NODE_ENV` | Backend (`apps/api`) | Runtime environment | `development` |
| `DATABASE_URL` | Backend (`apps/api`) | PostgreSQL connection URI | `postgresql://user:password@localhost:5432/haq_db?schema=public` |
| `GROQ_API_KEY` | Backend (`apps/api`) | Server-side Groq API key | `your_groq_api_key_here` |
| `GROQ_MODEL` | Backend (`apps/api`) | Groq chat model identifier | `qwen/qwen3.8-27b` |
| `SARVAM_API_KEY` | Backend (`apps/api`) | Server-side Sarvam AI API key | `your_sarvam_api_key_here` |
| `SARVAM_TTS_MODEL` | Backend (`apps/api`) | Sarvam text-to-speech model | `bulbul:v3` |
| `SARVAM_TTS_SPEAKER` | Backend (`apps/api`) | Sarvam TTS voice persona | `ritu` |
| `SARVAM_STT_MODEL` | Backend (`apps/api`) | Sarvam speech-to-text model | `saaras:v2` |
| `CORS_ORIGIN` | Backend (`apps/api`) | Allowed CORS origins | `*` |
| `SESSION_SECRET` | Backend (`apps/api`) | 32+ character random session secret | `your_cryptographically_secure_random_session_secret_32_chars_min` |
| `EXPO_PUBLIC_API_URL` | Mobile (`apps/mobile`) | Optional public/LAN backend URL for physical devices | `https://your-api-host.example.com` |

---

## Project Structure

```text
Haq_Construct/
├── apps/
│   ├── mobile/                         # Expo SDK 52 · React Native mobile application
│   │   ├── app/                        # Expo Router screens
│   │   │   ├── _layout.tsx             # Root layout, theme & navigation transitions
│   │   │   ├── index.tsx               # Home Dashboard & language switcher
│   │   │   ├── eligibility.tsx         # Preliminary Eligibility Questionnaire
│   │   │   ├── documents.tsx           # Smart Document Checklist
│   │   │   ├── form-v.tsx              # Form-V 90-Day Work Certificate Helper
│   │   │   ├── assistant.tsx           # Grounded Voice & Benefits Assistant
│   │   │   └── journey.tsx             # 5-Stage Application Journey & Portal Handoff
│   │   ├── assets/                     # Retina-optimised brand, heritage & illustration assets
│   │   └── src/                        # Components, heritage UI, i18n, theme, motion & services
│   │
│   └── api/                            # Express · Prisma · PostgreSQL backend
│       ├── prisma/                     # Schema & reviewed MAHABOCW seed data
│       ├── src/                        # Deterministic services, AI orchestrator & voice proxy
│       ├── tests/                      # Automated API, legal accuracy, AI safety & UI suites
│       └── .env.example                # Backend environment template
│
├── packages/
│   └── shared/                         # Shared TypeScript domain types & Zod schemas
│
├── docs/
│   ├── HAQ_Product_Pitch_Deck.pdf      # Final 6-slide approved HAQ Pitch Deck
│   ├── screenshots/                    # Verified application screen captures
│   ├── architecture.md                 # System architecture & security design
│   ├── audit/                          # Legal accuracy & AI reliability audit reports
│   └── release/                        # Android release-candidate readiness report
│
├── film/                               # Remotion 4 product film source, storyboard & VO script
├── .env.example                        # Root environment template
├── .gitignore                          # Excludes secrets, large renders & private recordings
└── package.json                        # Monorepo workspace scripts
```

---

## Security, Privacy & Responsible AI

HAQ is built around high-trust civic-tech principles for vulnerable workers:

- **Independent Preliminary Guidance Only:** HAQ is an independent welfare-navigation tool created by **The Underdocs**. It is **not** an official Maharashtra Government or MAHABOCW portal, does **not** guarantee benefit eligibility or approval, and does **not** submit applications on a user's behalf.
- **Deterministic Rules Over LLM Guesswork:** Age thresholds, 90-day work certification requirements, document readiness states, and journey stage transitions are enforced deterministically in backend code — never delegated to an LLM.
- **No Unverified Claims & Receipt Gating:** The journey tracker strictly prevents marking an application as `SUBMITTED` until the worker records an actual official receipt reference from `mahabocw.in`.
- **Zero Client-Side Secret Exposure:** All third-party AI and voice credentials (`GROQ_API_KEY`, `SARVAM_API_KEY`, `DATABASE_URL`, `SESSION_SECRET`) stay exclusively inside `apps/api/.env` and are never bundled into the mobile app.
- **Adversarial & Legal Verification:** Backend prompts and deterministic guards are continuously tested against prompt-injection, hallucinated benefit promises, and statutory rule edge cases (`apps/api/tests/legal_accuracy.test.ts` and `apps/api/tests/ai_reliability.test.ts`).

---

## Project Status & Roadmap

### Completed & Verified
- [x] Full-stack monorepo (`apps/mobile`, `apps/api`, `packages/shared`) with zero TypeScript errors
- [x] 6 connected mobile screens with the **Earth & Elements** Maharashtrian heritage design system
- [x] Multilingual interface (**Marathi**, **Hindi**, **English**) and Sarvam AI + Groq voice/assistant integration
- [x] Deterministic eligibility rules, Form-V helper, contractor letter generator, and receipt-gated journey tracker
- [x] Legal accuracy, AI reliability, product excellence, and UI verification test suites (88 passing Vitest tests across 6 core suites)
- [x] Final 6-slide Product Pitch Deck and 4K Product Film production

### Planned / Future Work
- [ ] Managed cloud deployment of `apps/api` and PostgreSQL with HTTPS endpoint for standalone public APK testing
- [ ] Production EAS Android release build (`AAB` / signed `APK`) wired to the hosted API
- [ ] Structured field usability testing with Pune construction workers and local worker-facilitation centres
- [ ] Expanded coverage of additional MAHABOCW welfare schemes (education, healthcare, maternity, and safety gear)

---

## Product Film & Pitch Deck

| Asset | Description | Link |
| :--- | :--- | :--- |
| **HAQ Product Film (4K)** | Complete 2-minute product film showcasing HAQ's mission, heritage visual identity, and live application experience | [Watch the HAQ Product Film →](https://drive.google.com/drive/folders/1rNzWG5oRxdTPzKELaypf6DyIumFDKuF1?usp=sharing) |
| **HAQ Product Pitch Deck** | Final 6-slide presentation PDF with visual storytelling, architecture, and clickable links | [Open Pitch Deck PDF →](docs/HAQ_Product_Pitch_Deck.pdf) |
| **Film Production Source** | Remotion 4 scenes, storyboard, voiceover narration script, and score generator | [Explore `film/` →](film/README.md) |

---

## Team & Acknowledgements

Built by **Team The Underdocs** at **Newton School of Technology, Pune, India**.

- **Shriyash Deshmukh**
- **Aarushi Singh**
- **Krisha Jogiya**

*Dedicated to the construction workers of Pune and Maharashtra whose labour builds the spaces we live and learn in every day.*

---

## Licence

No open-source licence file is currently included in this repository. All rights are reserved by **The Underdocs** unless an explicit licence is added in the future.
