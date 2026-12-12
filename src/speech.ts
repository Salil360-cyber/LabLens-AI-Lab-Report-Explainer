import type { ExplainLanguage } from './rules';

export const SPEECH_LANG_CODES: Record<ExplainLanguage, string> = {
  English: 'en-IN',
  Hindi: 'hi-IN',
  Marathi: 'mr-IN',
};

export const MARATHI_FALLBACK_NOTE =
  'Marathi voice not available on this device, reading in Hindi voice';

export const DEFAULT_SPEECH_RATE = 0.9;

export const SPEECH_RATE_OPTIONS: readonly { value: number; label: string }[] =
  [
    { value: 0.8, label: '0.8x' },
    { value: 0.9, label: '0.9x' },
    { value: 1, label: '1x' },
    { value: 1.2, label: '1.2x' },
  ];

export interface VoiceSelectionResult {
  voice: SpeechSynthesisVoice | null;
  lang: string;
  usedHindiFallbackForMarathi: boolean;
}

function normalizeLangTag(lang: string): string {
  return lang.trim().toLowerCase().replace(/_/g, '-');
}

function findMatchingVoice(
  voices: readonly SpeechSynthesisVoice[],
  exactTag: string,
  prefix: string,
  nameHint?: string
): SpeechSynthesisVoice | null {
  const exact = voices.find((v) => normalizeLangTag(v.lang) === exactTag);
  if (exact) {
    return exact;
  }

  const byPrefix = voices.find((v) => {
    const normalized = normalizeLangTag(v.lang);
    return normalized === prefix || normalized.startsWith(`${prefix}-`);
  });
  if (byPrefix) {
    return byPrefix;
  }

  if (nameHint) {
    const hintLower = nameHint.toLowerCase();
    const byName = voices.find((v) => v.name.toLowerCase().includes(hintLower));
    if (byName) {
      return byName;
    }
  }

  return null;
}

/**
 * Picks an installed speechSynthesis voice for English (en-IN), Hindi (hi-IN),
 * or Marathi (mr-IN). If Marathi is requested and no Marathi voice exists on
 * the device, falls back to a Hindi voice and flags usedHindiFallbackForMarathi.
 */
export function selectVoiceForLanguage(
  voices: readonly SpeechSynthesisVoice[],
  language: ExplainLanguage
): VoiceSelectionResult {
  if (language === 'English') {
    const voice = findMatchingVoice(voices, 'en-in', 'en', 'india');
    return {
      voice,
      lang: SPEECH_LANG_CODES.English,
      usedHindiFallbackForMarathi: false,
    };
  }

  if (language === 'Hindi') {
    const voice = findMatchingVoice(voices, 'hi-in', 'hi', 'hindi');
    return {
      voice,
      lang: SPEECH_LANG_CODES.Hindi,
      usedHindiFallbackForMarathi: false,
    };
  }

  // Marathi: prefer mr-IN / mr, otherwise fall back to Hindi (hi-IN)
  const marathiVoice = findMatchingVoice(voices, 'mr-in', 'mr', 'marathi');
  if (marathiVoice) {
    return {
      voice: marathiVoice,
      lang: SPEECH_LANG_CODES.Marathi,
      usedHindiFallbackForMarathi: false,
    };
  }

  const hindiFallback = findMatchingVoice(voices, 'hi-in', 'hi', 'hindi');
  return {
    voice: hindiFallback,
    lang: SPEECH_LANG_CODES.Hindi,
    usedHindiFallbackForMarathi: true,
  };
}

export function cleanTextForSpeech(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^#+\s*/gm, '')
    .replace(/\r?\n{2,}/g, '. ')
    .replace(/\r?\n/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}
