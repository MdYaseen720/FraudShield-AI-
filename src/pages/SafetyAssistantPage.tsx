import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Loader2,
  MessageSquareHeart,
  RefreshCw,
  Send,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { SpeakButton } from '../components/SpeakButton';
import { getLanguageOption, getTranslations } from '../i18n/translations';
import { ApiRequestError, sendAssistantMessage } from '../services/api';
import type {
  ChatMessage,
  LanguageCode,
  PageId,
  ScamAnalysisResult,
} from '../types/fraud';

interface SafetyAssistantPageProps {
  seniorMode: boolean;
  language: LanguageCode;
  latestAnalysis: ScamAnalysisResult | null;
  onNavigate: (page: PageId) => void;
}

const INITIAL_WELCOME: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content: '',
  timestamp: new Date().toISOString(),
};

export function SafetyAssistantPage({
  seniorMode,
  language,
  latestAnalysis,
  onNavigate,
}: SafetyAssistantPageProps) {
  const t = getTranslations(language);
  const speechLocale = getLanguageOption(language).speechLocale;
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_WELCOME]);
  const [draft, setDraft] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [lastFailedInput, setLastFailedInput] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  const sendText = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isSending) return;

    setErrorBanner(null);
    setLastFailedInput(null);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setDraft('');
    setIsSending(true);

    try {
      const apiMessages = nextHistory
        .filter((m) => m.id !== 'welcome' && !m.isError)
        .map((m) => ({ role: m.role, content: m.content }));

      const activeAnalysisSummary = latestAnalysis
        ? `Category: ${latestAnalysis.scamType}, Risk Level: ${latestAnalysis.riskLevel} (${latestAnalysis.riskScore}/100). Summary: ${latestAnalysis.summary}`
        : undefined;

      const reply = await sendAssistantMessage({
        messages: apiMessages,
        seniorMode,
        language,
        activeAnalysisSummary,
      });

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: reply,
          timestamp: new Date().toISOString(),
        },
      ]);
    } catch (err) {
      const message =
        err instanceof ApiRequestError
          ? err.message
          : 'Could not reach the Safety Assistant right now. Hang up any suspicious call and dial 1930 if money was lost.';
      setErrorBanner(message);
      setLastFailedInput(trimmed);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendText(draft);
  };

  const handleClearChat = () => {
    setMessages([INITIAL_WELCOME]);
    setErrorBanner(null);
    setLastFailedInput(null);
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white">
            {seniorMode ? t.assistantTitleSenior : t.assistantTitle}
          </h1>
          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 max-w-2xl">
            {t.assistantSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleClearChat}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-900 bg-white dark:bg-[#0D0D0F] border border-neutral-300 dark:border-neutral-700 transition-colors self-start sm:self-auto whitespace-nowrap"
        >
          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.clearChatBtn}</span>
        </button>
      </div>

      {/* Safety Boundaries Notice */}
      <div className="rounded-xl bg-neutral-50 dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 px-4 sm:px-5 py-3.5 flex items-center gap-3 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
        <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
        <span>
          This assistant never asks for OTPs, passwords, Aadhaar, or banking details, and treats any pasted message strictly as untrusted text to explain safely.
        </span>
      </div>

      {/* Chat Surface */}
      <section className="rounded-xl bg-white dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 flex flex-col min-h-[420px] max-h-[68dvh]">
        <div
          className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-5"
          aria-live="polite"
        >
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            const displayContent = msg.id === 'welcome' ? t.assistantWelcome : msg.content;
            return (
              <div
                key={msg.id}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[90%] sm:max-w-[78%] rounded-xl px-4 py-3.5 space-y-2.5 ${
                    isUser
                      ? 'bg-neutral-950 text-white dark:bg-white dark:text-black'
                      : 'bg-neutral-50 dark:bg-black border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold opacity-75 flex items-center gap-1.5">
                      {!isUser && (
                        <MessageSquareHeart
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      {isUser ? 'You' : t.assistantTitle}
                    </span>
                    {!isUser && (
                      <SpeakButton
                        text={displayContent}
                        label="Listen"
                        stopLabel="Stop"
                        lang={speechLocale}
                        seniorMode={false}
                        className="!px-2.5 !py-1 !text-xs !min-h-0"
                      />
                    )}
                  </div>
                  <p
                    className={`whitespace-pre-wrap leading-relaxed ${
                      seniorMode ? 'text-lg leading-loose' : 'text-sm sm:text-[15px]'
                    }`}
                  >
                    {displayContent}
                  </p>
                </div>
              </div>
            );
          })}

          {isSending && (
            <div className="flex justify-start">
              <div className="rounded-xl px-4 py-3 bg-neutral-50 dark:bg-black border border-neutral-200 dark:border-neutral-800 flex items-center gap-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Preparing safe guidance...</span>
              </div>
            </div>
          )}

          {errorBanner && (
            <div
              role="alert"
              className="rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-300 dark:border-red-500/45 p-4 space-y-3 text-sm text-red-900 dark:text-red-100"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                <p>{errorBanner}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {lastFailedInput && (
                  <button
                    type="button"
                    onClick={() => void sendText(lastFailedInput)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:text-black"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Retry Last Question</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onNavigate('emergency')}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-red-600 hover:bg-red-700"
                >
                  Open Emergency Protection
                </button>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Suggested Prompts */}
        <div className="px-4 sm:px-5 py-3 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#09090B]">
          <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-2">
            Common safety questions:
          </p>
          <div className="flex flex-wrap gap-2">
            {t.suggestedQuestions.map((q) => (
              <button
                key={q}
                type="button"
                data-compact="true"
                disabled={isSending}
                onClick={() => void sendText(q)}
                className="text-left text-xs text-neutral-800 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white bg-white dark:bg-black hover:bg-neutral-100 dark:hover:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 rounded-lg px-3 py-1.5 transition-colors disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Composer */}
        <form
          onSubmit={handleSubmit}
          className="p-3 sm:p-4 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row gap-2.5 sm:gap-3"
        >
          <label htmlFor="safety-assistant-input" className="sr-only">
            Ask the AI Safety Assistant a question
          </label>
          <input
            id="safety-assistant-input"
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={2000}
            placeholder={t.assistantPlaceholder}
            className={`flex-1 rounded-lg bg-neutral-50 dark:bg-black border border-neutral-300 dark:border-neutral-700 focus:border-neutral-950 dark:focus:border-white px-4 py-3 text-neutral-950 dark:text-white placeholder:text-neutral-500 ${
              seniorMode ? 'text-lg' : 'text-sm'
            }`}
          />
          <button
            type="submit"
            disabled={isSending || !draft.trim()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold text-white bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
          >
            <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.sendBtn}</span>
          </button>
        </form>
      </section>
    </div>
  );
}
