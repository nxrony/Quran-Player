import React, { useEffect, useRef } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  Heart,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  User,
} from 'lucide-react';
import { ResolvedAudioEntry } from '../data/reciters';
import { SurahMeta } from '../data/surahs';
import { CustomLoopConfig, PlaybackMode, RepeatTarget } from '../hooks/useQuranAudio';
import { SurahTextPayload } from '../services/quranApi';
import { formatPlayerTime } from '../utils/time';
import { PlaybackSettingsCard } from './PlaybackSettingsCard';

interface PlayerViewProps {
  surah: SurahMeta;
  resolvedAudio: ResolvedAudioEntry;
  surahText: SurahTextPayload | null;
  textLoading: boolean;
  textError: string | null;
  onRetryText: () => void;
  arabicFontSize: number;
  showTranslation: boolean;
  isFavourite: boolean;
  onToggleFavourite: () => void;
  onOpenSurahSelector: () => void;
  onOpenReciterSelector: () => void;
  onPrevSurah: () => void;
  onNextSurah: () => void;
  isPlaying: boolean;
  isLoadingAudio: boolean;
  currentTime: number;
  duration: number;
  audioError: string | null;
  onTogglePlayPause: () => void;
  onSeekTo: (seconds: number) => void;
  onSeekBy: (delta: number) => void;
  playbackMode: PlaybackMode;
  onChangeMode: (mode: PlaybackMode) => void;
  repeatTarget: RepeatTarget;
  onChangeRepeatTarget: (target: RepeatTarget) => void;
  currentIteration: number;
  customLoop: CustomLoopConfig;
  onUpdateLoopInput: (field: 'startInput' | 'endInput', value: string) => void;
  onApplyLoop: () => boolean;
  onStartLoop: () => void;
  onStopLoop: () => void;
  onClearLoop: () => void;
  activeAyahNumber: number | null;
  hasAyahSync: boolean;
  onSeekToAyah: (ayahNumber: number) => void;
}

