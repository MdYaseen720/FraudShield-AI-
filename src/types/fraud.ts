export type PageId =
  | 'dashboard'
  | 'analyzer'
  | 'results'
  | 'emergency'
  | 'assistant'
  | 'awareness'
  | 'report'
  | 'about';

export type SubmissionType = 'message' | 'call' | 'screenshot';

export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical' | 'Uncertain';

export type PressureCategory =
  | 'Fear & Threats'
  | 'Fake Government Authority'
  | 'Urgency & Deadlines'
  | 'Demands for Secrecy'
  | 'Emotional Manipulation'
  | 'Money or Confidential Info Request';

export interface HighlightedPhrase {
  phrase: string;
  category: PressureCategory;
  explanation: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
}

export interface PsychologicalPressureIndicator {
  category: PressureCategory;
  detected: boolean;
  intensity: 'None' | 'Low' | 'Moderate' | 'High' | 'Severe';
  explanation: string;
  evidencePhrases: string[];
}

export interface ScamAnalysisResult {
  riskScore: number; // 0 to 100 AI estimate (never a verified probability)
  riskLevel: RiskLevel;
  scamType: string;
  summary: string;
  detectedRedFlags: string[];
  highlightedPhrases: HighlightedPhrase[];
  psychologicalPressureIndicators: PsychologicalPressureIndicator[];
  recommendedActions: string[];
  analysisLimitations: string;
  isUncertain: boolean;
  analyzedAt: string;
  providerName: string;
  inputType: SubmissionType;
  submittedTextPreview: string;
  hadScreenshot: boolean;
  scenarioLabel?: string;
  language?: LanguageCode;
}

export type LanguageCode = 'en' | 'kn' | 'hi' | 'ta' | 'te';

export interface SpeakRequestPayload {
  text: string;
  language: LanguageCode;
  sourceLanguage?: LanguageCode;
  seniorMode?: boolean;
}

export interface SpeakResponsePayload {
  audioBase64: string;
  mimeType: string;
  spokenText: string;
  language: LanguageCode;
}

export interface AnalyzeRequestPayload {
  inputType: SubmissionType;
  textContent: string;
  imageData?: {
    mimeType: string;
    base64: string;
    fileName?: string;
  };
  seniorMode?: boolean;
  scenarioLabel?: string;
  language?: LanguageCode;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  isError?: boolean;
}

export interface ChatRequestPayload {
  messages: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
  seniorMode?: boolean;
  activeAnalysisSummary?: string;
  language?: LanguageCode;
}

export interface FictionalScenario {
  id: string;
  title: string;
  shortLabel: string;
  categoryHint: string;
  inputType: SubmissionType;
  channel: string;
  content: string;
  contextNote: string;
}
