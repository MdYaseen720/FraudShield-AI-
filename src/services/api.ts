import type {
  AnalyzeRequestPayload,
  ChatRequestPayload,
  ScamAnalysisResult,
  SpeakRequestPayload,
  SpeakResponsePayload,
} from '../types/fraud';

export class ApiRequestError extends Error {
  public readonly status: number;
  public readonly basicSafetySteps: string[];

  constructor(message: string, status: number, basicSafetySteps: string[] = []) {
    super(message);
    this.name = 'ApiRequestError';
    this.status = status;
    this.basicSafetySteps = basicSafetySteps;
  }
}

const DEFAULT_FALLBACK_STEPS = [
  'End any threatening phone or video call immediately.',
  'Never transfer money for "account verification" or "bail".',
  'Never share OTPs, Aadhaar numbers, passwords, or banking details.',
  'Call India\'s Cyber Fraud Helpline 1930 or report at https://cybercrime.gov.in/.',
];

export async function analyzeScamSubmission(
  payload: AnalyzeRequestPayload
): Promise<ScamAnalysisResult> {
  let response: Response;
  try {
    response = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new ApiRequestError(
      'Unable to connect to the Dhokha Shield AI server. Check your connection and try again.',
      0,
      DEFAULT_FALLBACK_STEPS
    );
  }

  let data: Record<string, unknown> = {};
  try {
    data = (await response.json()) as Record<string, unknown>;
  } catch {
    // Response was not JSON
  }

  if (!response.ok) {
    const errorMsg =
      typeof data.error === 'string'
        ? data.error
        : 'The AI analysis service could not complete this request right now.';
    const steps = Array.isArray(data.basicSafetySteps)
      ? data.basicSafetySteps.filter((s): s is string => typeof s === 'string')
      : DEFAULT_FALLBACK_STEPS;
    throw new ApiRequestError(errorMsg, response.status, steps);
  }

  return data as unknown as ScamAnalysisResult;
}

export async function sendAssistantMessage(
  payload: ChatRequestPayload
): Promise<string> {
  let response: Response;
  try {
    response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new ApiRequestError(
      'Unable to reach the Safety Assistant right now. If someone is pressuring you on a call, hang up and dial 1930.',
      0,
      DEFAULT_FALLBACK_STEPS
    );
  }

  let data: Record<string, unknown> = {};
  try {
    data = (await response.json()) as Record<string, unknown>;
  } catch {
    // Non-JSON response
  }

  if (!response.ok || typeof data.reply !== 'string') {
    const errorMsg =
      typeof data.error === 'string'
        ? data.error
        : 'The Safety Assistant is temporarily unavailable.';
    const steps = Array.isArray(data.basicSafetySteps)
      ? data.basicSafetySteps.filter((s): s is string => typeof s === 'string')
      : DEFAULT_FALLBACK_STEPS;
    throw new ApiRequestError(errorMsg, response.status, steps);
  }

  return data.reply;
}

export async function requestMultilingualSpeech(
  payload: SpeakRequestPayload
): Promise<SpeakResponsePayload> {
  let response: Response;
  try {
    response = await fetch('/api/speak', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new ApiRequestError(
      'Could not connect to the voice service right now.',
      0
    );
  }

  let data: Record<string, unknown> = {};
  try {
    data = (await response.json()) as Record<string, unknown>;
  } catch {
    // Non-JSON response
  }

  if (!response.ok || typeof data.audioBase64 !== 'string') {
    const errorMsg =
      typeof data.error === 'string'
        ? data.error
        : 'Voice audio could not be generated right now.';
    throw new ApiRequestError(errorMsg, response.status);
  }

  return data as unknown as SpeakResponsePayload;
}
