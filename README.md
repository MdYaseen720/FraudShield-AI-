# FraudShield AI

**Detect the Scam. Break the Pressure. Protect Your Future.**

FraudShield AI is a full-stack, defensive cybersecurity web application built for the **PromptWars Bengaluru** challenge. It focuses on intercepting the **Hook stage** of digital arrest and fake police impersonation scams in India—helping everyday users and senior citizens recognize psychological manipulation, pause under pressure, and act safely before losing money or personal information.

---

## Key Capabilities

1. **AI Scam Analyzer** — Analyze pasted SMS/WhatsApp messages, phone/video call transcripts, or uploaded screenshots (PNG/JPG/WebP up to 5 MB) through a real server-side multimodal AI engine.
2. **Scam Risk Assessment** — Displays an AI-estimated risk score (0–100, explicitly labeled as an estimate rather than a verified probability), risk level (`Low`, `Medium`, `High`, `Critical`, or `Uncertain`), scam category, warning signs, plain-English explanation, and immediate safety actions.
3. **AI Psychological Pressure Detector** — Evaluates six core manipulation tactics (`Fear & Threats`, `Fake Government Authority`, `Urgency & Deadlines`, `Demands for Secrecy`, `Emotional Manipulation`, and `Money or Confidential Info Request`) and highlights suspicious phrases inline with simple explanations.
4. **Emergency Protection Mode ("I Need Help Now")** — Always accessible from the top bar on every page without login. Provides 6 immediate safety steps, India's financial cyber fraud helpline (`1930`), the official reporting portal (`https://cybercrime.gov.in/`), and voice read-aloud via the Browser Speech Synthesis API.
5. **AI Safety Assistant** — Interactive defensive chatbot providing short, supportive, practical answers while treating all user-submitted content strictly as untrusted data.
6. **Evidence Safety Report Generator** — Produces a downloadable client-side PDF report (`jsPDF`) with automatic PII redaction (Aadhaar-like numbers, PAN, OTPs, phones, UPI IDs, emails, and account numbers) and a clear notice that downloading a report does not file a police complaint.
7. **Interactive Demo Scenarios** — Four clearly labeled **fictional** scenarios (Digital Arrest, Fake Police Impersonation, Suspicious Payment Demand, and Ordinary Legitimate Notification) that run through the live AI engine.
8. **Senior Citizen Mode** — Accessibility toggle with extra-large typography, high-contrast surfaces, larger buttons, simplified labels, minimal jargon, and one-click voice reading.

---

## Project Architecture

```text
/
├── server.ts                      # Express server (port 3000) + Vite dev middleware / prod static hosting
├── server/
│   └── ai/
│       ├── provider.ts            # Modular AIProvider interface & factory (provider-agnostic boundary)
│       ├── geminiProvider.ts      # Gemini multimodal (@google/genai) implementation (server-side only)
│       ├── prompts.ts             # Defensive system instructions & prompt-injection delimiters
│       ├── validation.ts          # Request schema validation, image magic-byte checks, output sanitization
│       └── validation.test.ts     # Server validation & sanitization unit tests (node:test)
├── src/
│   ├── types/fraud.ts             # Shared TypeScript interfaces
│   ├── data/scenarios.ts          # 4 fictional demo scenarios, 6 emergency steps, awareness guides
│   ├── services/api.ts            # Client fetch wrappers for /api/analyze and /api/chat
│   ├── utils/
│   │   ├── safety.ts              # Redaction, safe non-overlapping phrase highlighting, report helpers
│   │   ├── safety.test.ts         # Unit tests for redaction & phrase highlighting (node:test)
│   │   ├── pdfReport.ts           # Client-side redacted PDF report generator (jsPDF)
│   │   └── speech.ts              # Browser Speech Synthesis API wrapper
│   ├── components/
│   │   ├── AppShell.tsx           # Responsive sidebar + single-row header with "I Need Help Now"
│   │   ├── RiskGauge.tsx          # Radial 0–100 risk estimate visualization
│   │   ├── HighlightedContent.tsx # Safe plain-text phrase highlighter (no raw HTML, no auto-linked URLs)
│   │   └── SpeakButton.tsx        # Accessible Read Aloud / Stop control
│   └── pages/
│       ├── HomeDashboard.tsx
│       ├── ScamAnalyzerPage.tsx
│       ├── RiskResultsPage.tsx
│       ├── EmergencyProtectionPage.tsx
│       ├── SafetyAssistantPage.tsx
│       ├── AwarenessCenterPage.tsx
│       ├── SafetyReportPage.tsx
│       └── AboutProjectPage.tsx
├── .env.example                   # Environment template (no real credentials)
└── package.json
```

---

## Privacy & Security Safeguards

- **Server-Side Keys Only**: `GEMINI_API_KEY` is read strictly on the server via `process.env` and never bundled into client code.
- **Zero Permanent Storage**: Uploaded screenshots, messages, and chats stay in transient memory only and are never written to disk or a database.
- **Upload Hardening**: Validates MIME allowlist (`image/png`, `image/jpeg`, `image/webp`), decoded 5 MB size cap, and binary magic-byte headers.
- **Prompt-Injection Defense & Output Sanitization**: User submissions are isolated inside `<untrusted_submission>` tags, AI outputs are stripped of HTML/control characters, and suspicious URLs are rendered purely as non-clickable text.
- **Honest Failure Handling**: If the AI service is unavailable, FraudShield AI displays a clear error with retry and basic safety steps—never simulated fake AI results.

---

## Installation & Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Configure environment variables**
   Copy `.env.example` to `.env` and add your server-side key:
   ```bash
   cp .env.example .env
   ```
   Set `GEMINI_API_KEY` in `.env` (or in your hosting platform's secret manager).
3. **Run the full-stack app (port 3000)**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

---

## Testing & Verification

Run the automated unit tests covering PII redaction, phrase highlighting, input validation, image magic-byte verification, and AI output sanitization:

```bash
npm test
```

Type-check and build for production:

```bash
npm run lint
npm run build
```

---

## Deployment

1. Set environment variables (`GEMINI_API_KEY`, `NODE_ENV=production`, `PORT=3000`) in your hosting provider's secret configuration (Cloud Run, Render, Fly.io, etc.).
2. Build the frontend assets:
   ```bash
   npm run build
   ```
3. Start the production server:
   ```bash
   npm start
   ```

---

## Manual Test Cases

| # | Test Case | Expected Behavior |
|---|-----------|-------------------|
| 1 | Submit empty form in AI Scam Analyzer | Validation alert shown; request blocked before calling AI |
| 2 | Run "Suspected Digital Arrest" fictional scenario | Live AI analyzes submission; navigates to Risk Results with high/critical score, pressure indicators, and highlighted phrases |
| 3 | Run "Ordinary Legitimate Notification" fictional scenario | Live AI returns lower risk estimate while stating it is not a safety guarantee |
| 4 | Upload unsupported file (e.g. `.svg` or > 5 MB) | Rejected immediately with clear validation message |
| 5 | Click "I Need Help Now" from any page | Opens Emergency Protection Mode immediately with 6 steps, `1930`, `cybercrime.gov.in`, and working Read Aloud button |
| 6 | Ask AI Safety Assistant about a fake CBI call | Returns concise, calm guidance without requesting sensitive personal info |
| 7 | Toggle Senior Citizen Mode | Text, headings, and touch targets scale up with high contrast and simplified labels |
| 8 | Download PDF Safety Report | Downloads redacted PDF locally and displays clear notice that it does not file a police complaint |
