let audioUnlocked = false;
let currentUtterance: SpeechSynthesisUtterance | null = null;

function pickThaiVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const exactThai = voices.find((v) => v.lang.toLowerCase() === 'th-th');
  if (exactThai) return exactThai;

  const prefixThai = voices.find((v) => v.lang.toLowerCase().startsWith('th'));
  return prefixThai ?? null;
}

/**
 * Unlocks Web Speech Audio and Web Audio playback on user gesture ("เริ่มเรียน").
 */
export function unlockSpeechAudio(): void {
  if (typeof window === 'undefined') return;

  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      gain.gain.value = 0.0001;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.01);
    }
  } catch {
    // Ignore audio context restriction errors
  }

  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const primer = new SpeechSynthesisUtterance(' ');
      primer.lang = 'th-TH';
      primer.volume = 0;
      primer.rate = 1;
      window.speechSynthesis.speak(primer);
      audioUnlocked = true;
    } catch {
      // Ignore synthesis errors
    }
  }
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function isAudioUnlocked(): boolean {
  return audioUnlocked;
}

export function stopSpeech(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
  currentUtterance = null;
}

export interface SpeakOptions {
  isMuted?: boolean;
  rate?: number;
  onStart?: () => void;
  onEnd?: () => void;
}

export function speakThai(text: string, options: SpeakOptions = {}): void {
  const { isMuted = false, rate = 0.96, onStart, onEnd } = options;
  if (isMuted || !text.trim() || !isSpeechSupported()) {
    onEnd?.();
    return;
  }

  try {
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'th-TH';
    utterance.rate = rate;
    utterance.pitch = 1;

    const thaiVoice = pickThaiVoice();
    if (thaiVoice) {
      utterance.voice = thaiVoice;
    }

    utterance.onstart = () => {
      onStart?.();
    };
    utterance.onend = () => {
      if (currentUtterance === utterance) {
        currentUtterance = null;
      }
      onEnd?.();
    };
    utterance.onerror = () => {
      if (currentUtterance === utterance) {
        currentUtterance = null;
      }
      onEnd?.();
    };

    currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  } catch {
    onEnd?.();
  }
}
