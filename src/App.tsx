/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { BookOpen, Heart, PlayCircle, Settings } from 'lucide-react';
import { FavouritesView, RecentPlayEntry } from './components/FavouritesView';
import { OfflineBanner, PWAInstallButton } from './components/PWAInstallButton';
import { PlayerView } from './components/PlayerView';
import { ReciterSelectorModal } from './components/ReciterSelectorModal';
import { SettingsView } from './components/SettingsView';
import { SurahSelectorModal } from './components/SurahSelectorModal';
import { SurahsView } from './components/SurahsView';
import { RECITERS, resolveReciterAudio } from './data/reciters';
import { getSurahMeta } from './data/surahs';
import { useLocalStorage } from './hooks/useLocalStorage';
import { PlaybackMode, RepeatTarget, useQuranAudio } from './hooks/useQuranAudio';
import {
  AyahTimestamp,
  SurahTextPayload,
  fetchChapterAyahTimestamps,
  fetchSurahText,
} from './services/quranApi';

type AppTab = 'player' | 'surahs' | 'favourites' | 'settings';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('player');
  const [surahNumber, setSurahNumber] = useLocalStorage<number>('qp_surah_number', 1);
  const [reciterId, setReciterId] = useLocalStorage<string>('qp_reciter_id', RECITERS[0].id);
  const [playbackMode, setPlaybackMode] = useLocalStorage<PlaybackMode>(
    'qp_playback_mode',
    'surah_repeat'
  );
  const [repeatTarget, setRepeatTarget] = useLocalStorage<RepeatTarget>('qp_repeat_target', 1);
  const [savedLoopStart, setSavedLoopStart] = useLocalStorage<string>('qp_loop_start', '00:00:00');
  const [savedLoopEnd, setSavedLoopEnd] = useLocalStorage<string>('qp_loop_end', '00:00:30');
  const [favourites, setFavourites] = useLocalStorage<number[]>('qp_favourites', [1, 36, 112]);
  const [recentlyPlayed, setRecentlyPlayed] = useLocalStorage<RecentPlayEntry[]>(
    'qp_recently_played',
    []
  );
  const [arabicFontSize, setArabicFontSize] = useLocalStorage<number>('qp_arabic_font_size', 28);
  const [showTranslation, setShowTranslation] = useLocalStorage<boolean>('qp_show_translation', true);
  const [autoAdvanceOnPlayOnce, setAutoAdvanceOnPlayOnce] = useLocalStorage<boolean>(
    'qp_continuous_playback',
    true
  );

  const [isSurahModalOpen, setIsSurahModalOpen] = useState(false);
  const [isReciterModalOpen, setIsReciterModalOpen] = useState(false);

  const [surahText, setSurahText] = useState<SurahTextPayload | null>(null);
  const [textLoading, setTextLoading] = useState(false);
  const [textError, setTextError] = useState<string | null>(null);
  const [textReloadCounter, setTextReloadCounter] = useState(0);
  const [ayahTimestamps, setAyahTimestamps] = useState<AyahTimestamp[]>([]);

  const currentSurah = useMemo(() => getSurahMeta(surahNumber), [surahNumber]);
  const resolvedAudio = useMemo(
    () => resolveReciterAudio(reciterId, surahNumber),
    [reciterId, surahNumber]
  );

  // Fetch verse-level timestamps when supported by the reciter for smooth Ayah auto-scroll
  useEffect(() => {
    const quranComId = resolvedAudio.quranComReciterId;
    if (!quranComId || !resolvedAudio.isSurahAvailable) {
      setAyahTimestamps([]);
      return;
    }

    const controller = new AbortController();
    fetchChapterAyahTimestamps(quranComId, surahNumber, controller.signal).then((timestamps) => {
      if (!controller.signal.aborted) {
        setAyahTimestamps(timestamps);
      }
    });

    return () => controller.abort();
  }, [resolvedAudio.quranComReciterId, resolvedAudio.isSurahAvailable, surahNumber]);

  // Fetch only the currently selected Surah's Arabic text & English translation
  useEffect(() => {
    const controller = new AbortController();
    setTextLoading(true);
    setTextError(null);

    fetchSurahText(surahNumber, controller.signal)
      .then((payload) => {
        setSurahText(payload);
        setTextLoading(false);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setTextLoading(false);
        setTextError(
          err instanceof Error ? err.message : 'Unable to load Quranic text right now.'
        );
      });

    return () => controller.abort();
  }, [surahNumber, textReloadCounter]);

  const handleNextSurah = useCallback(() => {
    setSurahNumber((prev) => (prev < 114 ? prev + 1 : 114));
  }, [setSurahNumber]);

  const handlePersistLoopTimestamps = useCallback(
    (start: string, end: string) => {
      setSavedLoopStart(start);
      setSavedLoopEnd(end);
    },
    [setSavedLoopStart, setSavedLoopEnd]
  );

  const audio = useQuranAudio({
    resolvedAudio,
    playbackMode,
    repeatTarget,
    autoAdvanceOnPlayOnce,
    onRequestNextSurah: handleNextSurah,
    initialLoopStart: savedLoopStart,
    initialLoopEnd: savedLoopEnd,
    onPersistLoopTimestamps: handlePersistLoopTimestamps,
  });

  // Determine currently recited Ayah when timestamps are available
  const activeAyahNumber = useMemo(() => {
    if (ayahTimestamps.length === 0) return null;
    if (!audio.isPlaying && audio.currentTime <= 0) return null;
    const t = audio.currentTime;
    // Binary search for matching Ayah interval
    let low = 0;
    let high = ayahTimestamps.length - 1;
    while (low <= high) {
      const mid = (low + high) >> 1;
      const item = ayahTimestamps[mid];
      if (t >= item.startSec && t < item.endSec) {
        return item.ayahNumber;
      }
      if (t < item.startSec) {
        high = mid - 1;
      } else {
        low = mid + 1;
      }
    }
    // Fallback to nearest preceding Ayah if between verse gaps
    const idx = Math.max(0, Math.min(ayahTimestamps.length - 1, high));
    return ayahTimestamps[idx]?.ayahNumber ?? null;
  }, [ayahTimestamps, audio.currentTime, audio.isPlaying]);

  const handleSeekToAyah = useCallback(
    (ayahNum: number) => {
      const match = ayahTimestamps.find((a) => a.ayahNumber === ayahNum);
      if (match) {
        audio.seekTo(match.startSec);
      }
    },
    [ayahTimestamps, audio]
  );

  // Record recently played when audio actually begins playing
  useEffect(() => {
    if (!audio.isPlaying) return;
    setRecentlyPlayed((prev) => {
      const filtered = prev.filter(
        (item) => !(item.surahNumber === surahNumber && item.reciterId === reciterId)
      );
      return [{ surahNumber, reciterId, playedAt: Date.now() }, ...filtered].slice(0, 12);
    });
  }, [audio.isPlaying, surahNumber, reciterId, setRecentlyPlayed]);

  const toggleFavourite = useCallback(
    (targetSurah: number) => {
      setFavourites((prev) =>
        prev.includes(targetSurah)
          ? prev.filter((n) => n !== targetSurah)
          : [...prev, targetSurah].sort((a, b) => a - b)
      );
    },
    [setFavourites]
  );

  const openSurahInPlayer = useCallback(
    (nextSurahNumber: number, nextReciterId?: string) => {
      if (nextSurahNumber === surahNumber && (!nextReciterId || nextReciterId === reciterId)) {
        void audio.ensurePlaying();
      } else {
        audio.setAutoPlayNext(true);
        setSurahNumber(nextSurahNumber);
        if (nextReciterId) {
          setReciterId(nextReciterId);
        }
      }
      setActiveTab('player');
    },
    [surahNumber, reciterId, audio, setSurahNumber, setReciterId]
  );

  const handleUserNextSurah = useCallback(() => {
    if (surahNumber < 114) {
      audio.setAutoPlayNext(true);
      setSurahNumber((prev) => (prev < 114 ? prev + 1 : 114));
    }
  }, [surahNumber, audio, setSurahNumber]);

  const handleUserPrevSurah = useCallback(() => {
    if (surahNumber > 1) {
      audio.setAutoPlayNext(true);
      setSurahNumber((prev) => (prev > 1 ? prev - 1 : 1));
    }
  }, [surahNumber, audio, setSurahNumber]);

  const handleSelectSurahFromDropdown = useCallback(
    (nextSurahNumber: number) => {
      if (nextSurahNumber === surahNumber) {
        void audio.ensurePlaying();
      } else {
        audio.setAutoPlayNext(true);
        setSurahNumber(nextSurahNumber);
      }
    },
    [surahNumber, audio, setSurahNumber]
  );

  const navItems: { id: AppTab; label: string; icon: typeof PlayCircle }[] = [
    { id: 'player', label: 'Player', icon: PlayCircle },
    { id: 'surahs', label: 'Surahs', icon: BookOpen },
    { id: 'favourites', label: 'Favourites', icon: Heart },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#101211] text-[#F1F3F2] flex flex-col">
      {/* Top Bar: Compact 52px mobile header, full 3-zone bar on lg+ */}
      <header className="sticky top-0 z-30 h-[52px] lg:h-16 bg-[#101211]/95 backdrop-blur-md border-b border-[#F1F3F2]/[0.08]">
        <div className="max-w-6xl mx-auto h-full px-4 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand title */}
          <span className="text-base lg:text-lg font-bold tracking-tight text-[#F1F3F2] whitespace-nowrap shrink-0">
            Quran Player
          </span>

          {/* Zone 2: Desktop single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
          >
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    active
                      ? 'text-[#F1F3F2] border-[#087C56]'
                      : 'text-[#AAB3AE] border-transparent hover:text-[#F1F3F2]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary contextual action (PWA install when eligible) */}
          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton compact />
          </div>
        </div>
      </header>

      <OfflineBanner />

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-4 pt-3 pb-24 lg:py-6">
        {activeTab === 'player' && (
          <PlayerView
            surah={currentSurah}
            resolvedAudio={resolvedAudio}
            surahText={surahText}
            textLoading={textLoading}
            textError={textError}
            onRetryText={() => setTextReloadCounter((c) => c + 1)}
            arabicFontSize={arabicFontSize}
            showTranslation={showTranslation}
            isFavourite={favourites.includes(currentSurah.number)}
            onToggleFavourite={() => toggleFavourite(currentSurah.number)}
            onOpenSurahSelector={() => setIsSurahModalOpen(true)}
            onOpenReciterSelector={() => setIsReciterModalOpen(true)}
            onPrevSurah={handleUserPrevSurah}
            onNextSurah={handleUserNextSurah}
            isPlaying={audio.isPlaying}
            isLoadingAudio={audio.isLoading}
            currentTime={audio.currentTime}
            duration={audio.duration}
            audioError={audio.audioError}
            onTogglePlayPause={audio.togglePlayPause}
            onSeekTo={audio.seekTo}
            onSeekBy={audio.seekBy}
            playbackMode={playbackMode}
            onChangeMode={setPlaybackMode}
            repeatTarget={repeatTarget}
            onChangeRepeatTarget={setRepeatTarget}
            currentIteration={audio.currentIteration}
            customLoop={audio.customLoop}
            onUpdateLoopInput={audio.updateLoopInput}
            onApplyLoop={audio.applyLoop}
            onStartLoop={audio.startLoop}
            onStopLoop={audio.stopLoop}
            onClearLoop={audio.clearLoop}
            activeAyahNumber={activeAyahNumber}
            hasAyahSync={ayahTimestamps.length > 0}
            onSeekToAyah={handleSeekToAyah}
          />
        )}

        {activeTab === 'surahs' && (
          <SurahsView
            currentSurahNumber={surahNumber}
            favourites={favourites}
            onSelectSurah={(n) => openSurahInPlayer(n)}
            onToggleFavourite={toggleFavourite}
          />
        )}

        {activeTab === 'favourites' && (
          <FavouritesView
            favourites={favourites}
            recentlyPlayed={recentlyPlayed}
            onOpenSurah={openSurahInPlayer}
            onRemoveFavourite={toggleFavourite}
            onClearHistory={() => setRecentlyPlayed([])}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            arabicFontSize={arabicFontSize}
            onChangeArabicFontSize={setArabicFontSize}
            showTranslation={showTranslation}
            onToggleTranslation={() => setShowTranslation((prev) => !prev)}
            autoAdvanceOnPlayOnce={autoAdvanceOnPlayOnce}
            onToggleAutoAdvance={() => setAutoAdvanceOnPlayOnce((prev) => !prev)}
          />
        )}
      </main>

      {/* Mobile Bottom Tab Bar (Natural Thumb Reach Zone) */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-[#111312]/95 backdrop-blur-md border-t border-[#F1F3F2]/[0.08]"
      >
        <div className="grid grid-cols-4 h-full max-w-lg mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors ${
                  active ? 'text-[#087C56]' : 'text-[#AAB3AE] hover:text-[#F1F3F2]'
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span className="text-[11px] font-medium leading-none">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Modals / Bottom Sheets */}
      <SurahSelectorModal
        isOpen={isSurahModalOpen}
        currentSurahNumber={surahNumber}
        onSelect={handleSelectSurahFromDropdown}
        onClose={() => setIsSurahModalOpen(false)}
      />

      <ReciterSelectorModal
        isOpen={isReciterModalOpen}
        currentReciterId={reciterId}
        currentSurahNumber={surahNumber}
        onSelect={(id) => setReciterId(id)}
        onClose={() => setIsReciterModalOpen(false)}
      />
    </div>
  );
}
