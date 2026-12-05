/**
 * Unified speech playback utility supporting high-clarity multilingual AI audio
 * (WAV from Gemini TTS) as well as Browser Speech Synthesis fallback.
 */

let activeAudioElement: HTMLAudioElement | null = null;
let activeAudioUrl: string | null = null;

export function isSpeechSynthesisSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

export function stopSpeaking(): void {
  if (activeAudioElement) {
    try {
      activeAudioElement.pause();
      activeAudioElement.currentTime = 0;
    } catch {
      // Ignore playback pause errors
    }
    activeAudioElement = null;
  }

  if (activeAudioUrl) {
    try {
      URL.revokeObjectURL(activeAudioUrl);
    } catch {
      // Ignore revoke errors
    }
    activeAudioUrl = null;
  }

  if (!isSpeechSynthesisSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser speech synthesis cancellation errors
  }
}

export function playBase64Audio(
  base64Audio: string,
  mimeType = 'audio/wav',
  options?: {
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  }
): boolean {
  if (typeof window === 'undefined' || !base64Audio) {
    return false;
  }

  stopSpeaking();

  try {
    const binary = window.atob(base64Audio);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: mimeType || 'audio/wav' });
    const objectUrl = URL.createObjectURL(blob);
    const audio = new Audio(objectUrl);

    activeAudioElement = audio;
    activeAudioUrl = objectUrl;

    audio.onplay = () => options?.onStart?.();
    audio.onended = () => {
      if (activeAudioElement === audio) {
        stopSpeaking();
      }
      options?.onEnd?.();
    };
    audio.onerror = () => {
      if (activeAudioElement === audio) {
        stopSpeaking();
      }
      options?.onError?.();
    };

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        if (activeAudioElement === audio) {
          stopSpeaking();
        }
        options?.onError?.();
      });
    }
    return true;
  } catch {
    stopSpeaking();
    options?.onError?.();
    return false;
  }
}

export function speakText(
  text: string,
  options?: {
    lang?: string;
    rate?: number;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  }
): boolean {
  if (!isSpeechSynthesisSupported() || !text.trim()) {
    return false;
  }

  try {
    stopSpeaking();
    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = options?.lang ?? 'en-IN';
    utterance.rate = options?.rate ?? 0.92;
    utterance.pitch = 1;

    utterance.onstart = () => options?.onStart?.();
    utterance.onend = () => options?.onEnd?.();
    utterance.onerror = () => options?.onError?.();

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    options?.onError?.();
    return false;
  }
}
