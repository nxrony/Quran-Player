import React from 'react';
import { Clock, Heart, Play, Trash2 } from 'lucide-react';
import { getReciterById } from '../data/reciters';
import { getSurahMeta } from '../data/surahs';

export interface RecentPlayEntry {
  surahNumber: number;
  reciterId: string;
  playedAt: number;
}

interface FavouritesViewProps {
  favourites: number[];
  recentlyPlayed: RecentPlayEntry[];
  onOpenSurah: (surahNumber: number, reciterId?: string) => void;
  onRemoveFavourite: (surahNumber: number) => void;
  onClearHistory: () => void;
}

function formatRelativeDate(timestamp: number): string {
  const diffMin = Math.floor((Date.now() - timestamp) / 60000);
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  return `${diffDays}d ago`;
}

export const FavouritesView: React.FC<FavouritesViewProps> = ({
  favourites,
  recentlyPlayed,
  onOpenSurah,
  onRemoveFavourite,
  onClearHistory,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-start">
      {/* Saved Favourites */}
      <section className="rounded-2xl bg-[#111312] border border-[#F1F3F2]/[0.08] overflow-hidden">
        <div className="px-4 py-3.5 border-b border-[#F1F3F2]/[0.08] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-[#087C56]" aria-hidden="true" />
            <h2 className="text-base font-semibold text-[#F1F3F2]">Favourite Surahs</h2>
          </div>
          <span className="text-xs font-mono-tabular text-[#AAB3AE]">{favourites.length} saved</span>
        </div>

        {favourites.length === 0 ? (
          <div className="px-4 py-10 text-center space-y-1">
            <p className="text-sm text-[#F1F3F2]">No favourite Surahs yet</p>
            <p className="text-xs text-[#AAB3AE]">
              Tap the heart icon in the Player or Surahs list to save quick access here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#F1F3F2]/[0.06]">
            {favourites.map((surahNumber) => {
              const surah = getSurahMeta(surahNumber);
              return (
                <div
                  key={surah.number}
                  className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-[#161918] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => onOpenSurah(surah.number)}
                    className="flex-1 min-w-0 min-h-[44px] flex items-center justify-between gap-3 text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-xl bg-[#0B0D0C] border border-[#F1F3F2]/[0.08] flex items-center justify-center text-xs font-mono-tabular text-[#087C56] shrink-0">
                        {surah.number}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#F1F3F2] truncate">
                          {surah.englishName}
                        </p>
                        <p className="text-xs text-[#AAB3AE] truncate">
                          {surah.numberOfAyahs} Ayahs · {surah.revelationType}
                        </p>
                      </div>
                    </div>
                    <span dir="rtl" className="font-arabic text-lg text-[#F1F3F2] shrink-0">
                      {surah.arabicName}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onRemoveFavourite(surah.number)}
                    aria-label={`Remove ${surah.englishName} from favourites`}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#AAB3AE] hover:text-red-400 transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Recently Played */}
      <section className="rounded-2xl bg-[#111312] border border-[#F1F3F2]/[0.08] overflow-hidden">
        <div className="px-4 py-3.5 border-b border-[#F1F3F2]/[0.08] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#087C56]" aria-hidden="true" />
            <h2 className="text-base font-semibold text-[#F1F3F2]">Recently Played</h2>
          </div>
          {recentlyPlayed.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="text-xs text-[#AAB3AE] hover:text-[#F1F3F2] transition-colors"
            >
              Clear
            </button>
          )}
        </div>

        {recentlyPlayed.length === 0 ? (
          <div className="px-4 py-10 text-center space-y-1">
            <p className="text-sm text-[#F1F3F2]">No recent playback history</p>
            <p className="text-xs text-[#AAB3AE]">
              Surahs you play will appear here with your selected reciter.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#F1F3F2]/[0.06]">
            {recentlyPlayed.map((entry) => {
              const surah = getSurahMeta(entry.surahNumber);
              const reciter = getReciterById(entry.reciterId);
              return (
                <button
                  key={`${entry.surahNumber}-${entry.reciterId}`}
                  type="button"
                  onClick={() => onOpenSurah(entry.surahNumber, entry.reciterId)}
                  className="w-full min-h-[60px] px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#161918] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-[#0B0D0C] border border-[#F1F3F2]/[0.08] flex items-center justify-center text-[#087C56] shrink-0">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#F1F3F2] truncate">
                        {surah.number}. {surah.englishName}
                      </p>
                      <p className="text-xs text-[#AAB3AE] truncate">
                        {reciter.displayName} · {formatRelativeDate(entry.playedAt)}
                      </p>
                    </div>
                  </div>
                  <span dir="rtl" className="font-arabic text-lg text-[#AAB3AE] shrink-0">
                    {surah.arabicName}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
