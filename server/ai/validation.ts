import type {
  AnalyzeRequestPayload,
  ChatRequestPayload,
  HighlightedPhrase,
  LanguageCode,
  PressureCategory,
  PsychologicalPressureIndicator,
  RiskLevel,
  ScamAnalysisResult,
  SpeakRequestPayload,
  SubmissionType,
} from '../../src/types/fraud.ts';

export const MAX_TEXT_LENGTH = 10_000;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
]);
export const ALLOWED_LANGUAGES = new Set<LanguageCode>(['en', 'kn', 'hi', 'ta', 'te']);

export function normalizeLanguageCode(raw: unknown): LanguageCode {
  if (typeof raw === 'string' && ALLOWED_LANGUAGES.has(raw as LanguageCode)) {
    return raw as LanguageCode;
  }
  return 'en';
}

export const PRESSURE_CATEGORIES: PressureCategory[] = [
  'Fear & Threats',
  'Fake Government Authority',
  'Urgency & Deadlines',
  'Demands for Secrecy',
  'Emotional Manipulation',
  'Money or Confidential Info Request',
];

const VALID_RISK_LEVELS = new Set<RiskLevel>([
  'Low',
  'Medium',
  'High',
  'Critical',
  'Uncertain',
]);

const VALID_SUBMISSION_TYPES = new Set<SubmissionType>([
  'message',
  'call',
  'screenshot',
]);

export interface ValidationResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

/**
 * Verifies decoded image bytes match PNG, JPEG, or WebP magic headers.
 */
export function verifyImageMagicBytes(buffer: Buffer, mimeType: string): boolean {
  if (buffer.length < 12) return false;
  if (mimeType === 'image/png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (mimeType === 'image/jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === 'image/webp') {
    return (
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  return false;
}

export function validateAnalyzeRequest(
  body: unknown
): ValidationResult<AnalyzeRequestPayload> {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid request body.' };
  }

  const raw = body as Record<string, unknown>;
  const inputType = typeof raw.inputType === 'string' ? raw.inputType : 'message';
  if (!VALID_SUBMISSION_TYPES.has(inputType as SubmissionType)) {
    return { ok: false, error: 'Unsupported submission type.' };
  }

  const textContent = typeof raw.textContent === 'string' ? raw.textContent.trim() : '';
  if (textContent.length > MAX_TEXT_LENGTH) {
    return {
      ok: false,
      error: `Submitted text is too long. Please keep it under ${MAX_TEXT_LENGTH} characters.`,
    };
  }

  let validatedImage: AnalyzeRequestPayload['imageData'];
  if (raw.imageData !== undefined && raw.imageData !== null) {
    if (typeof raw.imageData !== 'object') {
      return { ok: false, error: 'Invalid screenshot attachment format.' };
    }
    const img = raw.imageData as Record<string, unknown>;
    const mimeType = typeof img.mimeType === 'string' ? img.mimeType.toLowerCase() : '';
    const base64Raw = typeof img.base64 === 'string' ? img.base64.trim() : '';

    if (!ALLOWED_IMAGE_MIME_TYPES.has(mimeType)) {
      return {
        ok: false,
        error: 'Unsupported image format. Please upload a PNG, JPG, or WebP screenshot.',
      };
    }

    const cleanedBase64 = base64Raw.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');
    if (!cleanedBase64 || !/^[A-Za-z0-9+/=]+$/.test(cleanedBase64)) {
      return { ok: false, error: 'Uploaded screenshot data appears corrupted.' };
    }

    const decoded = Buffer.from(cleanedBase64, 'base64');
    if (decoded.length === 0 || decoded.length > MAX_IMAGE_BYTES) {
      return {
        ok: false,
        error: 'Screenshot size must be under 5 MB.',
      };
    }

    if (!verifyImageMagicBytes(decoded, mimeType)) {
      return {
        ok: false,
        error: 'The uploaded file does not match a valid PNG, JPG, or WebP image.',
      };
    }

    validatedImage = {
      mimeType,
      base64: cleanedBase64,
      fileName:
        typeof img.fileName === 'string'
          ? img.fileName.slice(0, 120).replace(/[^\w.\- ]/g, '_')
          : 'screenshot',
    };
  }

  if (!textContent && !validatedImage) {
    return {
      ok: false,
      error: 'Please paste a message, describe the call, or upload a screenshot before analyzing.',
    };
  }

  return {
    ok: true,
    data: {
      inputType: inputType as SubmissionType,
      textContent,
      imageData: validatedImage,
      seniorMode: Boolean(raw.seniorMode),
      language: normalizeLanguageCode(raw.language),
      scenarioLabel:
        typeof raw.scenarioLabel === 'string'
          ? sanitizePlainText(raw.scenarioLabel, 120)
          : undefined,
    },
  };
}

export function validateChatRequest(
  body: unknown
): ValidationResult<ChatRequestPayload> {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid chat request.' };
  }

  const raw = body as Record<string, unknown>;
  if (!Array.isArray(raw.messages) || raw.messages.length === 0) {
    return { ok: false, error: 'Please type a question to ask the Safety Assistant.' };
  }

  const trimmedMessages = raw.messages.slice(-16);
  const cleanMessages: ChatRequestPayload['messages'] = [];

  for (const item of trimmedMessages) {
    if (!item || typeof item !== 'object') continue;
    const msg = item as Record<string, unknown>;
    const role = msg.role === 'assistant' ? 'assistant' : msg.role === 'user' ? 'user' : null;
    const content = typeof msg.content === 'string' ? msg.content.trim() : '';
    if (!role || !content) continue;
    cleanMessages.push({
      role,
      content: content.slice(0, 2000),
    });
  }

  if (cleanMessages.length === 0 || cleanMessages[cleanMessages.length - 1].role !== 'user') {
    return { ok: false, error: 'Please enter a valid message.' };
  }

  return {
    ok: true,
    data: {
      messages: cleanMessages,
      seniorMode: Boolean(raw.seniorMode),
      language: normalizeLanguageCode(raw.language),
      activeAnalysisSummary:
        typeof raw.activeAnalysisSummary === 'string'
          ? sanitizePlainText(raw.activeAnalysisSummary, 600)
          : undefined,
    },
  };
}

