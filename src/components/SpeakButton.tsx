import { useEffect, useState } from 'react';
import { Square, Volume2 } from 'lucide-react';
import {
  isSpeechSynthesisSupported,
  speakText,
  stopSpeaking,
} from '../utils/speech';

interface SpeakButtonProps {
  text: string;
  label?: string;
  stopLabel?: string;
  lang?: string;
  seniorMode?: boolean;
  className?: string;
}

export function SpeakButton({
  text,
  label = 'Read Aloud',
  stopLabel = 'Stop Reading',
  lang = 'en-IN',
  seniorMode = false,
  className = '',
}: SpeakButtonProps) {
  const [speaking, setSpeaking] = useState(false);
  const supported = isSpeechSynthesisSupported();

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  if (!supported) {
    return null;
  }

  const handleToggle = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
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
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={speaking}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
        seniorMode ? 'px-5 py-3 text-base' : 'px-3.5 py-2 text-sm'
      } ${
        speaking
          ? 'bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-black dark:border-white'
          : 'bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-900'
      } ${className}`}
    >
      {speaking ? (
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