export const PlayerView: React.FC<PlayerViewProps> = ({
  surah,
  resolvedAudio,
  surahText,
  textLoading,
  textError,
  onRetryText,
  arabicFontSize,
  showTranslation,
  isFavourite,
  onToggleFavourite,
  onOpenSurahSelector,
  onOpenReciterSelector,
  onPrevSurah,
  onNextSurah,
  isPlaying,
  isLoadingAudio,
  currentTime,
  duration,
  audioError,
  onTogglePlayPause,
  onSeekTo,
  onSeekBy,
  playbackMode,
  onChangeMode,
  repeatTarget,
  onChangeRepeatTarget,
  currentIteration,
  customLoop,
  onUpdateLoopInput,
  onApplyLoop,
  onStartLoop,
  onStopLoop,
  onClearLoop,
  activeAyahNumber,
  hasAyahSync,
  onSeekToAyah,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const ayahRefs = useRef<Record<number, HTMLElement | null>>({});

  useEffect(() => {
    if (activeAyahNumber === null) return;
    const container = scrollContainerRef.current;
    const el = ayahRefs.current[activeAyahNumber];
    if (!container || !el) return;

    const containerRect = container.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const offsetInContainer = elRect.top - containerRect.top + container.scrollTop;
    const targetTop = Math.max(0, offsetInContainer - 16);

    container.scrollTo({
      top: targetTop,
      behavior: 'smooth',
    });
  }, [activeAyahNumber]);

  const progressPercent =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      {/* Left / Main Column: Surah & Reciter Header, Audio Player (above), and Ayah Display Card */}
      <div className="lg:col-span-7 space-y-3">
        {/* 1. Surah Selection Header + 2. Selected Surah Info + 5. Compact Reciter Selector */}
        <div className="rounded-2xl bg-[#111312] border border-[#F1F3F2]/[0.08] p-4 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <button
              type="button"
              onClick={onOpenSurahSelector}
              className="flex-1 min-w-0 min-h-[44px] flex items-center justify-between gap-3 rounded-xl bg-[#0B0D0C] border border-[#F1F3F2]/[0.08] px-3.5 py-2.5 text-left hover:border-[#087C56] transition-colors"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono-tabular font-semibold text-[#087C56]">
                    {String(surah.number).padStart(3, '0')}
                  </span>
                  <span className="text-base font-semibold text-[#F1F3F2] truncate">
                    {surah.englishName}
                  </span>
                  <ChevronDown className="w-4 h-4 text-[#AAB3AE] shrink-0" aria-hidden="true" />
                </div>
                <p className="mt-0.5 text-xs text-[#AAB3AE] truncate">
                  {surah.englishTranslation} · {surah.numberOfAyahs} Ayahs · {surah.revelationType}
                </p>
              </div>
              <span dir="rtl" className="font-arabic text-xl text-[#F1F3F2] shrink-0 leading-none">
                {surah.arabicName}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleFavourite}
              aria-label={isFavourite ? 'Remove from Favourites' : 'Add to Favourites'}
              aria-pressed={isFavourite}
              className={`min-h-[48px] min-w-[48px] flex items-center justify-center rounded-xl border transition-colors shrink-0 ${
                isFavourite
                  ? 'bg-[#087C56]/15 border-[#087C56] text-[#087C56]'
                  : 'bg-[#0B0D0C] border-[#F1F3F2]/[0.08] text-[#AAB3AE] hover:text-[#F1F3F2]'
              }`}
            >
              <Heart className={`w-5 h-5 ${isFavourite ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Compact Reciter Selector */}
          <button
            type="button"
            onClick={onOpenReciterSelector}
            className="w-full min-h-[44px] flex items-center justify-between gap-3 rounded-xl bg-[#0B0D0C] border border-[#F1F3F2]/[0.08] px-3.5 py-2 text-left hover:border-[#087C56] transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <User className="w-4 h-4 text-[#087C56] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <span className="text-xs text-[#AAB3AE]">Reciter: </span>
                <span className="text-xs font-medium text-[#F1F3F2]">
                  {resolvedAudio.displayName}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`text-[11px] font-medium ${
                  resolvedAudio.isSurahAvailable
                    ? 'text-[#087C56]'
                    : resolvedAudio.availability === 'not_configured'
                    ? 'text-[#59635F]'
                    : 'text-amber-400'
                }`}
              >
                {resolvedAudio.isSurahAvailable
                  ? 'Available'
                  : resolvedAudio.availability === 'not_configured'
                  ? 'Not configured'
                  : 'Unavailable'}
              </span>
              <ChevronDown className="w-4 h-4 text-[#AAB3AE]" aria-hidden="true" />
            </div>
          </button>
        </div>

        {/* Audio Player Card (Above Quranic Text) */}
        <section
          aria-label="Audio Playback Controls"
          className="rounded-2xl bg-[#111312] border border-[#F1F3F2]/[0.08] p-4 space-y-4"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#F1F3F2] truncate">
                {surah.number}. {surah.englishName}
              </p>
              <p className="text-xs text-[#AAB3AE] truncate">{resolvedAudio.displayName}</p>
            </div>
            {isLoadingAudio && resolvedAudio.isSurahAvailable && (
              <span className="inline-flex items-center gap-1.5 text-xs text-[#AAB3AE] shrink-0">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#087C56]" aria-hidden="true" />
                <span>Buffering</span>
              </span>
            )}
          </div>

          {/* Unavailable Reciter / Surah Notice */}
          {!resolvedAudio.isSurahAvailable && (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-xl bg-[#0B0D0C] border border-amber-500/30 p-3 text-xs text-amber-200"
            >
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-medium text-[#F1F3F2]">
                  Audio unavailable for {resolvedAudio.displayName}
                </p>
                <p className="text-[#AAB3AE]">
                  {resolvedAudio.availability === 'not_configured'
                    ? 'No verified recording source is configured for this reciter yet. Choose another reciter to stream.'
                    : `Surah ${surah.englishName} is not included in this reciter's available catalogue.`}
                </p>
              </div>
            </div>
          )}

          {/* Stream Error Notice */}
          {resolvedAudio.isSurahAvailable && audioError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl bg-red-950/40 border border-red-500/30 p-3 text-xs text-red-200"
            >
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{audioError}</span>
            </div>
          )}

          {/* Progress Scrubber */}
          <div className="space-y-1.5">
            <input
              type="range"
              aria-label="Audio playback progress"
              min={0}
              max={duration > 0 ? duration : 100}
              step={0.1}
              value={duration > 0 ? currentTime : 0}
              disabled={!resolvedAudio.isSurahAvailable || duration <= 0}
              onChange={(e) => onSeekTo(Number(e.target.value))}
              style={{
                background: `linear-gradient(to right, #087C56 ${progressPercent}%, #232926 ${progressPercent}%)`,
              }}
              className="quran-slider w-full h-1.5 rounded-full disabled:opacity-40 disabled:cursor-not-allowed"
            />
            <div className="flex items-center justify-between text-xs font-mono-tabular text-[#AAB3AE]">
              <span>{formatPlayerTime(currentTime)}</span>
              <span>{duration > 0 ? formatPlayerTime(duration) : '--:--'}</span>
            </div>
          </div>

          {/* Transport Buttons */}
          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={onPrevSurah}
              disabled={surah.number <= 1}
              aria-label="Previous Surah"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#F1F3F2] hover:bg-[#181B19] disabled:text-[#59635F] disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors"
            >
              <SkipBack className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => onSeekBy(-10)}
              disabled={!resolvedAudio.isSurahAvailable || duration <= 0}
              aria-label="Seek backward 10 seconds"
              className="min-h-[44px] min-w-[44px] flex flex-col items-center justify-center rounded-xl text-[#AAB3AE] hover:text-[#F1F3F2] hover:bg-[#181B19] disabled:text-[#59635F] disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="text-[10px] font-mono-tabular leading-none mt-0.5">10s</span>
            </button>

            <button
              type="button"
              onClick={onTogglePlayPause}
              disabled={!resolvedAudio.isSurahAvailable}
              aria-label={isPlaying ? 'Pause recitation' : 'Play recitation'}
              className="min-h-[54px] min-w-[68px] px-5 flex items-center justify-center rounded-2xl bg-[#087C56] text-[#F1F3F2] hover:bg-[#145B43] disabled:bg-[#59635F]/25 disabled:text-[#59635F] disabled:cursor-not-allowed transition-colors shadow-sm"
            >
              {isLoadingAudio && !isPlaying ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : isPlaying ? (
                <Pause className="w-6 h-6 fill-current" />
              ) : (
                <Play className="w-6 h-6 fill-current ml-0.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onSeekBy(10)}
              disabled={!resolvedAudio.isSurahAvailable || duration <= 0}
              aria-label="Seek forward 10 seconds"
              className="min-h-[44px] min-w-[44px] flex flex-col items-center justify-center rounded-xl text-[#AAB3AE] hover:text-[#F1F3F2] hover:bg-[#181B19] disabled:text-[#59635F] disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors"
            >
              <RotateCw className="w-4 h-4" />
              <span className="text-[10px] font-mono-tabular leading-none mt-0.5">10s</span>
            </button>

            <button
              type="button"
              onClick={onNextSurah}
              disabled={surah.number >= 114}
              aria-label="Next Surah"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#F1F3F2] hover:bg-[#181B19] disabled:text-[#59635F] disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </section>

        {/* Arabic Quranic Text & English Translation Card (Below Audio Player) */}
        <section
          aria-label="Quranic Text and Translation"
          className="rounded-2xl bg-[#0B0D0C] border border-[#F1F3F2]/[0.08] overflow-hidden"
        >
          <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-[#F1F3F2]/[0.06]">
            <h2 className="text-xs font-semibold text-[#AAB3AE]">
              {surah.englishName} · Uthmani Script
            </h2>
            <span className="text-xs text-[#59635F]">
              {hasAyahSync ? 'Synced · ' : ''}
              {showTranslation ? 'Sahih International' : 'Arabic only'}
            </span>
          </div>

          <div
            ref={scrollContainerRef}
            className="max-h-[40vh] sm:max-h-[46vh] lg:max-h-[56vh] overflow-y-auto divide-y divide-[#F1F3F2]/[0.06]"
          >
            {textLoading && (
              <div className="py-12 flex flex-col items-center justify-center gap-2 text-xs text-[#AAB3AE]">
                <Loader2 className="w-5 h-5 animate-spin text-[#087C56]" aria-hidden="true" />
                <span>Loading Surah {surah.englishName}…</span>
              </div>
            )}

            {!textLoading && textError && (
              <div className="py-10 text-center space-y-3">
                <p className="text-sm text-[#AAB3AE]">{textError}</p>
                <button
                  type="button"
                  onClick={onRetryText}
                  className="min-h-[44px] px-4 rounded-xl bg-[#087C56] text-xs font-medium text-[#F1F3F2] hover:bg-[#145B43] transition-colors"
                >
                  Retry Loading Text
                </button>
              </div>
            )}

            {!textLoading &&
              !textError &&
              surahText &&
              surahText.ayahs.map((ayah) => {
                const isActiveAyah = activeAyahNumber === ayah.numberInSurah;
                return (
                  <article
                    key={ayah.numberInSurah}
                    ref={(el) => {
                      ayahRefs.current[ayah.numberInSurah] = el;
                    }}
                    onClick={hasAyahSync ? () => onSeekToAyah(ayah.numberInSurah) : undefined}
                    className={`px-4 py-4 space-y-2.5 transition-colors ${
                      hasAyahSync ? 'cursor-pointer' : ''
                    } ${
                      isActiveAyah
                        ? 'bg-[#087C56]/12'
                        : hasAyahSync
                        ? 'hover:bg-[#141716]'
                        : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`mt-1 text-xs font-mono-tabular shrink-0 ${
                          isActiveAyah ? 'text-[#F1F3F2] font-semibold' : 'text-[#087C56]'
                        }`}
                      >
                        {surah.number}:{ayah.numberInSurah}
                      </span>
                      <p
                        dir="rtl"
                        lang="ar"
                        style={{ fontSize: `${arabicFontSize}px` }}
                        className="font-arabic text-right text-[#F1F3F2] flex-1"
                      >
                        {ayah.arabicText}
                      </p>
                    </div>
                    {showTranslation && (
                      <p className="text-sm leading-relaxed text-[#AAB3AE]">
                        {ayah.englishText}
                      </p>
                    )}
                  </article>
                );
              })}
          </div>
        </section>
      </div>

      {/* Right Column: Playback Settings */}
      <div className="lg:col-span-5 space-y-3 lg:sticky lg:top-20">
        <PlaybackSettingsCard
          playbackMode={playbackMode}
          onChangeMode={onChangeMode}
          repeatTarget={repeatTarget}
          onChangeRepeatTarget={onChangeRepeatTarget}
          currentIteration={currentIteration}
          customLoop={customLoop}
          currentTime={currentTime}
          duration={duration}
          isAudioAvailable={resolvedAudio.isSurahAvailable}
          onUpdateLoopInput={onUpdateLoopInput}
          onApplyLoop={onApplyLoop}
          onStartLoop={onStartLoop}
          onStopLoop={onStopLoop}
          onClearLoop={onClearLoop}
        />
      </div>
    </div>
  );
};
