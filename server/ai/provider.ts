import type {
  AnalyzeRequestPayload,
  ChatRequestPayload,
  ScamAnalysisResult,
} from '../../src/types/fraud';
import { GeminiScamProvider } from './geminiProvider';

/**
 * Modular AI provider interface.
 * Swap Gemini for another vision/text provider by implementing this contract
 * and registering it in createAIProvider().
 */
export interface AIProvider {
  readonly name: string;
  analyzeScam(payload: AnalyzeRequestPayload): Promise<ScamAnalysisResult>;
  chatSafetyAssistant(payload: ChatRequestPayload): Promise<string>;
}

export class AIProviderError extends Error {
  public readonly statusCode: number;
  public readonly userMessage: string;

  constructor(message: string, userMessage: string, statusCode = 503) {
    super(message);
    this.name = 'AIProviderError';
    this.userMessage = userMessage;
    this.statusCode = statusCode;
  }
}

export function createAIProvider(): AIProvider {
  const providerKey = (process.env.AI_PROVIDER || 'gemini').toLowerCase();
  switch (providerKey) {
    case 'gemini':
    default:
      return new GeminiScamProvider();
  }
}
