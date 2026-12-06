import { useCallback, useEffect, useRef, useState } from 'react';
import { ResolvedAudioEntry } from '../data/reciters';
import { validateLoopTimestamps } from '../utils/time';

export type PlaybackMode = 'surah_repeat' | 'custom_loop';
export type RepeatTarget = 1 | 2 | 3 | 5 | 'unlimited' | number;

export interface CustomLoopConfig {
  startInput: string;
  endInput: string;
  appliedStartSec: number | null;
  appliedEndSec: number | null;
  isActive: boolean;
  cycleCount: number;
  error: string | null;
  notice: string | null;
}

interface UseQuranAudioOptions {
  resolvedAudio: ResolvedAudioEntry;
  playbackMode: PlaybackMode;
  repeatTarget: RepeatTarget;
  autoAdvanceOnPlayOnce: boolean;
  onRequestNextSurah: () => void;
  initialLoopStart?: string;
  initialLoopEnd?: string;
  onPersistLoopTimestamps?: (start: string, end: string) => void;
}

export function useQuranAudio({
  resolvedAudio,
  playbackMode,
  repeatTarget,
  autoAdvanceOnPlayOnce,
  onRequestNextSurah,
  initialLoopStart = '00:00:00',
  initialLoopEnd = '00:00:30',
  onPersistLoopTimestamps,
}: UseQuranAudioOptions) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const isSeekingLoopRef = useRef<boolean>(false);
  const usingFallbackRef = useRef<boolean>(false);
  const shouldAutoPlayOnSwitchRef = useRef<boolean>(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [currentIteration, setCurrentIteration] = useState(1);

  const [customLoop, setCustomLoop] = useState<CustomLoopConfig>({
    startInput: initialLoopStart,
    endInput: initialLoopEnd,
    appliedStartSec: null,
    appliedEndSec: null,
    isActive: false,
    cycleCount: 0,
    error: null,
    notice: null,
  });

  // Keep latest values in refs for rAF & event listeners without re-binding audio element
  const modeRef = useRef(playbackMode);
  modeRef.current = playbackMode;

  const repeatTargetRef = useRef(repeatTarget);
  repeatTargetRef.current = repeatTarget;

  const currentIterationRef = useRef(currentIteration);
  currentIterationRef.current = currentIteration;

  const autoAdvanceRef = useRef(autoAdvanceOnPlayOnce);
  autoAdvanceRef.current = autoAdvanceOnPlayOnce;

  const nextSurahRef = useRef(onRequestNextSurah);
  nextSurahRef.current = onRequestNextSurah;

  const customLoopRef = useRef(customLoop);
  customLoopRef.current = customLoop;

  const resolvedAudioRef = useRef(resolvedAudio);
  resolvedAudioRef.current = resolvedAudio;

  const stopRaf = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const performLoopSeekBack = useCallback((audio: HTMLAudioElement, startSec: number) => {
    if (isSeekingLoopRef.current) return;
    isSeekingLoopRef.current = true;
    try {
      audio.currentTime = startSec;
      setCurrentTime(startSec);
      setCustomLoop((prev) => ({
        ...prev,
        cycleCount: prev.cycleCount + 1,
      }));
      if (audio.paused) {
        void audio.play().catch(() => {
          // Ignore interruption if user paused simultaneously
        });
      }
    } finally {
      window.setTimeout(() => {
        isSeekingLoopRef.current = false;
      }, 60);
    }
  }, []);

  // Initialize single HTML5 Audio instance once
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.crossOrigin = 'anonymous';
    audioRef.current = audio;

    const handleLoadStart = () => {
      if (audio.src) {
        setIsLoading(true);
        setAudioError(null);
      }
    };

    const handleLoadedMetadata = () => {
      const dur = Number.isFinite(audio.duration) ? audio.duration : 0;
      setDuration(dur);
      setIsLoading(false);

      // Re-validate any preserved timestamp inputs against the new audio duration
      setCustomLoop((prev) => {
        if (prev.appliedStartSec !== null && prev.appliedEndSec !== null && dur > 0) {
          if (prev.appliedEndSec > dur) {
            return {
              ...prev,
              appliedStartSec: null,
              appliedEndSec: null,
              isActive: false,
              cycleCount: 0,
              notice: 'Saved loop range exceeds this Surah duration and was cleared.',
            };
          }
        }
        return prev;
      });
    };

    const handleCanPlay = () => {
      setIsLoading(false);
      if (shouldAutoPlayOnSwitchRef.current && audio.paused) {
        shouldAutoPlayOnSwitchRef.current = false;
        void audio.play().catch(() => {
          setIsPlaying(false);
        });
      }
    };

    const handleWaiting = () => setIsLoading(true);
    const handlePlaying = () => {
      shouldAutoPlayOnSwitchRef.current = false;
      setIsLoading(false);
      setIsPlaying(true);
      setAudioError(null);
    };
    const handlePause = () => {
      setIsPlaying(false);
    };

    const handleTimeUpdate = () => {
      const t = audio.currentTime;
      setCurrentTime(t);

      // Fallback boundary check when tab is backgrounded and rAF is throttled
      const loop = customLoopRef.current;
      if (
        modeRef.current === 'custom_loop' &&
        loop.isActive &&
        loop.appliedStartSec !== null &&
        loop.appliedEndSec !== null &&
        !isSeekingLoopRef.current
      ) {
        if (t >= loop.appliedEndSec - 0.04) {
          performLoopSeekBack(audio, loop.appliedStartSec);
        }
      }
    };

    const handleEnded = () => {
      const loop = customLoopRef.current;
      if (
        modeRef.current === 'custom_loop' &&
        loop.isActive &&
        loop.appliedStartSec !== null &&
        loop.appliedEndSec !== null
      ) {
        performLoopSeekBack(audio, loop.appliedStartSec);
        return;
      }

      // Mode A: Surah Repeat (when repeat count > 1 or unlimited)
      if (modeRef.current === 'surah_repeat') {
        const target = repeatTargetRef.current;
        const iter = currentIterationRef.current;

        if (target === 'unlimited' || iter < target) {
          const nextIter = iter + 1;
          setCurrentIteration(nextIter);
          audio.currentTime = 0;
          setCurrentTime(0);
          void audio.play().catch(() => {
            setIsPlaying(false);
          });
          return;
        }
      }

      // No repeat or loop is active: auto-play next Surah if enabled and not at Surah 114
      setIsPlaying(false);
      const isNoRepeatOrLoop =
        (modeRef.current === 'surah_repeat' && repeatTargetRef.current === 1) ||
        (modeRef.current === 'custom_loop' && !loop.isActive);

      if (isNoRepeatOrLoop && autoAdvanceRef.current && resolvedAudioRef.current.surahNumber < 114) {
        shouldAutoPlayOnSwitchRef.current = true;
        nextSurahRef.current();
      }
    };

    const handleError = () => {
      const entry = resolvedAudioRef.current;
      if (!entry.isSurahAvailable || !entry.audioUrl) {
        setIsLoading(false);
        setIsPlaying(false);
        return;
      }

      if (!usingFallbackRef.current && entry.fallbackAudioUrl) {
        usingFallbackRef.current = true;
        audio.src = entry.fallbackAudioUrl;
        audio.load();
        return;
      }

      setIsLoading(false);
      setIsPlaying(false);
      setAudioError('Unable to stream audio. Check your connection or try another reciter.');
    };

    audio.addEventListener('loadstart', handleLoadStart);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      stopRaf();
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      audio.removeEventListener('loadstart', handleLoadStart);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, [performLoopSeekBack, stopRaf]);

  // High-precision rAF loop monitoring for Mode B (Custom Timestamp Loop)
  useEffect(() => {
    stopRaf();
    if (
      playbackMode !== 'custom_loop' ||
      !customLoop.isActive ||
      customLoop.appliedStartSec === null ||
      customLoop.appliedEndSec === null ||
      !isPlaying
    ) {
      return;
    }

    const startSec = customLoop.appliedStartSec;
    const endSec = customLoop.appliedEndSec;

    const tick = () => {
      const audio = audioRef.current;
      if (audio && !audio.paused && !isSeekingLoopRef.current) {
        const t = audio.currentTime;
        setCurrentTime(t);
        if (t >= endSec - 0.03) {
          performLoopSeekBack(audio, startSec);
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return stopRaf;
  }, [
    playbackMode,
    customLoop.isActive,
    customLoop.appliedStartSec,
    customLoop.appliedEndSec,
    isPlaying,
    performLoopSeekBack,
    stopRaf,
  ]);

  // Load audio whenever Surah or Reciter changes, and safely release old audio resources
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    usingFallbackRef.current = false;
    audio.pause();
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setCurrentIteration(1);
    setAudioError(null);

    // Stop active custom loop on Surah or reciter switch, preserve inputs only if valid later
    setCustomLoop((prev) => ({
      ...prev,
      isActive: false,
      cycleCount: 0,
      error: null,
      notice: null,
    }));

    if (!resolvedAudio.isSurahAvailable || !resolvedAudio.audioUrl) {
      audio.removeAttribute('src');
      audio.load();
      setIsLoading(false);
      shouldAutoPlayOnSwitchRef.current = false;
      return;
    }

    setIsLoading(true);
    audio.src = resolvedAudio.audioUrl;
    audio.load();
    if (shouldAutoPlayOnSwitchRef.current) {
      void audio.play().catch(() => {
        // Browser may wait for canplay before starting
      });
    }
  }, [resolvedAudio.reciterId, resolvedAudio.surahNumber, resolvedAudio.isSurahAvailable, resolvedAudio.audioUrl]);

  // Reset iteration counter when repeatTarget changes
  useEffect(() => {
    setCurrentIteration(1);
  }, [repeatTarget, playbackMode]);

  // Stop custom loop if user switches away from Custom Timestamp Loop mode
  useEffect(() => {
    if (playbackMode !== 'custom_loop') {
      setCustomLoop((prev) => (prev.isActive ? { ...prev, isActive: false } : prev));
    }
  }, [playbackMode]);

  const togglePlayPause = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !resolvedAudio.isSurahAvailable || !resolvedAudio.audioUrl) return;

    if (audio.paused) {
      setAudioError(null);
      try {
        // If custom loop is active and cursor is outside [A, B], snap to A before resuming
        const loop = customLoopRef.current;
        if (
          modeRef.current === 'custom_loop' &&
          loop.isActive &&
          loop.appliedStartSec !== null &&
          loop.appliedEndSec !== null &&
          (audio.currentTime < loop.appliedStartSec || audio.currentTime >= loop.appliedEndSec)
        ) {
          audio.currentTime = loop.appliedStartSec;
          setCurrentTime(loop.appliedStartSec);
        }
        await audio.play();
      } catch {
        setAudioError('Playback was blocked or failed to start. Tap Play again.');
      }
    } else {
      audio.pause();
    }
  }, [resolvedAudio.isSurahAvailable, resolvedAudio.audioUrl]);

  const seekTo = useCallback(
    (seconds: number) => {
      const audio = audioRef.current;
      if (!audio || !resolvedAudio.isSurahAvailable) return;
      const maxTime = duration > 0 ? duration : audio.duration || 0;
      const clamped = Math.max(0, maxTime > 0 ? Math.min(seconds, maxTime) : seconds);
      audio.currentTime = clamped;
      setCurrentTime(clamped);
    },
    [duration, resolvedAudio.isSurahAvailable]
  );

  const seekBy = useCallback(
    (deltaSeconds: number) => {
      const audio = audioRef.current;
      if (!audio) return;
      seekTo(audio.currentTime + deltaSeconds);
    },
    [seekTo]
  );

  const updateLoopInput = useCallback((field: 'startInput' | 'endInput', value: string) => {
    setCustomLoop((prev) => ({
      ...prev,
      [field]: value,
      error: null,
      notice: null,
    }));
  }, []);

  const applyLoop = useCallback(() => {
    const audioDur = duration || audioRef.current?.duration || 0;
    const validation = validateLoopTimestamps(
      customLoop.startInput,
      customLoop.endInput,
      audioDur
    );
    if (!validation.valid) {
      setCustomLoop((prev) => ({
        ...prev,
        error: validation.error ?? 'Invalid timestamp range.',
        notice: null,
      }));
      return false;
    }

    onPersistLoopTimestamps?.(validation.normalizedStart, validation.normalizedEnd);
    setCustomLoop((prev) => ({
      ...prev,
      startInput: validation.normalizedStart,
      endInput: validation.normalizedEnd,
      appliedStartSec: validation.startSec,
      appliedEndSec: validation.endSec,
      error: null,
      notice: `Loop range applied (${validation.normalizedStart} – ${validation.normalizedEnd}).`,
    }));
    return true;
  }, [customLoop.startInput, customLoop.endInput, duration, onPersistLoopTimestamps]);

  const startLoop = useCallback(async () => {
    if (!resolvedAudio.isSurahAvailable) {
      setCustomLoop((prev) => ({
        ...prev,
        error: 'Audio is unavailable for the selected reciter.',
      }));
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;

    const audioDur = duration || audio.duration || 0;
    const validation = validateLoopTimestamps(
      customLoop.startInput,
      customLoop.endInput,
      audioDur
    );
    if (!validation.valid) {
      setCustomLoop((prev) => ({
        ...prev,
        error: validation.error ?? 'Invalid timestamp range.',
        notice: null,
      }));
      return;
    }

    onPersistLoopTimestamps?.(validation.normalizedStart, validation.normalizedEnd);
    setCustomLoop({
      startInput: validation.normalizedStart,
      endInput: validation.normalizedEnd,
      appliedStartSec: validation.startSec,
      appliedEndSec: validation.endSec,
      isActive: true,
      cycleCount: 1,
      error: null,
      notice: null,
    });

    isSeekingLoopRef.current = true;
    audio.currentTime = validation.startSec;
    setCurrentTime(validation.startSec);
    window.setTimeout(() => {
      isSeekingLoopRef.current = false;
    }, 80);

    try {
      await audio.play();
    } catch {
      setAudioError('Tap Play to start audio looping.');
    }
  }, [
    customLoop.startInput,
    customLoop.endInput,
    duration,
    resolvedAudio.isSurahAvailable,
    onPersistLoopTimestamps,
  ]);

  const stopLoop = useCallback(() => {
    setCustomLoop((prev) => ({
      ...prev,
      isActive: false,
      notice: 'Loop paused.',
    }));
    audioRef.current?.pause();
  }, []);

  const clearLoop = useCallback(() => {
    setCustomLoop({
      startInput: '00:00:00',
      endInput: '00:00:30',
      appliedStartSec: null,
      appliedEndSec: null,
      isActive: false,
      cycleCount: 0,
      error: null,
      notice: null,
    });
  }, []);

  const setAutoPlayNext = useCallback((shouldPlay: boolean) => {
    shouldAutoPlayOnSwitchRef.current = shouldPlay;
  }, []);

  const ensurePlaying = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !resolvedAudio.isSurahAvailable || !resolvedAudio.audioUrl) return;
    if (audio.paused) {
      setAudioError(null);
      try {
        await audio.play();
      } catch {
        setAudioError('Playback was blocked or failed to start. Tap Play again.');
      }
    }
  }, [resolvedAudio.isSurahAvailable, resolvedAudio.audioUrl]);

  return {
    isPlaying,
    isLoading,
    currentTime,
    duration,
    audioError,
    currentIteration,
    customLoop,
    togglePlayPause,
    seekTo,
    seekBy,
    updateLoopInput,
    applyLoop,
    startLoop,
    stopLoop,
    clearLoop,
    setAutoPlayNext,
    ensurePlaying,
  };
}
