import React, { useMemo, useState } from 'react';
import { Heart, Play, Search } from 'lucide-react';
import { SURAHS } from '../data/surahs';

interface SurahsViewProps {
  currentSurahNumber: number;
  favourites: number[];
  onSelectSurah: (surahNumber: number) => void;
  onToggleFavourite: (surahNumber: number) => void;
}

type RevelationFilter = 'all' | 'Makki' | 'Madani';

export const SurahsView: React.FC<SurahsViewProps> = ({
  currentSurahNumber,
  favourites,
  onSelectSurah,
  onToggleFavourite,
}) => {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<RevelationFilter>('all');

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return SURAHS.filter((s) => {
      if (filter !== 'all' && s.revelationType !== filter) return false;
      if (!trimmed) return true;
      return (
        String(s.number).includes(trimmed) ||
        s.englishName.toLowerCase().includes(trimmed) ||
        s.englishTranslation.toLowerCase().includes(trimmed) ||
        s.arabicName.includes(query.trim())
      );
    });
  }, [query, filter]);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-[#111312] border border-[#F1F3F2]/[0.08] p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-semibold text-[#F1F3F2]">All 114 Surahs</h1>
            <p className="text-xs text-[#AAB3AE]">
              Select any Surah to open its text and recitation stream
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#0B0D0C] border border-[#F1F3F2]/[0.06] self-start">
            {(['all', 'Makki', 'Madani'] as RevelationFilter[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`min-h-[36px] px-3 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  filter === tab
                    ? 'bg-[#087C56] text-[#F1F3F2]'
                    : 'text-[#AAB3AE] hover:text-[#F1F3F2]'
                }`}
              >
                {tab === 'all' ? 'All' : tab}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <Search
            className="w-4 h-4 text-[#AAB3AE] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by Surah name or number (1–114)"
            aria-label="Search Surahs"
            className="w-full min-h-[44px] rounded-xl bg-[#0B0D0C] border border-[#F1F3F2]/10 pl-10 pr-3 text-sm text-[#F1F3F2] placeholder:text-[#59635F] focus:outline-none focus:border-[#087C56]"
          />
        </div>
      </div>

      <div className="rounded-2xl bg-[#111312] border border-[#F1F3F2]/[0.08] overflow-hidden divide-y divide-[#F1F3F2]/[0.06]">
        {filtered.length === 0 ? (
          <div className="py-12 px-4 text-center text-sm text-[#AAB3AE]">
            No Surahs match your search.
          </div>
        ) : (
          filtered.map((surah) => {
            const isCurrent = surah.number === currentSurahNumber;
            const isFav = favourites.includes(surah.number);
            return (
              <div
                key={surah.number}
                className={`flex items-center justify-between gap-2 px-4 py-3 transition-colors ${
                  isCurrent ? 'bg-[#087C56]/15' : 'hover:bg-[#161918]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectSurah(surah.number)}
                  className="flex-1 min-w-0 min-h-[44px] flex items-center justify-between gap-3 text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-semibold font-mono-tabular shrink-0 ${
                        isCurrent
                          ? 'bg-[#087C56] text-[#F1F3F2]'
                          : 'bg-[#0B0D0C] text-[#AAB3AE] border border-[#F1F3F2]/[0.08]'
                      }`}
                    >
                      {surah.number}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-[#F1F3F2] truncate">
                          {surah.englishName}
                        </span>
                        {isCurrent && (
                          <Play className="w-3.5 h-3.5 text-[#087C56] fill-current shrink-0" aria-hidden="true" />
                        )}
                      </div>
                      <p className="text-xs text-[#AAB3AE] truncate">
                        {surah.englishTranslation} · {surah.numberOfAyahs} Ayahs ·{' '}
                        {surah.revelationType}
                      </p>
                    </div>
                  </div>
                  <span dir="rtl" className="font-arabic text-lg text-[#F1F3F2] shrink-0">
                    {surah.arabicName}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleFavourite(surah.number)}
                  aria-label={isFav ? `Remove ${surah.englishName} from favourites` : `Add ${surah.englishName} to favourites`}
                  aria-pressed={isFav}
                  className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl transition-colors shrink-0 ${
                    isFav ? 'text-[#087C56]' : 'text-[#59635F] hover:text-[#AAB3AE]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