export function validateSpeakRequest(
  body: unknown
): ValidationResult<SpeakRequestPayload> {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid speech request.' };
  }

  const raw = body as Record<string, unknown>;
  const text = sanitizePlainText(raw.text, 2500);
  if (!text) {
    return { ok: false, error: 'No text provided to read aloud.' };
  }

  const language = normalizeLanguageCode(raw.language);
  const sourceLanguage =
    typeof raw.sourceLanguage === 'string'
      ? normalizeLanguageCode(raw.sourceLanguage)
      : undefined;

  return {
    ok: true,
    data: {
      text,
      language,
      sourceLanguage,
      seniorMode: Boolean(raw.seniorMode),
    },
  };
}

/**
 * Strips HTML tags and control characters from untrusted or AI-generated strings.
 */
export function sanitizePlainText(value: unknown, maxLen = 1500): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function normalizePressureCategory(raw: unknown): PressureCategory {
  const str = sanitizePlainText(raw, 80).toLowerCase();
  if (str.includes('fear') || str.includes('threat') || str.includes('arrest')) {
    return 'Fear & Threats';
  }
  if (str.includes('authority') || str.includes('government') || str.includes('police') || str.includes('impersonat')) {
    return 'Fake Government Authority';
  }
  if (str.includes('urgen') || str.includes('deadline') || str.includes('time')) {
    return 'Urgency & Deadlines';
  }
  if (str.includes('secre') || str.includes('isolat') || str.includes('tell no one') || str.includes('silent')) {
    return 'Demands for Secrecy';
  }
  if (str.includes('emotion') || str.includes('shame') || str.includes('guilt') || str.includes('manipulat')) {
    return 'Emotional Manipulation';
  }
  return 'Money or Confidential Info Request';
}

function normalizeSeverity(raw: unknown): 'Low' | 'Medium' | 'High' | 'Critical' {
  const s = sanitizePlainText(raw, 30).toLowerCase();
  if (s === 'critical') return 'Critical';
  if (s === 'high') return 'High';
  if (s === 'medium') return 'Medium';
  return 'Low';
}

function normalizeIntensity(
  raw: unknown,
  detected: boolean
): 'None' | 'Low' | 'Moderate' | 'High' | 'Severe' {
  if (!detected) return 'None';
  const s = sanitizePlainText(raw, 30).toLowerCase();
  if (s === 'severe' || s === 'critical') return 'Severe';
  if (s === 'high') return 'High';
  if (s === 'moderate' || s === 'medium') return 'Moderate';
  if (s === 'low') return 'Low';
  return 'Moderate';
}

