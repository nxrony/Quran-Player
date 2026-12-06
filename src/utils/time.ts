/**
 * Formats seconds into HH:MM:SS (always padded) for timestamp inputs and long Surahs,
 * or MM:SS when compact display is preferred and duration < 1 hour.
 */
export function formatHMS(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) {
    return '00:00:00';
  }
  const rounded = Math.floor(totalSeconds);
  const hours = Math.floor(rounded / 3600);
  const minutes = Math.floor((rounded % 3600) / 60);
  const seconds = rounded % 60;
  return [hours, minutes, seconds]
    .map((v) => String(v).padStart(2, '0'))
    .join(':');
}

export function formatPlayerTime(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) {
    return '00:00';
  }
  const rounded = Math.floor(totalSeconds);
  const hours = Math.floor(rounded / 3600);
  const minutes = Math.floor((rounded % 3600) / 60);
  const seconds = rounded % 60;
  if (hours > 0) {
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export interface ParsedTimestampResult {
  valid: boolean;
  seconds: number;
  normalized: string;
  error?: string;
}

/**
 * Parses strictly formatted HH:MM:SS (e.g., 00:02:10) into total seconds.
 */
export function parseHMS(input: string): ParsedTimestampResult {
  const trimmed = input.trim();
  const match = /^(\d{1,2}):(\d{2}):(\d{2})$/.exec(trimmed);
  if (!match) {
    return {
      valid: false,
      seconds: 0,
      normalized: trimmed,
      error: 'Use HH:MM:SS format (e.g. 00:02:10).',
    };
  }
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  const seconds = Number(match[3]);

  if (
    Number.isNaN(hours) ||
    Number.isNaN(minutes) ||
    Number.isNaN(seconds) ||
    hours < 0 ||
    minutes < 0 ||
    minutes > 59 ||
    seconds < 0 ||
    seconds > 59
  ) {
    return {
      valid: false,
      seconds: 0,
      normalized: trimmed,
      error: 'Minutes and seconds must be between 00 and 59.',
    };
  }

  const total = hours * 3600 + minutes * 60 + seconds;
  return {
    valid: true,
    seconds: total,
    normalized: formatHMS(total),
  };
}

export interface LoopRangeValidation {
  valid: boolean;
  startSec: number;
  endSec: number;
  normalizedStart: string;
  normalizedEnd: string;
  error?: string;
}

export function validateLoopTimestamps(
  startInput: string,
  endInput: string,
  audioDuration: number
): LoopRangeValidation {
  const startParsed = parseHMS(startInput);
  if (!startParsed.valid) {
    return {
      valid: false,
      startSec: 0,
      endSec: 0,
      normalizedStart: startInput,
      normalizedEnd: endInput,
      error: `Start Time (A): ${startParsed.error}`,
    };
  }

  const endParsed = parseHMS(endInput);
  if (!endParsed.valid) {
    return {
      valid: false,
      startSec: startParsed.seconds,
      endSec: 0,
      normalizedStart: startParsed.normalized,
      normalizedEnd: endInput,
      error: `End Time (B): ${endParsed.error}`,
    };
  }

  if (startParsed.seconds < 0) {
    return {
      valid: false,
      startSec: startParsed.seconds,
      endSec: endParsed.seconds,
      normalizedStart: startParsed.normalized,
      normalizedEnd: endParsed.normalized,
      error: 'Start Time (A) must be 00:00:00 or greater.',
    };
  }

  if (endParsed.seconds <= startParsed.seconds) {
    return {
      valid: false,
      startSec: startParsed.seconds,
      endSec: endParsed.seconds,
      normalizedStart: startParsed.normalized,
      normalizedEnd: endParsed.normalized,
      error: 'End Time (B) must be greater than Start Time (A).',
    };
  }

  if (audioDuration > 0 && endParsed.seconds > audioDuration) {
    return {
      valid: false,
      startSec: startParsed.seconds,
      endSec: endParsed.seconds,
      normalizedStart: startParsed.normalized,
      normalizedEnd: endParsed.normalized,
      error: `End Time (B) exceeds the Surah audio duration (${formatHMS(audioDuration)}).`,
    };
  }

  return {
    valid: true,
    startSec: startParsed.seconds,
    endSec: endParsed.seconds,
    normalizedStart: startParsed.normalized,
    normalizedEnd: endParsed.normalized,
  };
}
