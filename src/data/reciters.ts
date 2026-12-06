export type ReciterAvailability = 'available' | 'partial' | 'not_configured';

export interface ReciterCatalogEntry {
  id: string;
  displayName: string;
  arabicName: string;
  style: string;
  availability: ReciterAvailability;
  availabilityLabel: string;
  sourceAttribution: string;
  audioFormat: 'audio/mpeg' | null;
  availableSurahs: number[];
  quranComReciterId?: number;
  getAudioUrl: (surahNumber: number) => string | null;
  getFallbackAudioUrl?: (surahNumber: number) => string | null;
}

const ALL_114_SURAHS: number[] = Array.from({ length: 114 }, (_, i) => i + 1);

function padSurah(surahNumber: number): string {
  return String(surahNumber).padStart(3, '0');
}

const UNSORTED_RECITERS: ReciterCatalogEntry[] = [
  {
    id: 'abdul-basit-murattal',
    displayName: 'Abdul Basit Murattal',
    arabicName: 'عبد الباسط عبد الصمد (مرتل)',
    style: 'Hafs an Asim · Murattal',
    availability: 'available',
    availabilityLabel: 'Available (114 Surahs)',
    sourceAttribution: 'Quran.com Audio CDN / MP3Quran.net',
    audioFormat: 'audio/mpeg',
    availableSurahs: ALL_114_SURAHS,
    quranComReciterId: 2,
    getAudioUrl: (surahNumber) =>
      `https://download.quranicaudio.com/qdc/abdul_baset/murattal/${surahNumber}.mp3`,
    getFallbackAudioUrl: (surahNumber) =>
      `https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/${padSurah(surahNumber)}.mp3`,
  },
  {
    id: 'abdur-rahman-sudais',
    displayName: 'Abdur Rahman Sudais',
    arabicName: 'عبد الرحمن السديس',
    style: 'Hafs an Asim · Murattal',
    availability: 'available',
    availabilityLabel: 'Available (114 Surahs)',
    sourceAttribution: 'Quran.com Audio CDN / MP3Quran.net',
    audioFormat: 'audio/mpeg',
    availableSurahs: ALL_114_SURAHS,
    quranComReciterId: 3,
    getAudioUrl: (surahNumber) =>
      `https://download.quranicaudio.com/qdc/abdurrahmaan_as_sudais/murattal/${surahNumber}.mp3`,
    getFallbackAudioUrl: (surahNumber) =>
      `https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/${padSurah(surahNumber)}.mp3`,
  },
  {
    id: 'ahmed-al-ajamy',
    displayName: 'Ahmed Ibn Ali Al Ajamy',
    arabicName: 'أحمد بن علي العجمي',
    style: 'Hafs an Asim · Murattal',
    availability: 'available',
    availabilityLabel: 'Available (114 Surahs)',
    sourceAttribution: 'MP3Quran.net CDN',
    audioFormat: 'audio/mpeg',
    availableSurahs: ALL_114_SURAHS,
    getAudioUrl: (surahNumber) =>
      `https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/${padSurah(surahNumber)}.mp3`,
  },
  {
    id: 'maher-al-muaiqly',
    displayName: 'Maher Al-Muaiqly',
    arabicName: 'ماهر المعيقلي',
    style: 'Hafs an Asim · Murattal',
    availability: 'available',
    availabilityLabel: 'Available (114 Surahs)',
    sourceAttribution: 'MP3Quran.net CDN',
    audioFormat: 'audio/mpeg',
    availableSurahs: ALL_114_SURAHS,
    getAudioUrl: (surahNumber) =>
      `https://cdn.mp3quran.net/audio/maher-muaiqly/r1/${padSurah(surahNumber)}.mp3`,
  },
  {
    id: 'mishary-al-afasy',
    displayName: 'Mishary Alafasy',
    arabicName: 'مشاري راشد العفاسي',
    style: 'Hafs an Asim · Murattal',
    availability: 'available',
    availabilityLabel: 'Available (114 Surahs)',
    sourceAttribution: 'Quran.com Audio CDN / MP3Quran.net',
    audioFormat: 'audio/mpeg',
    availableSurahs: ALL_114_SURAHS,
    quranComReciterId: 7,
    getAudioUrl: (surahNumber) =>
      `https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/${surahNumber}.mp3`,
    getFallbackAudioUrl: (surahNumber) =>
      `https://cdn.mp3quran.net/audio/mishary-alafasy/r1/${padSurah(surahNumber)}.mp3`,
  },
  {
    id: 'sheikh-saad-al-ghamdi',
    displayName: 'Sheikh Saad Al-Ghamdi',
    arabicName: 'سعد الغامدي',
    style: 'Hafs an Asim · Murattal',
    availability: 'available',
    availabilityLabel: 'Available (114 Surahs)',
    sourceAttribution: 'MP3Quran.net CDN',
    audioFormat: 'audio/mpeg',
    availableSurahs: ALL_114_SURAHS,
    getAudioUrl: (surahNumber) =>
      `https://cdn.mp3quran.net/audio/saad-ghamdi/r1/${padSurah(surahNumber)}.mp3`,
  },
  {
    id: 'yasser-al-dosari',
    displayName: 'Yasser Al-Dosari',
    arabicName: 'ياسر الدوسري',
    style: 'Hafs an Asim · Murattal',
    availability: 'available',
    availabilityLabel: 'Available (114 Surahs)',
    sourceAttribution: 'Quran.com Audio CDN / MP3Quran.net',
    audioFormat: 'audio/mpeg',
    availableSurahs: ALL_114_SURAHS,
    quranComReciterId: 97,
    getAudioUrl: (surahNumber) =>
      `https://download.quranicaudio.com/quran/yasser_ad-dussary/${padSurah(surahNumber)}.mp3`,
    getFallbackAudioUrl: (surahNumber) =>
      `https://cdn.mp3quran.net/audio/yasser-dosari/r1/${padSurah(surahNumber)}.mp3`,
  },
];

export const RECITERS: ReciterCatalogEntry[] = [...UNSORTED_RECITERS].sort((a, b) =>
  a.displayName.localeCompare(b.displayName)
);

export function getReciterById(reciterId: string): ReciterCatalogEntry {
  return RECITERS.find((r) => r.id === reciterId) ?? RECITERS[0];
}

export interface ResolvedAudioEntry {
  reciterId: string;
  displayName: string;
  surahNumber: number;
  audioUrl: string | null;
  fallbackAudioUrl: string | null;
  audioFormat: 'audio/mpeg' | null;
  availability: ReciterAvailability;
  isSurahAvailable: boolean;
  sourceAttribution: string;
  quranComReciterId?: number;
}

export function resolveReciterAudio(
  reciterId: string,
  surahNumber: number
): ResolvedAudioEntry {
  const reciter = getReciterById(reciterId);
  const isSurahAvailable =
    reciter.availability !== 'not_configured' &&
    reciter.availableSurahs.includes(surahNumber);

  return {
    reciterId: reciter.id,
    displayName: reciter.displayName,
    surahNumber,
    audioUrl: isSurahAvailable ? reciter.getAudioUrl(surahNumber) : null,
    fallbackAudioUrl:
      isSurahAvailable && reciter.getFallbackAudioUrl
        ? reciter.getFallbackAudioUrl(surahNumber)
        : null,
    audioFormat: reciter.audioFormat,
    availability: reciter.availability,
    isSurahAvailable,
    sourceAttribution: reciter.sourceAttribution,
    quranComReciterId: reciter.quranComReciterId,
  };
}
