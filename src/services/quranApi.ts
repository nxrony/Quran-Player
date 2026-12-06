export interface QuranAyah {
  numberInSurah: number;
  arabicText: string;
  englishText: string;
}

export interface SurahTextPayload {
  surahNumber: number;
  arabicEdition: string;
  englishEdition: string;
  translationSourceName: string;
  ayahs: QuranAyah[];
}

const MEMORY_CACHE = new Map<number, SurahTextPayload>();
const STORAGE_CACHE_KEY = 'quran_player_surah_text_cache_v1';
const MAX_CACHED_SURAHS = 5;

export const TRANSLATION_SOURCE_INFO = {
  editionId: 'en.sahih',
  name: 'Sahih International',
  arabicEditionId: 'quran-uthmani',
  arabicEditionName: 'Quran Uthmani (AlQuran Cloud)',
  provider: 'AlQuran Cloud API (api.alquran.cloud)',
};

function readStorageCache(): Record<string, SurahTextPayload> {
  try {
    const raw = localStorage.getItem(STORAGE_CACHE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, SurahTextPayload>;
  } catch {
    return {};
  }
}

function writeStorageCache(surahNumber: number, payload: SurahTextPayload): void {
  try {
    const existing = readStorageCache();
    const keys = Object.keys(existing).filter((k) => Number(k) !== surahNumber);
    while (keys.length >= MAX_CACHED_SURAHS) {
      const oldest = keys.shift();
      if (oldest) delete existing[oldest];
    }
    existing[String(surahNumber)] = payload;
    localStorage.setItem(STORAGE_CACHE_KEY, JSON.stringify(existing));
  } catch {
    // Ignore storage quota errors cleanly on budget devices
  }
}

export async function fetchSurahText(
  surahNumber: number,
  signal?: AbortSignal
): Promise<SurahTextPayload> {
  const memHit = MEMORY_CACHE.get(surahNumber);
  if (memHit) {
    return memHit;
  }

  const storageCache = readStorageCache();
  const storageHit = storageCache[String(surahNumber)];
  if (storageHit && Array.isArray(storageHit.ayahs) && storageHit.ayahs.length > 0) {
    MEMORY_CACHE.set(surahNumber, storageHit);
    return storageHit;
  }

  const url = `https://api.alquran.cloud/v1/surah/${surahNumber}/editions/${TRANSLATION_SOURCE_INFO.arabicEditionId},${TRANSLATION_SOURCE_INFO.editionId}`;
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Failed to load Surah ${surahNumber} text (HTTP ${response.status}).`);
  }

  const json = await response.json();
  if (!json || json.code !== 200 || !Array.isArray(json.data) || json.data.length < 2) {
    throw new Error(`Unexpected Quran API response for Surah ${surahNumber}.`);
  }

  const arabicData = json.data[0];
  const englishData = json.data[1];

  const ayahs: QuranAyah[] = arabicData.ayahs.map(
    (arAyah: { numberInSurah: number; text: string }, idx: number) => ({
      numberInSurah: arAyah.numberInSurah,
      arabicText: arAyah.text,
      englishText: englishData.ayahs[idx]?.text ?? '',
    })
  );

  const payload: SurahTextPayload = {
    surahNumber,
    arabicEdition: TRANSLATION_SOURCE_INFO.arabicEditionName,
    englishEdition: TRANSLATION_SOURCE_INFO.editionId,
    translationSourceName: TRANSLATION_SOURCE_INFO.name,
    ayahs,
  };

  MEMORY_CACHE.set(surahNumber, payload);
  writeStorageCache(surahNumber, payload);
  return payload;
}

export interface AyahTimestamp {
  ayahNumber: number;
  startSec: number;
  endSec: number;
}

const TIMESTAMPS_CACHE = new Map<string, AyahTimestamp[]>();

export async function fetchChapterAyahTimestamps(
  quranComReciterId: number,
  surahNumber: number,
  signal?: AbortSignal
): Promise<AyahTimestamp[]> {
  const cacheKey = `${quranComReciterId}:${surahNumber}`;
  const cached = TIMESTAMPS_CACHE.get(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    const url = `https://api.quran.com/api/v4/chapter_recitations/${quranComReciterId}/${surahNumber}?segments=true`;
    const response = await fetch(url, { signal });
    if (!response.ok) return [];

    const json = await response.json();
    const rawTimestamps = json?.audio_file?.timestamps;
    if (!Array.isArray(rawTimestamps) || rawTimestamps.length === 0) {
      return [];
    }

    const parsed: AyahTimestamp[] = rawTimestamps
      .map((entry: { verse_key?: string; timestamp_from?: number; timestamp_to?: number }) => {
        const parts = String(entry.verse_key ?? '').split(':');
        const ayahNumber = Number(parts[1]);
        const startSec = Number(entry.timestamp_from) / 1000;
        const endSec = Number(entry.timestamp_to) / 1000;
        if (
          !Number.isFinite(ayahNumber) ||
          ayahNumber <= 0 ||
          !Number.isFinite(startSec) ||
          !Number.isFinite(endSec)
        ) {
          return null;
        }
        return { ayahNumber, startSec, endSec };
      })
      .filter((item): item is AyahTimestamp => item !== null);

    if (TIMESTAMPS_CACHE.size >= 12) {
      const oldestKey = TIMESTAMPS_CACHE.keys().next().value;
      if (oldestKey) TIMESTAMPS_CACHE.delete(oldestKey);
    }
    TIMESTAMPS_CACHE.set(cacheKey, parsed);
    return parsed;
  } catch {
    return [];
  }
}

