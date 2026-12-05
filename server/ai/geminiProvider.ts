import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import type {
  AnalyzeRequestPayload,
  ChatRequestPayload,
  LanguageCode,
  ScamAnalysisResult,
  SpeakRequestPayload,
  SpeakResponsePayload,
} from '../../src/types/fraud.ts';
import { AIProviderError, type AIProvider } from './provider.ts';
import {
  SAFETY_ASSISTANT_SYSTEM_INSTRUCTION,
  SCAM_ANALYZER_SYSTEM_INSTRUCTION,
} from './prompts.ts';
import { sanitizeAnalysisOutput, sanitizePlainText } from './validation.ts';

const DEFAULT_MODEL = 'gemini-4-hydrogen';
const TRANSLATION_MODEL = 'gemini-3.1-flash-lite';
const TTS_MODEL = 'gemini-3.8-flash-lite-tts';

const LANGUAGE_LABELS: Record<LanguageCode, string> = {
  en: 'English',
  kn: 'Kannada (ಕನ್ನಡ)',
  hi: 'Hindi (हिन्दी)',
  ta: 'Tamil (தமிழ்)',
  te: 'Telugu (తెలుగు)',
};

const TARGET_SCRIPT_REGEX: Partial<Record<LanguageCode, RegExp>> = {
  kn: /[\u0C80-\u0CFF]/,
  hi: /[\u0900-\u097F]/,
  ta: /[\u0B80-\u0BFF]/,
  te: /[\u0C00-\u0C7F]/,
};

function getLanguageLabel(code?: LanguageCode): string {
  return LANGUAGE_LABELS[code ?? 'en'] ?? 'English';
}

function needsTranslationForSpeech(
  text: string,
  targetLang: LanguageCode,
  sourceLang?: LanguageCode
): boolean {
  if (sourceLang && sourceLang !== targetLang) return true;
  if (targetLang === 'en') {
    // Check if text is mostly non-Latin script when English speech is requested
    return /[\u0900-\u0D7F]/.test(text);
  }
  const scriptRe = TARGET_SCRIPT_REGEX[targetLang];
  return scriptRe ? !scriptRe.test(text) : false;
}

const ANALYSIS_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    riskScore: {
      type: Type.INTEGER,
      description:
        'Estimated scam risk score from 0 to 100 based on text/image patterns. This is an AI estimate, not a verified probability.',
    },
    riskLevel: {
      type: Type.STRING,
      description: 'One of: Low, Medium, High, Critical, or Uncertain.',
    },
    isUncertain: {
      type: Type.BOOLEAN,
      description:
        'True if the provided content is too short, blurry, or ambiguous to assess reliably.',
    },
    scamType: {
      type: Type.STRING,
      description:
        'Identified suspected scam category (e.g., Digital Arrest Scam, Fake Police / CBI Impersonation, Urgent Payment Demand Scam, Ordinary Legitimate Notification, or Insufficient Evidence).',
    },
    summary: {
      type: Type.STRING,
      description:
        'Plain-English 2-4 sentence explanation of why this content looks suspicious or low-risk, understandable by elderly and non-technical readers. Never guarantee safety.',
    },
    detectedRedFlags: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Concrete warning signs detected in the message, call transcript, or screenshot.',
    },
    highlightedPhrases: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          phrase: {
            type: Type.STRING,
            description: 'Exact short phrase copied from the submitted content or screenshot.',
          },
          category: {
            type: Type.STRING,
            description:
              'One of: Fear & Threats, Fake Government Authority, Urgency & Deadlines, Demands for Secrecy, Emotional Manipulation, Money or Confidential Info Request.',
          },
          explanation: {
            type: Type.STRING,
            description: 'Simple English explanation of why this phrase is a warning sign.',
          },
          severity: {
            type: Type.STRING,
            description: 'One of: Low, Medium, High, Critical.',
          },
        },
        required: ['phrase', 'category', 'explanation', 'severity'],
      },
      description: 'Suspicious phrases found in the submission.',
    },
    psychologicalPressureIndicators: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          category: {
            type: Type.STRING,
            description:
              'Must cover all 6 categories: Fear & Threats, Fake Government Authority, Urgency & Deadlines, Demands for Secrecy, Emotional Manipulation, Money or Confidential Info Request.',
          },
          detected: { type: Type.BOOLEAN },
          intensity: {
            type: Type.STRING,
            description: 'One of: None, Low, Moderate, High, Severe.',
          },
          explanation: {
            type: Type.STRING,
            description: 'Plain-English explanation of whether and how this pressure tactic appears.',
          },
          evidencePhrases: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ['category', 'detected', 'intensity', 'explanation', 'evidencePhrases'],
      },
      description: 'Assessment of all 6 psychological manipulation tactics.',
    },
    recommendedActions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Immediate, practical safety steps the user should take right now.',
    },
    analysisLimitations: {
      type: Type.STRING,
      description:
        'Clear statement that this is an AI estimate (not a verified probability or safety guarantee), and note any missing context or verification limits.',
    },
  },
  required: [
    'riskScore',
    'riskLevel',
    'isUncertain',
    'scamType',
    'summary',
    'detectedRedFlags',
    'highlightedPhrases',
    'psychologicalPressureIndicators',
    'recommendedActions',
    'analysisLimitations',
  ],
};

