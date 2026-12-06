import React, { useEffect } from 'react';
import { AlertCircle, Check, Radio, X } from 'lucide-react';
import { RECITERS, ReciterAvailability } from '../data/reciters';

interface ReciterSelectorModalProps {
  isOpen: boolean;
  currentReciterId: string;
  currentSurahNumber: number;
  onSelect: (reciterId: string) => void;
  onClose: () => void;
}

function getAvailabilityBadge(
  availability: ReciterAvailability,
  surahAvailable: boolean
): { label: string; tone: 'emerald' | 'amber' | 'muted' } {
  if (availability === 'not_configured') {
    return { label: 'Not configured', tone: 'muted' };
  }
  if (availability === 'partial') {
    return surahAvailable
      ? { label: 'Partially available', tone: 'amber' }
      : { label: 'Partially available · Surah unavailable', tone: 'amber' };
  }
  return { label: 'Available', tone: 'emerald' };
}

export const ReciterSelectorModal: React.FC<ReciterSelectorModalProps> = ({
  isOpen,
  currentReciterId,
  currentSurahNumber,
  onSelect,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reciter-selector-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[85vh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-[#111312] border border-[#F1F3F2]/10 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden w-10 h-1.5 bg-[#59635F]/50 rounded-full mx-auto mt-3" />

        <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-3 border-b border-[#F1F3F2]/[0.08]">
          <div>
            <h2 id="reciter-selector-title" className="text-base font-semibold text-[#F1F3F2]">
              Select Reciter
            </h2>
            <p className="text-xs text-[#AAB3AE]">
              Verified full-Surah audio streams · Preserves current Surah
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reciter selector"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#AAB3AE] hover:text-[#F1F3F2] hover:bg-[#181B19] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-[#F1F3F2]/[0.06]">
          {RECITERS.map((reciter) => {
            const isSelected = reciter.id === currentReciterId;
            const surahAvailable =
              reciter.availability !== 'not_configured' &&
              reciter.availableSurahs.includes(currentSurahNumber);
            const status = getAvailabilityBadge(reciter.availability, surahAvailable);

            return (
              <button
                key={reciter.id}
                type="button"
                onClick={() => {
                  onSelect(reciter.id);
                  onClose();
                }}
                className={`w-full min-h-[64px] px-4 py-3.5 flex items-center justify-between gap-3 text-left transition-colors ${
                  isSelected
                    ? 'bg-[#087C56]/18'
                    : 'hover:bg-[#161918]'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-sm font-medium truncate ${
                        isSelected ? 'text-[#087C56]' : 'text-[#F1F3F2]'
                      }`}
                    >
                      {reciter.displayName}
                    </span>
                    {isSelected && (
                      <Check className="w-4 h-4 text-[#087C56] shrink-0" aria-hidden="true" />
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-xs">
                    <span
                      className={`inline-flex items-center gap-1 font-medium ${
                        status.tone === 'emerald'
                          ? 'text-[#087C56]'
                          : status.tone === 'amber'
                          ? 'text-amber-400'
                          : 'text-[#59635F]'
                      }`}
                    >
                      {status.tone === 'emerald' ? (
                        <Radio className="w-3 h-3" aria-hidden="true" />
                      ) : (
                        <AlertCircle className="w-3 h-3" aria-hidden="true" />
                      )}
                      <span>{status.label}</span>
                    </span>
                    <span className="text-[#59635F]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#AAB3AE] truncate">{reciter.style}</span>
                  </div>
                </div>
                <span
                  dir="rtl"
                  className="font-arabic text-base text-[#AAB3AE] shrink-0"
                >
                  {reciter.arabicName}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
