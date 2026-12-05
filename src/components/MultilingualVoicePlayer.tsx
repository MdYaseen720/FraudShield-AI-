import { useEffect, useRef, useState } from 'react';
import { Loader2, Square, Volume2 } from 'lucide-react';
import { getLanguageOption, SUPPORTED_LANGUAGES } from '../i18n/translations';
import { requestMultilingualSpeech } from '../services/api';
import type { LanguageCode, ScamAnalysisResult } from '../types/fraud';
import { playBase64Audio, speakText, stopSpeaking } from '../utils/speech';

interface MultilingualVoicePlayerProps {
  analysis: ScamAnalysisResult;
  activeLanguage: LanguageCode;
  seniorMode: boolean;
}

interface CachedAudio {
  audioBase64: string;
  mimeType: string;
  spokenText: string;
}

const SECTION_COPY: Record<
  LanguageCode,
  {
    title: string;
    subtitle: string;
    stopBtn: string;
    loading: string;
    playingPrefix: string;
    captionLabel: string;
  }
> = {
  en: {
    title: 'Listen to Results in Any Language',
    subtitle: 'Tap any language below to hear the risk warning and immediate safety steps spoken aloud.',
    stopBtn: 'Stop Voice',
    loading: 'Preparing voice...',
    playingPrefix: 'Speaking in',
    captionLabel: 'Spoken Summary',
  },
  kn: {
    title: 'ಯಾವುದೇ ಭಾಷೆಯಲ್ಲಿ ಫಲಿತಾಂಶ ಕೇಳಿ',
    subtitle: 'ಅಪಾಯದ ಎಚ್ಚರಿಕೆ ಮತ್ತು ಸುರಕ್ಷತಾ ಕ್ರಮಗಳನ್ನು ಕೇಳಲು ಕೆಳಗಿನ ಯಾವುದೇ ಭಾಷೆಯನ್ನು ಒತ್ತಿರಿ.',
    stopBtn: 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ',
    loading: 'ಧ್ವನಿ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...',
    playingPrefix: 'ಮಾತನಾಡುತ್ತಿದೆ:',
    captionLabel: 'ಧ್ವನಿ ಸಾರಾಂಶ',
  },
  hi: {
    title: 'किसी भी भाषा में परिणाम सुनें',
    subtitle: 'खतरे की चेतावनी और तुरंत सुरक्षा कदम सुनने के लिए नीचे किसी भी भाषा पर टैप करें।',
    stopBtn: 'आवाज़ रोकें',
    loading: 'आवाज़ तैयार हो रही है...',
    playingPrefix: 'बोल रहा है:',
    captionLabel: 'बोला गया सारांश',
  },
  ta: {
    title: 'எந்த மொழியிலும் முடிவுகளைக் கேளுங்கள்',
    subtitle: 'ஆபத்து எச்சரிக்கை மற்றும் பாதுகாப்பு படிகளைக் கேட்க கீழே உள்ள எந்த மொழியையும் தட்டவும்.',
    stopBtn: 'குரலை நிறுத்து',
    loading: 'குரல் தயாராகிறது...',
    playingPrefix: 'பேசுகிறது:',
    captionLabel: 'குரல் சுருக்கம்',
  },
  te: {
    title: 'ఏ భాషలోనైనా ఫలితాలను వినండి',
    subtitle: 'ప్రమాద హెచ్చరిక మరియు భద్రతా చర్యలను వినడానికి క్రింది ఏ భాషనైనా నొక్కండి.',
    stopBtn: 'వాయిస్ ఆపండి',
    loading: 'వాయిస్ సిద్ధమవుతోంది...',
    playingPrefix: 'మాట్లాడుతోంది:',
    captionLabel: 'వాయిస్ సారాంశం',
  },
};

