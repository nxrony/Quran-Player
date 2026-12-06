import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Search, X } from 'lucide-react';
import { SURAHS, SurahMeta } from '../data/surahs';

interface SurahSelectorModalProps {
  isOpen: boolean;
  currentSurahNumber: number;
  onSelect: (surahNumber: number) => void;
  onClose: () => void;
}

export const SurahSelectorModal: React.FC<SurahSelectorModalProps> = ({
  isOpen,
  currentSurahNumber,
  onSelect,
  onClose,
}) => {
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const timer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const filteredSurahs = useMemo<SurahMeta[]>(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return SURAHS;
    return SURAHS.filter((s) => {
      const numMatch = String(s.number) === trimmed || String(s.number).includes(trimmed);
      const enMatch = s.englishName.toLowerCase().includes(trimmed);
      const meaningMatch = s.englishTranslation.toLowerCase().includes(trimmed);
      const arMatch = s.arabicName.includes(query.trim());
      return numMatch || enMatch || meaningMatch || arMatch;
    });
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="surah-selector-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[85vh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-[#111312] border border-[#F1F3F2]/10 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden w-10 h-1.5 bg-[#59635F]/50 rounded-full mx-auto mt-3" />

        <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-3 border-b border-[#F1F3F2]/[0.08]">
          <div>
            <h2 id="surah-selector-title" className="text-base font-semibold text-[#F1F3F2]">
              Select Surah
            </h2>
            <p className="text-xs text-[#AAB3AE]">114 Surahs · Search by name or number</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Surah selector"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#AAB3AE] hover:text-[#F1F3F2] hover:bg-[#181B19] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-3 border-b border-[#F1F3F2]/[0.06]">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#AAB3AE] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Surah name or number (e.g. Al-Kahf, 18)"
              aria-label="Search Surah by name or number"
              className="w-full min-h-[44px] rounded-xl bg-[#0B0D0C] border border-[#F1F3F2]/10 pl-10 pr-3 text-sm text-[#F1F3F2] placeholder:text-[#59635F] focus:outline-none focus:border-[#087C56]"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-[#F1F3F2]/[0.06]">
          {filteredSurahs.length === 0 ? (
            <div className="py-12 px-4 text-center text-sm text-[#AAB3AE]">
              No Surah matches &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filteredSurahs.map((surah) => {
              const isSelected = surah.number === currentSurahNumber;
              return (
                <button
                  key={surah.number}
                  type="button"
                  onClick={() => {
                    onSelect(surah.number);
                    onClose();
                  }}
                  className={`w-full min-h-[60px] px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors ${
                    isSelected
                      ? 'bg-[#087C56]/15 text-[#F1F3F2]'
                      : 'hover:bg-[#161918] text-[#F1F3F2]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-semibold font-mono-tabular shrink-0 ${
                        isSelected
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
                        {isSelected && (
                          <Check className="w-4 h-4 text-[#087C56] shrink-0" aria-hidden="true" />
                        )}
                      </div>
                      <p className="text-xs text-[#AAB3AE] truncate">
                        {surah.numberOfAyahs} Ayahs · {surah.revelationType}
                      </p>
                    </div>
                  </div>
                  <span
                    dir="rtl"
                    className="font-arabic text-lg text-[#F1F3F2] shrink-0 leading-none"
                  >
                    {surah.arabicName}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
