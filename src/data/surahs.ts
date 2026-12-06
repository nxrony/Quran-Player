export interface SurahMeta {
  number: number;
  arabicName: string;
  englishName: string;
  englishTranslation: string;
  numberOfAyahs: number;
  revelationType: 'Makki' | 'Madani';
}

export const SURAHS: SurahMeta[] = [
  {
    "number": 1,
    "arabicName": "سُورَةُ ٱلْفَاتِحَةِ",
    "englishName": "Al-Faatiha",
    "englishTranslation": "The Opening",
    "numberOfAyahs": 7,
    "revelationType": "Makki"
  },
  {
    "number": 2,
    "arabicName": "سُورَةُ البَقَرَةِ",
    "englishName": "Al-Baqara",
    "englishTranslation": "The Cow",
    "numberOfAyahs": 286,
    "revelationType": "Madani"
  },
  {
    "number": 3,
    "arabicName": "سُورَةُ آلِ عِمۡرَانَ",
    "englishName": "Aal-i-Imraan",
    "englishTranslation": "The Family of Imraan",
    "numberOfAyahs": 200,
    "revelationType": "Madani"
  },
  {
    "number": 4,
    "arabicName": "سُورَةُ النِّسَاءِ",
    "englishName": "An-Nisaa",
    "englishTranslation": "The Women",
    "numberOfAyahs": 176,
    "revelationType": "Madani"
  },
  {
    "number": 5,
    "arabicName": "سُورَةُ المَائـِدَةِ",
    "englishName": "Al-Maaida",
    "englishTranslation": "The Table",
    "numberOfAyahs": 120,
    "revelationType": "Madani"
  },
  {
    "number": 6,
    "arabicName": "سُورَةُ الأَنۡعَامِ",
    "englishName": "Al-An'aam",
    "englishTranslation": "The Cattle",
    "numberOfAyahs": 165,
    "revelationType": "Makki"
  },
  {
    "number": 7,
    "arabicName": "سُورَةُ الأَعۡرَافِ",
    "englishName": "Al-A'raaf",
    "englishTranslation": "The Heights",
    "numberOfAyahs": 206,
    "revelationType": "Makki"
  },
  {
    "number": 8,
    "arabicName": "سُورَةُ الأَنفَالِ",
    "englishName": "Al-Anfaal",
    "englishTranslation": "The Spoils of War",
    "numberOfAyahs": 75,
    "revelationType": "Madani"
  },
  {
    "number": 9,
    "arabicName": "سُورَةُ التَّوۡبَةِ",
    "englishName": "At-Tawba",
    "englishTranslation": "The Repentance",
    "numberOfAyahs": 129,
    "revelationType": "Madani"
  },
  {
    "number": 10,
    "arabicName": "سُورَةُ يُونُسَ",
    "englishName": "Yunus",
    "englishTranslation": "Jonas",
    "numberOfAyahs": 109,
    "revelationType": "Makki"
  },
  {
    "number": 11,
    "arabicName": "سُورَةُ هُودٍ",
    "englishName": "Hud",
    "englishTranslation": "Hud",
    "numberOfAyahs": 123,
    "revelationType": "Makki"
  },
  {
    "number": 12,
    "arabicName": "سُورَةُ يُوسُفَ",
    "englishName": "Yusuf",
    "englishTranslation": "Joseph",
    "numberOfAyahs": 111,
    "revelationType": "Makki"
  },
  {
    "number": 13,
    "arabicName": "سُورَةُ الرَّعۡدِ",
    "englishName": "Ar-Ra'd",
    "englishTranslation": "The Thunder",
    "numberOfAyahs": 43,
    "revelationType": "Madani"
  },
  {
    "number": 14,
    "arabicName": "سُورَةُ إِبۡرَاهِيمَ",
    "englishName": "Ibrahim",
    "englishTranslation": "Abraham",
    "numberOfAyahs": 52,
    "revelationType": "Makki"
  },
  {
    "number": 15,
    "arabicName": "سُورَةُ الحِجۡرِ",
    "englishName": "Al-Hijr",
    "englishTranslation": "The Rock",
    "numberOfAyahs": 99,
    "revelationType": "Makki"
  },
  {
    "number": 16,
    "arabicName": "سُورَةُ النَّحۡلِ",
    "englishName": "An-Nahl",
    "englishTranslation": "The Bee",
    "numberOfAyahs": 128,
    "revelationType": "Makki"
  },
  {
    "number": 17,
    "arabicName": "سُورَةُ الإِسۡرَاءِ",
    "englishName": "Al-Israa",
    "englishTranslation": "The Night Journey",
    "numberOfAyahs": 111,
    "revelationType": "Makki"
  },
  {
    "number": 18,
    "arabicName": "سُورَةُ الكَهۡفِ",
    "englishName": "Al-Kahf",
    "englishTranslation": "The Cave",
    "numberOfAyahs": 110,
    "revelationType": "Makki"
  },
  {
    "number": 19,
    "arabicName": "سُورَةُ مَرۡيَمَ",
    "englishName": "Maryam",
    "englishTranslation": "Mary",
    "numberOfAyahs": 98,
    "revelationType": "Makki"
  },
  {
    "number": 20,
    "arabicName": "سُورَةُ طه",
    "englishName": "Taa-Haa",
    "englishTranslation": "Taa-Haa",
    "numberOfAyahs": 135,
    "revelationType": "Makki"
  },
  {
    "number": 21,
    "arabicName": "سُورَةُ الأَنبِيَاءِ",
    "englishName": "Al-Anbiyaa",
    "englishTranslation": "The Prophets",
    "numberOfAyahs": 112,
    "revelationType": "Makki"
  },
  {
    "number": 22,
    "arabicName": "سُورَةُ الحَجِّ",
    "englishName": "Al-Hajj",
    "englishTranslation": "The Pilgrimage",
    "numberOfAyahs": 78,
    "revelationType": "Madani"
  },
  {
    "number": 23,
    "arabicName": "سُورَةُ المُؤۡمِنُونَ",
    "englishName": "Al-Muminoon",
    "englishTranslation": "The Believers",
    "numberOfAyahs": 118,
    "revelationType": "Makki"
  },
  {
    "number": 24,
    "arabicName": "سُورَةُ النُّورِ",
    "englishName": "An-Noor",
    "englishTranslation": "The Light",
    "numberOfAyahs": 64,
    "revelationType": "Madani"
  },
  {
    "number": 25,
    "arabicName": "سُورَةُ الفُرۡقَانِ",
    "englishName": "Al-Furqaan",
    "englishTranslation": "The Criterion",
    "numberOfAyahs": 77,
    "revelationType": "Makki"
  },
  {
    "number": 26,
    "arabicName": "سُورَةُ الشُّعَرَاءِ",
    "englishName": "Ash-Shu'araa",
    "englishTranslation": "The Poets",
    "numberOfAyahs": 227,
    "revelationType": "Makki"
  },
  {
    "number": 27,
    "arabicName": "سُورَةُ النَّمۡلِ",
    "englishName": "An-Naml",
    "englishTranslation": "The Ant",
    "numberOfAyahs": 93,
    "revelationType": "Makki"
  },
  {
    "number": 28,
    "arabicName": "سُورَةُ القَصَصِ",
    "englishName": "Al-Qasas",
    "englishTranslation": "The Stories",
    "numberOfAyahs": 88,
    "revelationType": "Makki"
  },
  {
    "number": 29,
    "arabicName": "سُورَةُ العَنكَبُوتِ",
    "englishName": "Al-Ankaboot",
    "englishTranslation": "The Spider",
    "numberOfAyahs": 69,
    "revelationType": "Makki"
  },
  {
    "number": 30,
    "arabicName": "سُورَةُ الرُّومِ",
    "englishName": "Ar-Room",
    "englishTranslation": "The Romans",
    "numberOfAyahs": 60,
    "revelationType": "Makki"
  },
  {
    "number": 31,
    "arabicName": "سُورَةُ لُقۡمَانَ",
    "englishName": "Luqman",
    "englishTranslation": "Luqman",
    "numberOfAyahs": 34,
    "revelationType": "Makki"
  },
  {
    "number": 32,
    "arabicName": "سُورَةُ السَّجۡدَةِ",
    "englishName": "As-Sajda",
    "englishTranslation": "The Prostration",
    "numberOfAyahs": 30,
    "revelationType": "Makki"
  },
  {
    "number": 33,
    "arabicName": "سُورَةُ الأَحۡزَابِ",
    "englishName": "Al-Ahzaab",
    "englishTranslation": "The Clans",
    "numberOfAyahs": 73,
    "revelationType": "Madani"
  },
  {
    "number": 34,
    "arabicName": "سُورَةُ سَبَإٍ",
    "englishName": "Saba",
    "englishTranslation": "Sheba",
    "numberOfAyahs": 54,
    "revelationType": "Makki"
  },
  {
    "number": 35,
    "arabicName": "سُورَةُ فَاطِرٍ",
    "englishName": "Faatir",
    "englishTranslation": "The Originator",
    "numberOfAyahs": 45,
    "revelationType": "Makki"
  },
  {
    "number": 36,
    "arabicName": "سُورَةُ يسٓ",
    "englishName": "Yaseen",
    "englishTranslation": "Yaseen",
    "numberOfAyahs": 83,
    "revelationType": "Makki"
  },
  {
    "number": 37,
    "arabicName": "سُورَةُ الصَّافَّاتِ",
    "englishName": "As-Saaffaat",
    "englishTranslation": "Those drawn up in Ranks",
    "numberOfAyahs": 182,
    "revelationType": "Makki"
  },
  {
    "number": 38,
    "arabicName": "سُورَةُ صٓ",
    "englishName": "Saad",
    "englishTranslation": "The letter Saad",
    "numberOfAyahs": 88,
    "revelationType": "Makki"
  },
  {
    "number": 39,
    "arabicName": "سُورَةُ الزُّمَرِ",
    "englishName": "Az-Zumar",
    "englishTranslation": "The Groups",
    "numberOfAyahs": 75,
    "revelationType": "Makki"
  },
  {
    "number": 40,
    "arabicName": "سُورَةُ غَافِرٍ",
    "englishName": "Ghafir",
    "englishTranslation": "The Forgiver",
    "numberOfAyahs": 85,
    "revelationType": "Makki"
  },
  {
    "number": 41,
    "arabicName": "سُورَةُ فُصِّلَتۡ",
    "englishName": "Fussilat",
    "englishTranslation": "Explained in detail",
    "numberOfAyahs": 54,
    "revelationType": "Makki"
  },
  {
    "number": 42,
    "arabicName": "سُورَةُ الشُّورَىٰ",
    "englishName": "Ash-Shura",
    "englishTranslation": "Consultation",
    "numberOfAyahs": 53,
    "revelationType": "Makki"
  },
  {
    "number": 43,
    "arabicName": "سُورَةُ الزُّخۡرُفِ",
    "englishName": "Az-Zukhruf",
    "englishTranslation": "Ornaments of gold",
    "numberOfAyahs": 89,
    "revelationType": "Makki"
  },
  {
    "number": 44,
    "arabicName": "سُورَةُ الدُّخَانِ",
    "englishName": "Ad-Dukhaan",
    "englishTranslation": "The Smoke",
    "numberOfAyahs": 59,
    "revelationType": "Makki"
  },
  {
    "number": 45,
    "arabicName": "سُورَةُ الجَاثِيَةِ",
    "englishName": "Al-Jaathiya",
    "englishTranslation": "Crouching",
    "numberOfAyahs": 37,
    "revelationType": "Makki"
  },
  {
    "number": 46,
    "arabicName": "سُورَةُ الأَحۡقَافِ",
    "englishName": "Al-Ahqaf",
    "englishTranslation": "The Dunes",
    "numberOfAyahs": 35,
    "revelationType": "Makki"
  },
  {
    "number": 47,
    "arabicName": "سُورَةُ مُحَمَّدٍ",
    "englishName": "Muhammad",
    "englishTranslation": "Muhammad",
    "numberOfAyahs": 38,
    "revelationType": "Madani"
  },
  {
    "number": 48,
    "arabicName": "سُورَةُ الفَتۡحِ",
    "englishName": "Al-Fath",
    "englishTranslation": "The Victory",
    "numberOfAyahs": 29,
    "revelationType": "Madani"
  },
  {
    "number": 49,
    "arabicName": "سُورَةُ الحُجُرَاتِ",
    "englishName": "Al-Hujuraat",
    "englishTranslation": "The Inner Apartments",
    "numberOfAyahs": 18,
    "revelationType": "Madani"
  },
  {
    "number": 50,
    "arabicName": "سُورَةُ قٓ",
    "englishName": "Qaaf",
    "englishTranslation": "The letter Qaaf",
    "numberOfAyahs": 45,
    "revelationType": "Makki"
  },
  {
    "number": 51,
    "arabicName": "سُورَةُ الذَّارِيَاتِ",
    "englishName": "Adh-Dhaariyat",
    "englishTranslation": "The Winnowing Winds",
    "numberOfAyahs": 60,
    "revelationType": "Makki"
  },
  {
    "number": 52,
    "arabicName": "سُورَةُ الطُّورِ",
    "englishName": "At-Tur",
    "englishTranslation": "The Mount",
    "numberOfAyahs": 49,
    "revelationType": "Makki"
  },
  {
    "number": 53,
    "arabicName": "سُورَةُ النَّجۡمِ",
    "englishName": "An-Najm",
    "englishTranslation": "The Star",
    "numberOfAyahs": 62,
    "revelationType": "Makki"
  },
  {
    "number": 54,
    "arabicName": "سُورَةُ القَمَرِ",
    "englishName": "Al-Qamar",
    "englishTranslation": "The Moon",
    "numberOfAyahs": 55,
    "revelationType": "Makki"
  },
  {
    "number": 55,
    "arabicName": "سُورَةُ الرَّحۡمَٰن",
    "englishName": "Ar-Rahmaan",
    "englishTranslation": "The Beneficent",
    "numberOfAyahs": 78,
    "revelationType": "Madani"
  },
  {
    "number": 56,
    "arabicName": "سُورَةُ الوَاقِعَةِ",
    "englishName": "Al-Waaqia",
    "englishTranslation": "The Inevitable",
    "numberOfAyahs": 96,
    "revelationType": "Makki"
  },
  {
    "number": 57,
    "arabicName": "سُورَةُ الحَدِيدِ",
    "englishName": "Al-Hadid",
    "englishTranslation": "The Iron",
    "numberOfAyahs": 29,
    "revelationType": "Madani"
  },
  {
    "number": 58,
    "arabicName": "سُورَةُ المُجَادلَةِ",
    "englishName": "Al-Mujaadila",
    "englishTranslation": "The Pleading Woman",
    "numberOfAyahs": 22,
    "revelationType": "Madani"
  },
  {
    "number": 59,
    "arabicName": "سُورَةُ الحَشۡرِ",
    "englishName": "Al-Hashr",
    "englishTranslation": "The Exile",
    "numberOfAyahs": 24,
    "revelationType": "Madani"
  },
  {
    "number": 60,
    "arabicName": "سُورَةُ المُمۡتَحنَةِ",
    "englishName": "Al-Mumtahana",
    "englishTranslation": "She that is to be examined",
    "numberOfAyahs": 13,
    "revelationType": "Madani"
  },
  {
    "number": 61,
    "arabicName": "سُورَةُ الصَّفِّ",
    "englishName": "As-Saff",
    "englishTranslation": "The Ranks",
    "numberOfAyahs": 14,
    "revelationType": "Madani"
  },
  {
    "number": 62,
    "arabicName": "سُورَةُ الجُمُعَةِ",
    "englishName": "Al-Jumu'a",
    "englishTranslation": "Friday",
    "numberOfAyahs": 11,
    "revelationType": "Madani"
  },
  {
    "number": 63,
    "arabicName": "سُورَةُ المُنَافِقُونَ",
    "englishName": "Al-Munaafiqoon",
    "englishTranslation": "The Hypocrites",
    "numberOfAyahs": 11,
    "revelationType": "Madani"
  },
  {
    "number": 64,
    "arabicName": "سُورَةُ التَّغَابُنِ",
    "englishName": "At-Taghaabun",
    "englishTranslation": "Mutual Disillusion",
    "numberOfAyahs": 18,
    "revelationType": "Madani"
  },
  {
    "number": 65,
    "arabicName": "سُورَةُ الطَّلَاقِ",
    "englishName": "At-Talaaq",
    "englishTranslation": "Divorce",
    "numberOfAyahs": 12,
    "revelationType": "Madani"
  },
  {
    "number": 66,
    "arabicName": "سُورَةُ التَّحۡرِيمِ",
    "englishName": "At-Tahrim",
    "englishTranslation": "The Prohibition",
    "numberOfAyahs": 12,
    "revelationType": "Madani"
  },
  {
    "number": 67,
    "arabicName": "سُورَةُ المُلۡكِ",
    "englishName": "Al-Mulk",
    "englishTranslation": "The Sovereignty",
    "numberOfAyahs": 30,
    "revelationType": "Makki"
  },
  {
    "number": 68,
    "arabicName": "سُورَةُ القَلَمِ",
    "englishName": "Al-Qalam",
    "englishTranslation": "The Pen",
    "numberOfAyahs": 52,
    "revelationType": "Makki"
  },
  {
    "number": 69,
    "arabicName": "سُورَةُ الحَاقَّةِ",
    "englishName": "Al-Haaqqa",
    "englishTranslation": "The Reality",
    "numberOfAyahs": 52,
    "revelationType": "Makki"
  },
  {
    "number": 70,
    "arabicName": "سُورَةُ المَعَارِجِ",
    "englishName": "Al-Ma'aarij",
    "englishTranslation": "The Ascending Stairways",
    "numberOfAyahs": 44,
    "revelationType": "Makki"
  },
  {
    "number": 71,
    "arabicName": "سُورَةُ نُوحٍ",
    "englishName": "Nooh",
    "englishTranslation": "Noah",
    "numberOfAyahs": 28,
    "revelationType": "Makki"
  },
  {
    "number": 72,
    "arabicName": "سُورَةُ الجِنِّ",
    "englishName": "Al-Jinn",
    "englishTranslation": "The Jinn",
    "numberOfAyahs": 28,
    "revelationType": "Makki"
  },
  {
    "number": 73,
    "arabicName": "سُورَةُ المُزَّمِّلِ",
    "englishName": "Al-Muzzammil",
    "englishTranslation": "The Enshrouded One",
    "numberOfAyahs": 20,
    "revelationType": "Makki"
  },
  {
    "number": 74,
    "arabicName": "سُورَةُ المُدَّثِّرِ",
    "englishName": "Al-Muddaththir",
    "englishTranslation": "The Cloaked One",
    "numberOfAyahs": 56,
    "revelationType": "Makki"
  },
  {
    "number": 75,
    "arabicName": "سُورَةُ القِيَامَةِ",
    "englishName": "Al-Qiyaama",
    "englishTranslation": "The Resurrection",
    "numberOfAyahs": 40,
    "revelationType": "Makki"
  },
  {
    "number": 76,
    "arabicName": "سُورَةُ الإِنسَانِ",
    "englishName": "Al-Insaan",
    "englishTranslation": "Man",
    "numberOfAyahs": 31,
    "revelationType": "Madani"
  },
  {
    "number": 77,
    "arabicName": "سُورَةُ المُرۡسَلَاتِ",
    "englishName": "Al-Mursalaat",
    "englishTranslation": "The Emissaries",
    "numberOfAyahs": 50,
    "revelationType": "Makki"
  },
  {
    "number": 78,
    "arabicName": "سُورَةُ النَّبَإِ",
    "englishName": "An-Naba",
    "englishTranslation": "The Announcement",
    "numberOfAyahs": 40,
    "revelationType": "Makki"
  },
  {
    "number": 79,
    "arabicName": "سُورَةُ النَّازِعَاتِ",
    "englishName": "An-Naazi'aat",
    "englishTranslation": "Those who drag forth",
    "numberOfAyahs": 46,
    "revelationType": "Makki"
  },
  {
    "number": 80,
    "arabicName": "سُورَةُ عَبَسَ",
    "englishName": "Abasa",
    "englishTranslation": "He frowned",
    "numberOfAyahs": 42,
    "revelationType": "Makki"
  },
  {
    "number": 81,
    "arabicName": "سُورَةُ التَّكۡوِيرِ",
    "englishName": "At-Takwir",
    "englishTranslation": "The Overthrowing",
    "numberOfAyahs": 29,
    "revelationType": "Makki"
  },
  {
    "number": 82,
    "arabicName": "سُورَةُ الانفِطَارِ",
    "englishName": "Al-Infitaar",
    "englishTranslation": "The Cleaving",
    "numberOfAyahs": 19,
    "revelationType": "Makki"
  },
  {
    "number": 83,
    "arabicName": "سُورَةُ المُطَفِّفِينَ",
    "englishName": "Al-Mutaffifin",
    "englishTranslation": "Defrauding",
    "numberOfAyahs": 36,
    "revelationType": "Makki"
  },
  {
    "number": 84,
    "arabicName": "سُورَةُ الانشِقَاقِ",
    "englishName": "Al-Inshiqaaq",
    "englishTranslation": "The Splitting Open",
    "numberOfAyahs": 25,
    "revelationType": "Makki"
  },
  {
    "number": 85,
    "arabicName": "سُورَةُ البُرُوجِ",
    "englishName": "Al-Burooj",
    "englishTranslation": "The Constellations",
    "numberOfAyahs": 22,
    "revelationType": "Makki"
  },
  {
    "number": 86,
    "arabicName": "سُورَةُ الطَّارِقِ",
    "englishName": "At-Taariq",
    "englishTranslation": "The Morning Star",
    "numberOfAyahs": 17,
    "revelationType": "Makki"
  },
  {
    "number": 87,
    "arabicName": "سُورَةُ الأَعۡلَىٰ",
    "englishName": "Al-A'laa",
    "englishTranslation": "The Most High",
    "numberOfAyahs": 19,
    "revelationType": "Makki"
  },
  {
    "number": 88,
    "arabicName": "سُورَةُ الغَاشِيَةِ",
    "englishName": "Al-Ghaashiya",
    "englishTranslation": "The Overwhelming",
    "numberOfAyahs": 26,
    "revelationType": "Makki"
  },
  {
    "number": 89,
    "arabicName": "سُورَةُ الفَجۡرِ",
    "englishName": "Al-Fajr",
    "englishTranslation": "The Dawn",
    "numberOfAyahs": 30,
    "revelationType": "Makki"
  },
  {
    "number": 90,
    "arabicName": "سُورَةُ البَلَدِ",
    "englishName": "Al-Balad",
    "englishTranslation": "The City",
    "numberOfAyahs": 20,
    "revelationType": "Makki"
  },
  {
    "number": 91,
    "arabicName": "سُورَةُ الشَّمۡسِ",
    "englishName": "Ash-Shams",
    "englishTranslation": "The Sun",
    "numberOfAyahs": 15,
    "revelationType": "Makki"
  },
  {
    "number": 92,
    "arabicName": "سُورَةُ اللَّيۡلِ",
    "englishName": "Al-Lail",
    "englishTranslation": "The Night",
    "numberOfAyahs": 21,
    "revelationType": "Makki"
  },
  {
    "number": 93,
    "arabicName": "سُورَةُ الضُّحَىٰ",
    "englishName": "Ad-Dhuhaa",
    "englishTranslation": "The Morning Hours",
    "numberOfAyahs": 11,
    "revelationType": "Makki"
  },
  {
    "number": 94,
    "arabicName": "سُورَةُ الشَّرۡحِ",
    "englishName": "Ash-Sharh",
    "englishTranslation": "The Consolation",
    "numberOfAyahs": 8,
    "revelationType": "Makki"
  },
  {
    "number": 95,
    "arabicName": "سُورَةُ التِّينِ",
    "englishName": "At-Tin",
    "englishTranslation": "The Fig",
    "numberOfAyahs": 8,
    "revelationType": "Makki"
  },
  {
    "number": 96,
    "arabicName": "سُورَةُ العَلَقِ",
    "englishName": "Al-Alaq",
    "englishTranslation": "The Clot",
    "numberOfAyahs": 19,
    "revelationType": "Makki"
  },
  {
    "number": 97,
    "arabicName": "سُورَةُ القَدۡرِ",
    "englishName": "Al-Qadr",
    "englishTranslation": "The Power, Fate",
    "numberOfAyahs": 5,
    "revelationType": "Makki"
  },
  {
    "number": 98,
    "arabicName": "سُورَةُ البَيِّنَةِ",
    "englishName": "Al-Bayyina",
    "englishTranslation": "The Evidence",
    "numberOfAyahs": 8,
    "revelationType": "Madani"
  },
  {
    "number": 99,
    "arabicName": "سُورَةُ الزَّلۡزَلَةِ",
    "englishName": "Az-Zalzala",
    "englishTranslation": "The Earthquake",
    "numberOfAyahs": 8,
    "revelationType": "Madani"
  },
  {
    "number": 100,
    "arabicName": "سُورَةُ العَادِيَاتِ",
    "englishName": "Al-Aadiyaat",
    "englishTranslation": "The Chargers",
    "numberOfAyahs": 11,
    "revelationType": "Makki"
  },
  {
    "number": 101,
    "arabicName": "سُورَةُ القَارِعَةِ",
    "englishName": "Al-Qaari'a",
    "englishTranslation": "The Calamity",
    "numberOfAyahs": 11,
    "revelationType": "Makki"
  },
  {
    "number": 102,
    "arabicName": "سُورَةُ التَّكَاثُرِ",
    "englishName": "At-Takaathur",
    "englishTranslation": "Competition",
    "numberOfAyahs": 8,
    "revelationType": "Makki"
  },
  {
    "number": 103,
    "arabicName": "سُورَةُ العَصۡرِ",
    "englishName": "Al-Asr",
    "englishTranslation": "The Declining Day, Epoch",
    "numberOfAyahs": 3,
    "revelationType": "Makki"
  },
  {
    "number": 104,
    "arabicName": "سُورَةُ الهُمَزَةِ",
    "englishName": "Al-Humaza",
    "englishTranslation": "The Traducer",
    "numberOfAyahs": 9,
    "revelationType": "Makki"
  },
  {
    "number": 105,
    "arabicName": "سُورَةُ الفِيلِ",
    "englishName": "Al-Fil",
    "englishTranslation": "The Elephant",
    "numberOfAyahs": 5,
    "revelationType": "Makki"
  },
  {
    "number": 106,
    "arabicName": "سُورَةُ قُرَيۡشٍ",
    "englishName": "Quraish",
    "englishTranslation": "Quraysh",
    "numberOfAyahs": 4,
    "revelationType": "Makki"
  },
  {
    "number": 107,
    "arabicName": "سُورَةُ المَاعُونِ",
    "englishName": "Al-Maa'un",
    "englishTranslation": "Almsgiving",
    "numberOfAyahs": 7,
    "revelationType": "Makki"
  },
  {
    "number": 108,
    "arabicName": "سُورَةُ الكَوۡثَرِ",
    "englishName": "Al-Kawthar",
    "englishTranslation": "Abundance",
    "numberOfAyahs": 3,
    "revelationType": "Makki"
  },
  {
    "number": 109,
    "arabicName": "سُورَةُ الكَافِرُونَ",
    "englishName": "Al-Kaafiroon",
    "englishTranslation": "The Disbelievers",
    "numberOfAyahs": 6,
    "revelationType": "Makki"
  },
  {
    "number": 110,
    "arabicName": "سُورَةُ النَّصۡرِ",
    "englishName": "An-Nasr",
    "englishTranslation": "Divine Support",
    "numberOfAyahs": 3,
    "revelationType": "Madani"
  },
  {
    "number": 111,
    "arabicName": "سُورَةُ المَسَدِ",
    "englishName": "Al-Masad",
    "englishTranslation": "The Palm Fibre",
    "numberOfAyahs": 5,
    "revelationType": "Makki"
  },
  {
    "number": 112,
    "arabicName": "سُورَةُ الإِخۡلَاصِ",
    "englishName": "Al-Ikhlaas",
    "englishTranslation": "Sincerity",
    "numberOfAyahs": 4,
    "revelationType": "Makki"
  },
  {
    "number": 113,
    "arabicName": "سُورَةُ الفَلَقِ",
    "englishName": "Al-Falaq",
    "englishTranslation": "The Dawn",
    "numberOfAyahs": 5,
    "revelationType": "Makki"
  },
  {
    "number": 114,
    "arabicName": "سُورَةُ النَّاسِ",
    "englishName": "An-Naas",
    "englishTranslation": "Mankind",
    "numberOfAyahs": 6,
    "revelationType": "Makki"
  }
];

export function getSurahMeta(surahNumber: number): SurahMeta {
  return SURAHS.find((s) => s.number === surahNumber) ?? SURAHS[0];
}
