import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Play, Repeat, RotateCcw, Square } from 'lucide-react';
import { CustomLoopConfig, PlaybackMode, RepeatTarget } from '../hooks/useQuranAudio';
import { formatHMS } from '../utils/time';

interface PlaybackSettingsCardProps {
  playbackMode: PlaybackMode;
  onChangeMode: (mode: PlaybackMode) => void;
  repeatTarget: RepeatTarget;
  onChangeRepeatTarget: (target: RepeatTarget) => void;
  currentIteration: number;
  customLoop: CustomLoopConfig;
  currentTime: number;
  duration: number;
  isAudioAvailable: boolean;
  onUpdateLoopInput: (field: 'startInput' | 'endInput', value: string) => void;
  onApplyLoop: () => boolean;
  onStartLoop: () => void;
  onStopLoop: () => void;
  onClearLoop: () => void;
}

const PRESET_REPEATS: { label: string; value: RepeatTarget }[] = [
  { label: 'Play once', value: 1 },
  { label: '2×', value: 2 },
  { label: '3×', value: 3 },
  { label: '5×', value: 5 },
  { label: 'Unlimited', value: 'unlimited' },
];

export const PlaybackSettingsCard: React.FC<PlaybackSettingsCardProps> = ({
  playbackMode,
  onChangeMode,
  repeatTarget,
  onChangeRepeatTarget,
  currentIteration,
  customLoop,
  currentTime,
  duration,
  isAudioAvailable,
  onUpdateLoopInput,
  onApplyLoop,
  onStartLoop,
  onStopLoop,
  onClearLoop,
}) => {
  const isCustomRepeatCount =
    typeof repeatTarget === 'number' && ![1, 2, 3, 5].includes(repeatTarget);
  const [customCountInput, setCustomCountInput] = useState<string>(
    isCustomRepeatCount ? String(repeatTarget) : '10'
  );
  const [showCustomCountEditor, setShowCustomCountEditor] = useState(isCustomRepeatCount);

  useEffect(() => {
    if (isCustomRepeatCount) {
      setCustomCountInput(String(repeatTarget));
      setShowCustomCountEditor(true);
    }
  }, [isCustomRepeatCount, repeatTarget]);

  const handleApplyCustomRepeat = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(customCountInput, 10);
    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= 999) {
      onChangeRepeatTarget(parsed);
    }
  };

  const segmentLengthSec =
    customLoop.appliedStartSec !== null && customLoop.appliedEndSec !== null
      ? Math.max(0, customLoop.appliedEndSec - customLoop.appliedStartSec)
      : null;

  return (
    <section
      aria-label="Playback Settings"
      className="rounded-2xl bg-[#111312] border border-[#F1F3F2]/[0.08] p-4 space-y-4"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-[#F1F3F2]">Playback Mode</h2>
        {playbackMode === 'surah_repeat' ? (
          <span className="text-xs font-mono-tabular text-[#AAB3AE]">
            Surah Loop: {currentIteration} / {repeatTarget === 'unlimited' ? '∞' : repeatTarget}
          </span>
        ) : (
          <span className="text-xs font-mono-tabular text-[#AAB3AE]">
            {customLoop.isActive
              ? `Active · Cycle ${customLoop.cycleCount}`
              : segmentLengthSec !== null
              ? `Ready · ${Math.round(segmentLengthSec)}s`
              : 'A / B Inactive'}
          </span>
        )}
      </div>

      {/* Mode Switcher: Surah Repeat vs Custom Timestamp Loop */}
      <div
        role="tablist"
        aria-label="Playback mode selection"
        className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#0B0D0C] border border-[#F1F3F2]/[0.06]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={playbackMode === 'surah_repeat'}
          onClick={() => onChangeMode('surah_repeat')}
          className={`min-h-[44px] px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
            playbackMode === 'surah_repeat'
              ? 'bg-[#087C56] text-[#F1F3F2]'
              : 'text-[#AAB3AE] hover:text-[#F1F3F2]'
          }`}
        >
          Surah Repeat
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={playbackMode === 'custom_loop'}
          onClick={() => onChangeMode('custom_loop')}
          className={`min-h-[44px] px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
            playbackMode === 'custom_loop'
              ? 'bg-[#087C56] text-[#F1F3F2]'
              : 'text-[#AAB3AE] hover:text-[#F1F3F2]'
          }`}
        >
          Custom Timestamp Loop
        </button>
      </div>

      {/* Mode A: Surah Repeat Controls */}
      {playbackMode === 'surah_repeat' && (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {PRESET_REPEATS.map((option) => {
              const active = !showCustomCountEditor && repeatTarget === option.value;
              return (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => {
                    setShowCustomCountEditor(false);
                    onChangeRepeatTarget(option.value);
                  }}
                  className={`min-h-[44px] px-2.5 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#087C56] border-[#087C56] text-[#F1F3F2]'
                      : 'bg-[#0B0D0C] border-[#F1F3F2]/[0.08] text-[#AAB3AE] hover:text-[#F1F3F2] hover:border-[#145B43]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setShowCustomCountEditor(true);
                const parsed = parseInt(customCountInput, 10);
                if (!Number.isNaN(parsed) && parsed >= 1) {
                  onChangeRepeatTarget(parsed);
                }
              }}
              className={`min-h-[44px] px-2.5 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap ${
                showCustomCountEditor || isCustomRepeatCount
                  ? 'bg-[#087C56] border-[#087C56] text-[#F1F3F2]'
                  : 'bg-[#0B0D0C] border-[#F1F3F2]/[0.08] text-[#AAB3AE] hover:text-[#F1F3F2] hover:border-[#145B43]'
              }`}
            >
              Custom
            </button>
          </div>

          {showCustomCountEditor && (
            <form onSubmit={handleApplyCustomRepeat} className="flex items-center gap-2">
              <label htmlFor="custom-repeat-count" className="text-xs text-[#AAB3AE] shrink-0">
                Repeat count:
              </label>
              <input
                id="custom-repeat-count"
                type="number"
                min={1}
                max={999}
                value={customCountInput}
                onChange={(e) => {
                  setCustomCountInput(e.target.value);
                  const val = parseInt(e.target.value, 10);
                  if (!Number.isNaN(val) && val >= 1 && val <= 999) {
                    onChangeRepeatTarget(val);
                  }
                }}
                className="w-24 min-h-[44px] rounded-xl bg-[#0B0D0C] border border-[#F1F3F2]/10 px-3 text-sm font-mono-tabular text-[#F1F3F2] focus:outline-none focus:border-[#087C56]"
              />
              <button
                type="submit"
                className="min-h-[44px] px-3.5 rounded-xl bg-[#145B43] text-xs font-medium text-[#F1F3F2] hover:bg-[#087C56] transition-colors"
              >
                Set
              </button>
            </form>
          )}
        </div>
      )}

      {/* Mode B: Custom Timestamp Loop Controls */}
      {playbackMode === 'custom_loop' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-semibold text-[#AAB3AE]">Custom Loop Settings</h3>
            {duration > 0 && (
              <span className="text-xs font-mono-tabular text-[#59635F]">
                Max {formatHMS(duration)}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="loop-start-time" className="text-xs font-medium text-[#F1F3F2]">
                  A: Start Time
                </label>
                <button
                  type="button"
                  onClick={() => onUpdateLoopInput('startInput', formatHMS(currentTime))}
                  className="text-[11px] font-medium text-[#087C56] hover:underline whitespace-nowrap"
                >
                  Use current
                </button>
              </div>
              <input
                id="loop-start-time"
                type="text"
                inputMode="numeric"
                placeholder="00:02:10"
                value={customLoop.startInput}
                onChange={(e) => onUpdateLoopInput('startInput', e.target.value)}
                className="w-full min-h-[44px] rounded-xl bg-[#0B0D0C] border border-[#F1F3F2]/10 px-3 text-sm font-mono-tabular text-[#F1F3F2] placeholder:text-[#59635F] focus:outline-none focus:border-[#087C56]"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="loop-end-time" className="text-xs font-medium text-[#F1F3F2]">
                  B: End Time
                </label>
                <button
                  type="button"
                  onClick={() => onUpdateLoopInput('endInput', formatHMS(currentTime))}
                  className="text-[11px] font-medium text-[#087C56] hover:underline whitespace-nowrap"
                >
                  Use current
                </button>
              </div>
              <input
                id="loop-end-time"
                type="text"
                inputMode="numeric"
                placeholder="00:03:13"
                value={customLoop.endInput}
                onChange={(e) => onUpdateLoopInput('endInput', e.target.value)}
                className="w-full min-h-[44px] rounded-xl bg-[#0B0D0C] border border-[#F1F3F2]/10 px-3 text-sm font-mono-tabular text-[#F1F3F2] placeholder:text-[#59635F] focus:outline-none focus:border-[#087C56]"
              />
            </div>
          </div>

          {customLoop.error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl bg-red-950/40 border border-red-500/30 px-3 py-2.5 text-xs text-red-200"
            >
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{customLoop.error}</span>
            </div>
          )}

          {!customLoop.error && customLoop.notice && (
            <div
              role="status"
              className="flex items-start gap-2 rounded-xl bg-[#087C56]/15 border border-[#087C56]/40 px-3 py-2 text-xs text-[#F1F3F2]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#087C56] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{customLoop.notice}</span>
            </div>
          )}

          {customLoop.isActive &&
            customLoop.appliedStartSec !== null &&
            customLoop.appliedEndSec !== null && (
              <div className="flex items-center justify-between gap-2 rounded-xl bg-[#087C56]/15 border border-[#087C56]/50 px-3 py-2 text-xs text-[#F1F3F2]">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Repeat className="w-3.5 h-3.5 text-[#087C56]" aria-hidden="true" />
                  <span>
                    Looping {formatHMS(customLoop.appliedStartSec)} –{' '}
                    {formatHMS(customLoop.appliedEndSec)}
                  </span>
                </span>
                <span className="font-mono-tabular text-[#AAB3AE]">
                  {Math.round(customLoop.appliedEndSec - customLoop.appliedStartSec)}s
                </span>
              </div>
            )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              type="button"
              onClick={onApplyLoop}
              disabled={!isAudioAvailable}
              className="min-h-[44px] px-3 rounded-xl bg-[#0B0D0C] border border-[#F1F3F2]/10 text-xs font-medium text-[#F1F3F2] hover:border-[#087C56] disabled:text-[#59635F] disabled:border-[#F1F3F2]/[0.05] disabled:cursor-not-allowed transition-colors whitespace-nowrap"
            >
              Apply Loop
            </button>
            <button
              type="button"
              onClick={onStartLoop}
              disabled={!isAudioAvailable}
              className="min-h-[44px] px-3 rounded-xl bg-[#087C56] text-xs font-medium text-[#F1F3F2] hover:bg-[#145B43] disabled:bg-[#59635F]/30 disabled:text-[#59635F] disabled:cursor-not-allowed transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>Start Loop</span>
            </button>
            <button
              type="button"
              onClick={onStopLoop}
              disabled={!customLoop.isActive}
              className="min-h-[44px] px-3 rounded-xl bg-[#0B0D0C] border border-[#F1F3F2]/10 text-xs font-medium text-[#F1F3F2] hover:border-[#F1F3F2]/30 disabled:text-[#59635F] disabled:border-[#F1F3F2]/[0.05] disabled:cursor-not-allowed transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <Square className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Stop Loop</span>
            </button>
            <button
              type="button"
              onClick={onClearLoop}
              className="min-h-[44px] px-3 rounded-xl bg-[#0B0D0C] border border-[#F1F3F2]/10 text-xs font-medium text-[#AAB3AE] hover:text-[#F1F3F2] hover:border-[#F1F3F2]/30 transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear Loop</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