export function buildAnalysisVoiceBriefing(analysis: ScamAnalysisResult): string {
  const actionsText =
    analysis.recommendedActions.length > 0
      ? `Immediate safety steps: ${analysis.recommendedActions
          .slice(0, 3)
          .map((step, i) => `Step ${i + 1}: ${step}`)
          .join(' ')}`
      : '';

  return [
    `Estimated scam risk is ${analysis.riskLevel}, score ${analysis.riskScore} out of 100. This is an AI estimate, not a guarantee.`,
    `Suspected category: ${analysis.scamType}.`,
    analysis.summary,
    actionsText,
    'If you feel pressured or lost money, hang up immediately and call India cyber fraud helpline 1930.',
  ]
    .filter(Boolean)
    .join(' ');
}

export function MultilingualVoicePlayer({
  analysis,
  activeLanguage,
  seniorMode,
}: MultilingualVoicePlayerProps) {
  const copy = SECTION_COPY[activeLanguage] ?? SECTION_COPY.en;
  const cacheRef = useRef<Map<string, CachedAudio>>(new Map());
  const requestIdRef = useRef(0);

  const [loadingLang, setLoadingLang] = useState<LanguageCode | null>(null);
  const [playingLang, setPlayingLang] = useState<LanguageCode | null>(null);
  const [activeCaption, setActiveCaption] = useState<{
    lang: LanguageCode;
    text: string;
  } | null>(null);
  const [voiceError, setVoiceError] = useState<string | null>(null);

  useEffect(() => {
    // Stop audio and clear caption when a brand-new analysis loads
    stopSpeaking();
    setLoadingLang(null);
    setPlayingLang(null);
    setActiveCaption(null);
    setVoiceError(null);
    return () => {
      stopSpeaking();
    };
  }, [analysis.analyzedAt]);

  const handleStop = () => {
    requestIdRef.current += 1;
    stopSpeaking();
    setLoadingLang(null);
    setPlayingLang(null);
  };

  const handlePlayLanguage = async (targetLang: LanguageCode) => {
    if (playingLang === targetLang && !loadingLang) {
      handleStop();
      return;
    }

    const reqId = requestIdRef.current + 1;
    requestIdRef.current = reqId;
    stopSpeaking();
    setVoiceError(null);
    setPlayingLang(null);

    const cacheKey = `${analysis.analyzedAt}:${targetLang}:${seniorMode ? 'senior' : 'std'}`;
    const cached = cacheRef.current.get(cacheKey);

    if (cached) {
      setActiveCaption({ lang: targetLang, text: cached.spokenText });
      playBase64Audio(cached.audioBase64, cached.mimeType, {
        onStart: () => {
          if (requestIdRef.current === reqId) setPlayingLang(targetLang);
        },
        onEnd: () => {
          if (requestIdRef.current === reqId) setPlayingLang(null);
        },
        onError: () => {
          if (requestIdRef.current === reqId) {
            setPlayingLang(null);
            setVoiceError('Audio playback was interrupted. Tap the language button to try again.');
          }
        },
      });
      return;
    }

    setLoadingLang(targetLang);
    const baseScript = buildAnalysisVoiceBriefing(analysis);

    try {
      const res = await requestMultilingualSpeech({
        text: baseScript,
        language: targetLang,
        sourceLanguage: analysis.language ?? 'en',
        seniorMode,
      });

      if (requestIdRef.current !== reqId) return;

      cacheRef.current.set(cacheKey, {
        audioBase64: res.audioBase64,
        mimeType: res.mimeType,
        spokenText: res.spokenText,
      });

      setLoadingLang(null);
      setActiveCaption({ lang: targetLang, text: res.spokenText });

      playBase64Audio(res.audioBase64, res.mimeType, {
        onStart: () => {
          if (requestIdRef.current === reqId) setPlayingLang(targetLang);
        },
        onEnd: () => {
          if (requestIdRef.current === reqId) setPlayingLang(null);
        },
        onError: () => {
          if (requestIdRef.current === reqId) {
            setPlayingLang(null);
            // Graceful fallback to browser speech synthesis
            const locale = getLanguageOption(targetLang).speechLocale;
            speakText(res.spokenText, {
              lang: locale,
              rate: seniorMode ? 0.88 : 0.96,
              onStart: () => setPlayingLang(targetLang),
              onEnd: () => setPlayingLang(null),
              onError: () => setPlayingLang(null),
            });
          }
        },
      });
    } catch {
      if (requestIdRef.current !== reqId) return;
      setLoadingLang(null);

      // Graceful fallback to Browser Speech Synthesis if server TTS is unreachable
      const locale = getLanguageOption(targetLang).speechLocale;
      const started = speakText(baseScript, {
        lang: locale,
        rate: seniorMode ? 0.88 : 0.96,
        onStart: () => setPlayingLang(targetLang),
        onEnd: () => setPlayingLang(null),
        onError: () => {
          setPlayingLang(null);
          setVoiceError('Could not play voice audio right now. Please try again in a moment.');
        },
      });
      if (!started) {
        setVoiceError('Voice playback is temporarily unavailable on this device.');
      }
    }
  };

  return (
    <section
      aria-label="Listen to analysis in any language"
      className="rounded-xl bg-white dark:bg-[#0D0D0F] border border-neutral-200 dark:border-neutral-800 p-4 sm:p-6 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <Volume2
            className="w-5 h-5 text-neutral-950 dark:text-white shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-0.5">
            <h2 className="font-display text-base sm:text-lg font-bold text-neutral-950 dark:text-white">
              {copy.title}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
              {copy.subtitle}
            </p>
          </div>
        </div>

        {(playingLang || loadingLang) && (
          <button
            type="button"
            onClick={handleStop}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-white bg-red-600 hover:bg-red-700 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <Square className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.stopBtn}</span>
          </button>
        )}
      </div>

      {/* 5-Language Voice Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
        {SUPPORTED_LANGUAGES.map((opt) => {
          const isLoading = loadingLang === opt.code;
          const isPlaying = playingLang === opt.code;

          return (
            <button
              key={opt.code}
              type="button"
              onClick={() => void handlePlayLanguage(opt.code)}
              disabled={loadingLang !== null && !isLoading}
              aria-pressed={isPlaying}
              aria-label={`Listen in ${opt.englishName} (${opt.nativeLabel})`}
              className={`flex items-center justify-center gap-2 rounded-lg border font-semibold transition-colors whitespace-nowrap ${
                seniorMode ? 'px-4 py-3.5 text-base' : 'px-3.5 py-2.5 text-sm'
              } ${
                isPlaying || isLoading
                  ? 'bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-black dark:border-white'
                  : 'bg-neutral-50 dark:bg-black text-neutral-950 dark:text-white border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-900'
              } disabled:opacity-50`}
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
              ) : isPlaying ? (
                <Square className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>{opt.nativeLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Live Status / Spoken Caption */}
      {loadingLang && (
        <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
          {copy.loading} ({getLanguageOption(loadingLang).nativeLabel})
        </p>
      )}

      {voiceError && (
        <p role="alert" className="text-xs sm:text-sm text-red-700 dark:text-red-400">
          {voiceError}
        </p>
      )}

      {activeCaption && !loadingLang && (
        <div className="rounded-lg bg-neutral-50 dark:bg-black border border-neutral-200 dark:border-neutral-800 p-3.5 sm:p-4 space-y-1">
          <p className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">
            {playingLang
              ? `${copy.playingPrefix} ${getLanguageOption(playingLang).nativeLabel}`
              : `${copy.captionLabel} (${getLanguageOption(activeCaption.lang).nativeLabel})`}
          </p>
          <p
            className={`text-neutral-900 dark:text-neutral-100 leading-relaxed ${
              seniorMode ? 'text-base sm:text-lg' : 'text-sm'
            }`}
          >
            {activeCaption.text}
          </p>
        </div>
      )}
    </section>
  );
}
