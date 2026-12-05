import { useEffect, useRef, useState } from 'react';
import { Loader2, Square, Volume2 } from 'lucide-react';
import { requestMultilingualSpeech } from '../services/api';
import type { LanguageCode } from '../types/fraud';
import {
  isSpeechSynthesisSupported,
  playBase64Audio,
  speakText,
  stopSpeaking,
} from '../utils/speech';

interface SpeakButtonProps {
  text: string;
  label?: string;
  stopLabel?: string;
  lang?: string;
  languageCode?: LanguageCode;
  sourceLanguage?: LanguageCode;
  seniorMode?: boolean;
  className?: string;
}

function inferLanguageCode(lang?: string): LanguageCode {
  if (!lang) return 'en';
  const lower = lang.toLowerCase();
  if (lower.startsWith('kn')) return 'kn';
  if (lower.startsWith('hi')) return 'hi';
  if (lower.startsWith('ta')) return 'ta';
  if (lower.startsWith('te')) return 'te';
  return 'en';
}

export function SpeakButton({
  text,
  label = 'Read Aloud',
  stopLabel = 'Stop Reading',
  lang = 'en-IN',
  languageCode,
  sourceLanguage,
  seniorMode = false,
  className = '',
}: SpeakButtonProps) {
  const [speaking, setSpeaking] = useState(false);
  const [loading, setLoading] = useState(false);
  const requestIdRef = useRef(0);
  const resolvedLang = languageCode ?? inferLanguageCode(lang);

  useEffect(() => {
    return () => {
      requestIdRef.current += 1;
      stopSpeaking();
    };
  }, []);

  const handleToggle = async () => {
    if (speaking || loading) {
      requestIdRef.current += 1;
      stopSpeaking();
      setSpeaking(false);
      setLoading(false);
      return;
    }

    const reqId = requestIdRef.current + 1;
    requestIdRef.current = reqId;
    setLoading(true);

    try {
      const res = await requestMultilingualSpeech({
        text,
        language: resolvedLang,
        sourceLanguage,
        seniorMode,
      });

      if (requestIdRef.current !== reqId) return;
      setLoading(false);

      const started = playBase64Audio(res.audioBase64, res.mimeType, {
        onStart: () => {
          if (requestIdRef.current === reqId) setSpeaking(true);
        },
        onEnd: () => {
          if (requestIdRef.current === reqId) setSpeaking(false);
        },
        onError: () => {
          if (requestIdRef.current === reqId) setSpeaking(false);
        },
      });
      if (started) {
        setSpeaking(true);
      }
    } catch {
      if (requestIdRef.current !== reqId) return;
      setLoading(false);
      if (isSpeechSynthesisSupported()) {
        const started = speakText(text, {
          lang,
          rate: seniorMode ? 0.88 : 0.96,
          onStart: () => setSpeaking(true),
          onEnd: () => setSpeaking(false),
          onError: () => setSpeaking(false),
        });
        if (started) {
          setSpeaking(true);
        }
      }
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleToggle()}
      aria-pressed={speaking}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
        seniorMode ? 'px-5 py-3 text-base' : 'px-3.5 py-2 text-sm'
      } ${
        speaking || loading
          ? 'bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-black dark:border-white'
          : 'bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-900'
      } ${className}`}
    >
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </>
      ) : speaking ? (
        <>
          <Square className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{stopLabel}</span>
        </>
      ) : (
        <>
          <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