export function sanitizeAnalysisOutput(
  rawOutput: Record<string, unknown>,
  meta: {
    providerName: string;
    inputType: SubmissionType;
    submittedText: string;
    hadScreenshot: boolean;
    scenarioLabel?: string;
    language?: LanguageCode;
  }
): ScamAnalysisResult {
  const rawScore = Number(rawOutput.riskScore);
  const clampedScore = Number.isFinite(rawScore)
    ? Math.max(0, Math.min(100, Math.round(rawScore)))
    : 50;

  const isUncertain = Boolean(rawOutput.isUncertain);

  let riskLevel: RiskLevel;
  const candidateLevel = sanitizePlainText(rawOutput.riskLevel, 24) as RiskLevel;
  if (VALID_RISK_LEVELS.has(candidateLevel)) {
    riskLevel = candidateLevel;
  } else if (isUncertain) {
    riskLevel = 'Uncertain';
  } else if (clampedScore >= 80) {
    riskLevel = 'Critical';
  } else if (clampedScore >= 55) {
    riskLevel = 'High';
  } else if (clampedScore >= 25) {
    riskLevel = 'Medium';
  } else {
    riskLevel = 'Low';
  }

  const detectedRedFlags = Array.isArray(rawOutput.detectedRedFlags)
    ? rawOutput.detectedRedFlags
        .map((item) => sanitizePlainText(item, 300))
        .filter(Boolean)
        .slice(0, 10)
    : [];

  const recommendedActions = Array.isArray(rawOutput.recommendedActions)
    ? rawOutput.recommendedActions
        .map((item) => sanitizePlainText(item, 300))
        .filter(Boolean)
        .slice(0, 8)
    : [
        'Do not send money, share OTPs, or reveal banking credentials.',
        'Verify any claim independently through official websites or helplines.',
        'Speak with a trusted family member or friend before taking action.',
      ];

  const highlightedPhrases: HighlightedPhrase[] = Array.isArray(rawOutput.highlightedPhrases)
    ? rawOutput.highlightedPhrases
        .map((item): HighlightedPhrase | null => {
          if (!item || typeof item !== 'object') return null;
          const obj = item as Record<string, unknown>;
          const phrase = sanitizePlainText(obj.phrase, 220);
          const explanation = sanitizePlainText(obj.explanation, 320);
          if (!phrase || !explanation) return null;
          return {
            phrase,
            category: normalizePressureCategory(obj.category),
            explanation,
            severity: normalizeSeverity(obj.severity),
          };
        })
        .filter((x): x is HighlightedPhrase => x !== null)
        .slice(0, 10)
    : [];

  const rawIndicators = Array.isArray(rawOutput.psychologicalPressureIndicators)
    ? rawOutput.psychologicalPressureIndicators
    : [];

  const indicatorMap = new Map<PressureCategory, PsychologicalPressureIndicator>();
  for (const item of rawIndicators) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const category = normalizePressureCategory(obj.category);
    const detected = Boolean(obj.detected);
    const evidencePhrases = Array.isArray(obj.evidencePhrases)
      ? obj.evidencePhrases
          .map((p) => sanitizePlainText(p, 180))
          .filter(Boolean)
          .slice(0, 5)
      : [];
    indicatorMap.set(category, {
      category,
      detected,
      intensity: normalizeIntensity(obj.intensity, detected),
      explanation:
        sanitizePlainText(obj.explanation, 340) ||
        (detected
          ? 'Language patterns associated with this pressure tactic were spotted.'
          : 'No clear signals of this tactic were found in the submitted content.'),
      evidencePhrases,
    });
  }

  const psychologicalPressureIndicators: PsychologicalPressureIndicator[] =
    PRESSURE_CATEGORIES.map((category) => {
      const existing = indicatorMap.get(category);
      if (existing) return existing;
      return {
        category,
        detected: false,
        intensity: 'None',
        explanation: 'No clear signals of this tactic were found in the submitted content.',
        evidencePhrases: [],
      };
    });

  const baseLimitations =
    sanitizePlainText(rawOutput.analysisLimitations, 600) ||
    'This score is an AI pattern estimate, not a verified probability or guarantee of safety. FraudShield AI cannot verify caller identities, check police records, or run live database lookups.';

  return {
    riskScore: clampedScore,
    riskLevel,
    scamType:
      sanitizePlainText(rawOutput.scamType, 140) || 'Suspicious Pattern Assessment',
    summary:
      sanitizePlainText(rawOutput.summary, 900) ||
      'We reviewed the submitted content for warning signs of psychological manipulation and impersonation.',
    detectedRedFlags,
    highlightedPhrases,
    psychologicalPressureIndicators,
    recommendedActions,
    analysisLimitations: baseLimitations,
    isUncertain,
    analyzedAt: new Date().toISOString(),
    providerName: meta.providerName,
    inputType: meta.inputType,
    submittedTextPreview: meta.submittedText.slice(0, 4000),
    hadScreenshot: meta.hadScreenshot,
    scenarioLabel: meta.scenarioLabel,
    language: meta.language ?? 'en',
  };
}
