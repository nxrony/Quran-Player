import React from 'react';
import { RECITERS } from '../data/reciters';
import { TRANSLATION_SOURCE_INFO } from '../services/quranApi';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsViewProps {
  arabicFontSize: number;
  onChangeArabicFontSize: (size: number) => void;
  showTranslation: boolean;
  onToggleTranslation: () => void;
  autoAdvanceOnPlayOnce: boolean;
  onToggleAutoAdvance: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  arabicFontSize,
  onChangeArabicFontSize,
  showTranslation,
  onToggleTranslation,
  autoAdvanceOnPlayOnce,
  onToggleAutoAdvance,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-start">
      {/* Reading & Playback Preferences */}
      <section className="rounded-2xl bg-[#111312] border border-[#F1F3F2]/[0.08] p-4 space-y-5">
        <h2 className="text-base font-semibold text-[#F1F3F2]">Reading & Playback</h2>

        {/* Arabic Font Size */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="arabic-size-slider" className="text-sm font-medium text-[#F1F3F2]">
              Arabic Text Size
            </label>
            <span className="text-xs font-mono-tabular text-[#087C56]">{arabicFontSize}px</span>
          </div>
          <input
            id="arabic-size-slider"
            type="range"
            min={20}
            max={40}
            step={2}
            value={arabicFontSize}
            onChange={(e) => onChangeArabicFontSize(Number(e.target.value))}
            style={{
              background: `linear-gradient(to right, #087C56 ${((arabicFontSize - 20) / 20) * 100}%, #232926 ${((arabicFontSize - 20) / 20) * 100}%)`,
            }}
            className="quran-slider w-full h-1.5 rounded-full"
          />
          <div className="rounded-xl bg-[#0B0D0C] border border-[#F1F3F2]/[0.06] px-4 py-3 text-right">
            <p
              dir="rtl"
              lang="ar"
              style={{ fontSize: `${arabicFontSize}px` }}
              className="font-arabic text-[#F1F3F2]"
            >
              بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
            </p>
          </div>
        </div>

        {/* Show / Hide English Translation */}
        <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#F1F3F2]/[0.06]">
          <div>
            <p className="text-sm font-medium text-[#F1F3F2]">English Translation</p>
            <p className="text-xs text-[#AAB3AE]">
              Display {TRANSLATION_SOURCE_INFO.name} beneath Arabic text
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={showTranslation}
            onClick={onToggleTranslation}
            className={`min-h-[32px] w-14 rounded-full p-1 transition-colors shrink-0 ${
              showTranslation ? 'bg-[#087C56]' : 'bg-[#0B0D0C] border border-[#F1F3F2]/15'
            }`}
          >
            <span
              className={`block w-6 h-6 rounded-full bg-[#F1F3F2] transition-transform ${
                showTranslation ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Continuous playback when no repeat or loop is active */}
        <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#F1F3F2]/[0.06]">
          <div>
            <p className="text-sm font-medium text-[#F1F3F2]">Continuous Surah Playback</p>
            <p className="text-xs text-[#AAB3AE]">
              Automatically play the next Surah when no repeat or loop is applied
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={autoAdvanceOnPlayOnce}
            onClick={onToggleAutoAdvance}
            className={`min-h-[32px] w-14 rounded-full p-1 transition-colors shrink-0 ${
              autoAdvanceOnPlayOnce ? 'bg-[#087C56]' : 'bg-[#0B0D0C] border border-[#F1F3F2]/15'
            }`}
          >
            <span
              className={`block w-6 h-6 rounded-full bg-[#F1F3F2] transition-transform ${
                autoAdvanceOnPlayOnce ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="pt-2 border-t border-[#F1F3F2]/[0.06] flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-[#F1F3F2]">Install App</p>
            <p className="text-xs text-[#AAB3AE]">
              Install Quran Player to your home screen for fast app launch
            </p>
          </div>
          <PWAInstallButton />
        </div>
      </section>

      {/* Sources & Reciter Catalogue Attribution */}
      <section className="rounded-2xl bg-[#111312] border border-[#F1F3F2]/[0.08] p-4 space-y-4">
        <h2 className="text-base font-semibold text-[#F1F3F2]">Text & Audio Sources</h2>

        <div className="rounded-xl bg-[#0B0D0C] border border-[#F1F3F2]/[0.06] p-3.5 space-y-1.5">
          <p className="text-xs font-semibold text-[#F1F3F2]">Quranic Text & Translation</p>
          <p className="text-xs text-[#AAB3AE]">
            Arabic Script: {TRANSLATION_SOURCE_INFO.arabicEditionName}
          </p>
          <p className="text-xs text-[#AAB3AE]">
            English Translation: {TRANSLATION_SOURCE_INFO.name} ({TRANSLATION_SOURCE_INFO.editionId})
          </p>
          <p className="text-xs text-[#59635F]">Provider: {TRANSLATION_SOURCE_INFO.provider}</p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#F1F3F2]">Reciter Catalogue Status</p>
          <div className="divide-y divide-[#F1F3F2]/[0.06] rounded-xl bg-[#0B0D0C] border border-[#F1F3F2]/[0.06] overflow-hidden">
            {RECITERS.map((r) => (
              <div key={r.id} className="px-3.5 py-2.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#F1F3F2] truncate">{r.displayName}</p>
                  <p className="text-[11px] text-[#AAB3AE] truncate">{r.sourceAttribution}</p>
                </div>
                <span
                  className={`text-[11px] font-medium shrink-0 ${
                    r.availability === 'available'
                      ? 'text-[#087C56]'
                      : r.availability === 'partial'
                      ? 'text-amber-400'
                      : 'text-[#59635F]'
                  }`}
                >
                  {r.availabilityLabel}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