let cachedApiKey: string | null = null;
let cachedAiClient: GoogleGenAI | null = null;
let cachedTtsClient: GoogleGenAI | null = null;

function requireApiKey(): string {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey === 'YOUR_GEMINI_API_KEY') {
    throw new AIProviderError(
      'GEMINI_API_KEY is not configured on the server.',
      'The AI analysis service is currently unavailable because the server AI key is not configured. Please use the Emergency Protection checklist below right away.',
      503
    );
  }
  return apiKey;
}

function getClient(): GoogleGenAI {
  const apiKey = requireApiKey();
  if (!cachedAiClient || cachedApiKey !== apiKey) {
    cachedApiKey = apiKey;
    cachedAiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    cachedTtsClient = null;
  }
  return cachedAiClient;
}

function getTtsClient(): GoogleGenAI {
  const apiKey = requireApiKey();
  if (!cachedTtsClient || cachedApiKey !== apiKey) {
    cachedApiKey = apiKey;
    // speechMetadata and speechConfig require v1beta (SDK 3.0+ defaults to v1).
    cachedTtsClient = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return cachedTtsClient;
}

function mapGeminiError(error: unknown): AIProviderError {
  if (error instanceof AIProviderError) return error;
  const msg = error instanceof Error ? error.message : String(error);
  const lower = msg.toLowerCase();

  if (lower.includes('429') || lower.includes('resource_exhausted') || lower.includes('quota')) {
    return new AIProviderError(
      msg,
      'The AI service is temporarily busy due to high demand. Please retry in a few seconds, or use the Emergency Protection steps immediately.',
      429
    );
  }
  if (lower.includes('403') || lower.includes('permission_denied') || lower.includes('api_key_invalid')) {
    return new AIProviderError(
      msg,
      'The server AI service could not authenticate right now. Please follow the basic safety instructions immediately and retry later.',
      503
    );
  }
  return new AIProviderError(
    msg,
    'We could not reach the AI analysis engine right now. Do not assume the message is safe—follow the emergency safety steps below and try again.',
    502
  );
}

export class GeminiScamProvider implements AIProvider {
  public readonly name: string;
  private readonly model: string;

  constructor() {
    const configured = process.env.FRAUDSHIELD_AI_MODEL?.trim();
    this.model =
      configured && /^gemini-[a-z0-9.-]+$/i.test(configured)
        ? configured
        : DEFAULT_MODEL;
    this.name = `Gemini (${this.model})`;
  }

  async analyzeScam(payload: AnalyzeRequestPayload): Promise<ScamAnalysisResult> {
    const ai = getClient();
    const targetLanguage = getLanguageLabel(payload.language);
    const isNonEnglish = payload.language && payload.language !== 'en';

    const styleNote = payload.seniorMode
      ? `The user has Senior Citizen Mode enabled: use extra-simple, short sentences and zero technical jargon in ${targetLanguage}.`
      : `Use clear, supportive, everyday ${targetLanguage} suitable for non-technical and elderly readers.`;

    const languageRule = isNonEnglish
      ? `IMPORTANT LANGUAGE REQUIREMENT: Write scamType, summary, detectedRedFlags, highlightedPhrases[].explanation, psychologicalPressureIndicators[].explanation, recommendedActions, and analysisLimitations in simple, natural ${targetLanguage}. Keep the enum fields riskLevel (Low/Medium/High/Critical/Uncertain), severity (Low/Medium/High/Critical), intensity (None/Low/Moderate/High/Severe), and category (exact English schema category string) in English so the app renders them accurately. Keep highlightedPhrases[].phrase verbatim as it appears in the submitted content.`
      : 'Write all narrative explanations in clear, simple English.';

    const submissionTypeLabel =
      payload.inputType === 'call'
        ? 'Suspicious phone or video call description / transcript'
        : payload.inputType === 'screenshot'
          ? 'Uploaded screenshot of a suspicious conversation (with optional user note)'
          : 'Suspicious SMS or WhatsApp message';

    const promptText = [
      `Submission channel: ${submissionTypeLabel}.`,
      styleNote,
      languageRule,
      'Keep every field concise and scannable (1-2 short sentences per explanation, max 5 highlightedPhrases, max 5 detectedRedFlags, max 5 recommendedActions) so users get fast, clear guidance.',
      'Analyze the untrusted submission below for signs of digital arrest scams, fake police/government impersonation, psychological pressure, urgency, secrecy, or financial fraud in India.',
      'Return valid JSON matching the required schema.',
      '<untrusted_submission>',
      payload.textContent || '(No typed text provided; inspect the attached screenshot carefully.)',
      '</untrusted_submission>',
    ].join('\n\n');

    const parts: Array<
      | { text: string }
      | { inlineData: { mimeType: string; data: string } }
    > = [];

    if (payload.imageData) {
      parts.push({
        inlineData: {
          mimeType: payload.imageData.mimeType,
          data: payload.imageData.base64,
        },
      });
    }
    parts.push({ text: promptText });

    const maxAttempts = 3;
    let lastError: unknown;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      const attemptModel = attempt === maxAttempts ? TRANSLATION_MODEL : this.model;
      try {
        const response = await ai.models.generateContent({
          model: attemptModel,
          contents: [{ role: 'user', parts }],
          config: {
            systemInstruction: SCAM_ANALYZER_SYSTEM_INSTRUCTION,
            responseMimeType: 'application/json',
            responseSchema: ANALYSIS_RESPONSE_SCHEMA,
            ...(attemptModel === this.model
              ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
              : {}),
          },
        });

        const rawText = (response.text ?? '')
          .trim()
          .replace(/^```(?:json)?\s*/i, '')
          .replace(/\s*```$/i, '')
          .trim();

        if (!rawText) {
          throw new AIProviderError(
            'Empty response from AI model.',
            'The AI engine returned an empty response. Please retry your analysis.',
            502
          );
        }

        let parsed: Record<string, unknown>;
        try {
          parsed = JSON.parse(rawText) as Record<string, unknown>;
        } catch {
          throw new AIProviderError(
            'Malformed JSON from AI model.',
            'The AI engine returned an unreadable response. Please try analyzing again.',
            502
          );
        }

        return sanitizeAnalysisOutput(parsed, {
          providerName: `Gemini (${attemptModel})`,
          inputType: payload.inputType,
          submittedText: payload.textContent,
          hadScreenshot: Boolean(payload.imageData),
          scenarioLabel: payload.scenarioLabel,
          language: payload.language ?? 'en',
        });
      } catch (error) {
        lastError = error;
        const mapped = mapGeminiError(error);
        const isTransient = mapped.statusCode >= 500 || mapped.statusCode === 429;
        if (!isTransient || attempt === maxAttempts) {
          throw mapped;
        }
        await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
      }
    }

    throw mapGeminiError(lastError);
  }

  async chatSafetyAssistant(payload: ChatRequestPayload): Promise<string> {
    const ai = getClient();
    const targetLanguage = getLanguageLabel(payload.language);

    const extraContext = [
      `Respond in simple, warm, everyday ${targetLanguage}.`,
      payload.seniorMode
        ? 'The user enabled Senior Citizen Mode: keep answers very short, warm, and jargon-free.'
        : '',
      payload.activeAnalysisSummary
        ? `Context from the user's recent FraudShield analysis (untrusted summary reference): <recent_analysis>${payload.activeAnalysisSummary}</recent_analysis>`
        : '',
    ]
      .filter(Boolean)
      .join('\n');

    const transcript = payload.messages
      .map((m) =>
        m.role === 'user'
          ? `User: <untrusted_user_message>${m.content}</untrusted_user_message>`
          : `Assistant: ${m.content}`
      )
      .join('\n\n');

    const maxAttempts = 3;
    let lastError: unknown;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model: this.model,
          contents: `${extraContext ? extraContext + '\n\n' : ''}Conversation so far:\n${transcript}\n\nRespond to the latest user message concisely, calmly, and safely in ${targetLanguage}.`,
          config: {
            systemInstruction: SAFETY_ASSISTANT_SYSTEM_INSTRUCTION,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        });

        const text = sanitizePlainText(response.text ?? '', 2500);
        if (!text) {
          throw new AIProviderError(
            'Empty chat response from AI model.',
            'The Safety Assistant could not generate a reply right now. Please try again, or open Emergency Protection for immediate steps.',
            502
          );
        }
        return text;
      } catch (error) {
        lastError = error;
        const mapped = mapGeminiError(error);
        const isTransient = mapped.statusCode >= 500 || mapped.statusCode === 429;
        if (!isTransient || attempt === maxAttempts) {
          throw mapped;
        }
        await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
      }
    }

    throw mapGeminiError(lastError);
  }

  async synthesizeSpeech(
    payload: SpeakRequestPayload
  ): Promise<SpeakResponsePayload> {
    const targetLanguage = getLanguageLabel(payload.language);
    let spokenText = sanitizePlainText(payload.text, 2000);

    // Translate/adapt into natural everyday spoken target language when needed
    if (needsTranslationForSpeech(spokenText, payload.language, payload.sourceLanguage)) {
      const ai = getClient();
      const translationPrompt = [
        `Translate and adapt the scam safety summary below into natural, warm, everyday spoken ${targetLanguage}.`,
        payload.seniorMode
          ? 'Keep sentences very short, calm, and easy for senior citizens to hear.'
          : 'Keep it concise, clear, and easy to listen to (3-6 short sentences).',
        'Output ONLY the plain spoken text in the target language with no markdown, asterisks, bullet symbols, or headings.',
        'Preserve numbers like risk scores and 1930 clearly, and keep the reminder that the risk score is an AI estimate, not a guarantee.',
        '<text_to_speak>',
        spokenText,
        '</text_to_speak>',
      ].join('\n\n');

      const translationModels = [TRANSLATION_MODEL, TRANSLATION_MODEL, this.model];
      let translatedOk = false;

      for (let i = 0; i < translationModels.length; i++) {
        try {
          const translated = await ai.models.generateContent({
            model: translationModels[i],
            contents: translationPrompt,
          });
          const cleanTranslated = sanitizePlainText(translated.text ?? '', 2000)
            .replace(/[*#_`]/g, '')
            .trim();
          if (cleanTranslated) {
            spokenText = cleanTranslated;
            translatedOk = true;
            break;
          }
        } catch (err) {
          console.warn(
            `[Dhokha Shield AI] Speech translation attempt ${i + 1} (${translationModels[i]}) failed:`,
            err instanceof Error ? err.message : String(err)
          );
          if (i < translationModels.length - 1) {
            await new Promise((resolve) => setTimeout(resolve, 700 * (i + 1)));
          }
        }
      }

      if (!translatedOk) {
        throw new AIProviderError(
          `Failed to translate speech text into ${targetLanguage}.`,
          `Could not prepare the ${targetLanguage} voice right now. Please tap the language button again in a moment.`,
          503
        );
      }
    }

    const ttsAi = getTtsClient();
    const maxAttempts = 3;
    let lastError: unknown;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        const response = await ttsAi.models.generateContent({
          model: TTS_MODEL,
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: spokenText,
                  speechMetadata: {
                    style: payload.seniorMode
                      ? `Calm, slow, very clear and reassuring voice speaking in ${targetLanguage}`
                      : `Clear, warm, reassuring safety advisor speaking naturally in ${targetLanguage}`,
                  },
                },
              ],
            },
          ],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Kore' },
              },
            },
          },
        });

        const parts = response.candidates?.[0]?.content?.parts ?? [];
        const audioPart = parts.find((p) => Boolean(p.inlineData?.data));
        const base64Audio = audioPart?.inlineData?.data;

        if (!base64Audio) {
          throw new AIProviderError(
            'No audio returned from Gemini TTS model.',
            'Could not generate voice audio right now. Please try again.',
            502
          );
        }

        return {
          audioBase64: base64Audio,
          mimeType: audioPart?.inlineData?.mimeType || 'audio/wav',
          spokenText,
          language: payload.language,
        };
      } catch (error) {
        lastError = error;
        const mapped = mapGeminiError(error);
        const isTransient = mapped.statusCode >= 500 || mapped.statusCode === 429;
        if (!isTransient || attempt === maxAttempts) {
          throw mapped;
        }
        await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
      }
    }

    throw mapGeminiError(lastError);
  }
}
