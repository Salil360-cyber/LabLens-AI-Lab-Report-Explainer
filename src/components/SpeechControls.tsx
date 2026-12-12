import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import type { ExplainLanguage } from '../rules';
import {
  cleanTextForSpeech,
  DEFAULT_SPEECH_RATE,
  MARATHI_FALLBACK_NOTE,
  selectVoiceForLanguage,
  SPEECH_RATE_OPTIONS,
} from '../speech';

interface SpeechControlsProps {
  text: string;
  language: ExplainLanguage;
  variant?: 'default' | 'emergency';
}

type PlaybackState = 'idle' | 'speaking' | 'paused';

function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

export function SpeechControls({
  text,
  language,
  variant = 'default',
}: SpeechControlsProps) {
  const [playbackState, setPlaybackState] = useState<PlaybackState>('idle');
  const [rate, setRate] = useState<number>(DEFAULT_SPEECH_RATE);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [showMarathiFallbackNote, setShowMarathiFallbackNote] = useState(false);
  const [unsupportedNotice, setUnsupportedNotice] = useState(false);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const stopSpeech = useCallback(() => {
    activeUtteranceRef.current = null;
    if (isSpeechSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser cancel errors
      }
    }
    setPlaybackState('idle');
  }, []);

  useEffect(() => {
    if (!isSpeechSupported()) {
      return;
    }

    const loadVoices = () => {
      try {
        const list = window.speechSynthesis.getVoices();
        if (list.length > 0) {
          setVoices(list);
        }
      } catch {
        // Ignore browser voice query errors
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
    };
  }, []);

  useEffect(() => {
    stopSpeech();
    setShowMarathiFallbackNote(false);
    return () => {
      stopSpeech();
    };
  }, [text, language, stopSpeech]);

  const startSpeaking = useCallback(
    (selectedRate: number) => {
      if (!isSpeechSupported()) {
        setUnsupportedNotice(true);
        return;
      }

      const cleaned = cleanTextForSpeech(text);
      if (!cleaned) {
        return;
      }

      setUnsupportedNotice(false);

      let availableVoices = voices;
      try {
        const latest = window.speechSynthesis.getVoices();
        if (latest.length > 0) {
          availableVoices = latest;
          if (latest.length !== voices.length) {
            setVoices(latest);
          }
        }
      } catch {
        // Fall back to cached voices
      }

      const selection = selectVoiceForLanguage(availableVoices, language);
      setShowMarathiFallbackNote(selection.usedHindiFallbackForMarathi);

      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }

      const utterance = new window.SpeechSynthesisUtterance(cleaned);
      utterance.lang = selection.lang;
      utterance.rate = selectedRate;
      if (selection.voice) {
        utterance.voice = selection.voice;
      }

      activeUtteranceRef.current = utterance;

      utterance.onstart = () => {
        if (activeUtteranceRef.current === utterance) {
          setPlaybackState('speaking');
        }
      };

      utterance.onpause = () => {
        if (activeUtteranceRef.current === utterance) {
          setPlaybackState('paused');
        }
      };

      utterance.onresume = () => {
        if (activeUtteranceRef.current === utterance) {
          setPlaybackState('speaking');
        }
      };

      utterance.onend = () => {
        if (activeUtteranceRef.current === utterance) {
          activeUtteranceRef.current = null;
          setPlaybackState('idle');
        }
      };

      utterance.onerror = () => {
        if (activeUtteranceRef.current === utterance) {
          activeUtteranceRef.current = null;
          setPlaybackState('idle');
        }
      };

      setPlaybackState('speaking');
      window.speechSynthesis.speak(utterance);
    },
    [language, text, voices]
  );

  const handlePauseResume = () => {
    if (!isSpeechSupported()) {
      return;
    }

    if (playbackState === 'speaking') {
      try {
        window.speechSynthesis.pause();
        setPlaybackState('paused');
      } catch {
        stopSpeech();
      }
    } else if (playbackState === 'paused') {
      try {
        window.speechSynthesis.resume();
        setPlaybackState('speaking');
      } catch {
        startSpeaking(rate);
      }
    }
  };

  const handleSpeedChange = (nextRate: number) => {
    setRate(nextRate);
    if (playbackState === 'speaking' || playbackState === 'paused') {
      startSpeaking(nextRate);
    }
  };

  const isEmergency = variant === 'emergency';

  const primaryButtonClass = isEmergency
    ? 'border-red-300/60 bg-red-600 text-white hover:bg-red-500 focus-visible:outline-red-300'
    : 'border-[#2EC4B6]/45 bg-[#102233]/80 text-[#EFF5FA] hover:border-[#2EC4B6] hover:bg-[#152D42] focus-visible:outline-[#2EC4B6]';

  const secondaryButtonClass = isEmergency
    ? 'border-red-300/40 bg-red-950/60 text-red-100 hover:bg-red-900/70 focus-visible:outline-red-300'
    : 'border-white/15 bg-white/5 text-[#CFE0EE] hover:bg-white/10 focus-visible:outline-[#2EC4B6]';

  const speedGroupClass = isEmergency
    ? 'border border-red-300/25 bg-red-950/50'
    : 'border border-white/10 bg-[#0B1620]/70';
  const speedActiveClass = isEmergency
    ? 'bg-red-500/35 text-white'
    : 'bg-[#2EC4B6] text-[#07131C]';
  const speedInactiveClass = isEmergency
    ? 'text-red-100/80 hover:text-white'
    : 'text-[#9BB0C4] hover:text-[#F3F8FC]';

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        {playbackState === 'idle' ? (
          <button
            type="button"
            onClick={() => startSpeaking(rate)}
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${primaryButtonClass}`}
          >
            <Volume2
              className={`h-4 w-4 shrink-0 ${isEmergency ? 'text-white' : 'text-[#2EC4B6]'}`}
              aria-hidden="true"
            />
            <span>Listen</span>
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={handlePauseResume}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${primaryButtonClass}`}
            >
              {playbackState === 'paused' ? (
                <>
                  <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={stopSpeech}
              className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${secondaryButtonClass}`}
            >
              <Square className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Stop</span>
            </button>
          </>
        )}

        {/* Speed Control (0.9x default, plus 0.8x, 1x, 1.2x) */}
        <div
          role="group"
          aria-label="Reading speed"
          className={`inline-flex items-center gap-0.5 rounded-lg p-1 ${speedGroupClass}`}
        >
          {SPEECH_RATE_OPTIONS.map((option) => {
            const isSelected = rate === option.value;
            return (
              <button
                key={option.label}
                type="button"
                onClick={() => handleSpeedChange(option.value)}
                aria-pressed={isSelected}
                aria-label={`Speed ${option.label}${option.value === DEFAULT_SPEECH_RATE ? ' (default)' : ''}`}
                className={`min-h-[36px] rounded-md px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] ${
                  isSelected ? speedActiveClass : speedInactiveClass
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {showMarathiFallbackNote && (
        <p
          role="status"
          className={`text-xs font-medium leading-relaxed ${
            isEmergency ? 'text-red-100' : 'text-[#9BB0C4]'
          }`}
        >
          {MARATHI_FALLBACK_NOTE}
        </p>
      )}

      {unsupportedNotice && (
        <p
          role="status"
          className={`text-xs font-medium leading-relaxed ${
            isEmergency ? 'text-red-100' : 'text-[#9BB0C4]'
          }`}
        >
          Read-aloud is not supported in this browser.
        </p>
      )}
    </div>
  );
}
