import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import surahsFixture from '@/assets/quran/surahs.json';
import juzFixture from '@/assets/quran/juz.json';
import {AYAH_FILES, TAFSIR_FILES} from '@/assets/quran/ayahMap';
import type {
  Ayah,
  AyahTafsir,
  JuzRange,
  Revelation,
  Surah,
  SurahAyahs,
} from '@/types/quran';

const EQURAN_BASE_URL = 'https://equran.id/api/v2';
const CACHE_KEY_SURAHS = '@equran_v2_surahs';
const CACHE_KEY_SURAH_DETAIL = (num: number) => `@equran_v2_surat_${num}`;
const CACHE_KEY_TAFSIR = (num: number) => `@equran_v2_tafsir_${num}`;

const equranClient = axios.create({
  baseURL: EQURAN_BASE_URL,
  timeout: 15000,
  headers: {Accept: 'application/json'},
});

interface EquranSurahItem {
  nomor: number;
  nama: string;
  namaLatin: string;
  jumlahAyat: number;
  tempatTurun: string;
  arti: string;
  deskripsi?: string;
  audioFull?: Record<string, string>;
}

interface EquranAyahItem {
  nomorAyat: number;
  teksArab: string;
  teksLatin: string;
  teksIndonesia: string;
  audio?: Record<string, string>;
}

interface EquranSurahDetailData extends EquranSurahItem {
  ayat: EquranAyahItem[];
}

interface EquranTafsirItem {
  ayat: number;
  teks: string;
}

interface EquranTafsirData {
  nomor: number;
  tafsir: EquranTafsirItem[];
}

let cachedSurahs: Surah[] | null = null;
let cachedJuz: JuzRange[] | null = null;

const AYAH_CACHE_LIMIT = 5;
const ayahCache = new Map<number, SurahAyahs>();
const tafsirCache = new Map<number, AyahTafsir[]>();

function putInCache<T>(cache: Map<number, T>, key: number, value: T): void {
  cache.set(key, value);
  if (cache.size > AYAH_CACHE_LIMIT) {
    const oldest = cache.keys().next().value;
    if (oldest !== undefined) {
      cache.delete(oldest);
    }
  }
}

function mapRevelation(tempatTurun: string): Revelation {
  return tempatTurun.toLowerCase().includes('madinah')
    ? 'MADANIYAH'
    : 'MAKKIYAH';
}

function getLocalJuzMap(): Map<number, number[]> {
  const map = new Map<number, number[]>();
  for (const item of surahsFixture as Surah[]) {
    map.set(item.number, item.juzNumbers);
  }
  return map;
}

function mapEquranSurah(
  item: EquranSurahItem,
  juzMap: Map<number, number[]>,
): Surah {
  return {
    number: item.nomor,
    nameLatin: item.namaLatin,
    nameArabic: item.nama,
    meaning: item.arti,
    totalAyah: item.jumlahAyat,
    revelation: mapRevelation(item.tempatTurun),
    juzNumbers: juzMap.get(item.nomor) ?? [1],
    description: item.deskripsi,
    audioFull: item.audioFull,
  };
}

export function getSurahs(): Surah[] {
  if (!cachedSurahs) {
    cachedSurahs = surahsFixture as Surah[];
  }
  return cachedSurahs;
}

export function getSurahByNumber(surahNumber: number): Surah | null {
  return getSurahs().find(surah => surah.number === surahNumber) ?? null;
}

export function getJuzList(): JuzRange[] {
  if (!cachedJuz) {
    cachedJuz = juzFixture as JuzRange[];
  }
  return cachedJuz;
}

export function getJuzOfAyah(
  surahNumber: number,
  ayahNumber: number,
): number | null {
  return (
    getJuzList().find(juz => {
      if (surahNumber < juz.startSurah || surahNumber > juz.endSurah) {
        return false;
      }
      if (surahNumber === juz.startSurah && ayahNumber < juz.startAyah) {
        return false;
      }
      if (surahNumber === juz.endSurah && ayahNumber > juz.endAyah) {
        return false;
      }
      return true;
    })?.juzNumber ?? null
  );
}

export function normalizeSurahKeyword(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function searchSurahs(keyword: string, source?: Surah[]): Surah[] {
  const normalized = normalizeSurahKeyword(keyword);
  if (!normalized) {
    return [];
  }

  const list = source ?? getSurahs();
  if (/^\d+$/.test(normalized)) {
    const num = Number(normalized);
    const byNumber = list.find(s => s.number === num);
    return byNumber ? [byNumber] : [];
  }

  return list.filter(
    surah =>
      normalizeSurahKeyword(surah.nameLatin).includes(normalized) ||
      normalizeSurahKeyword(surah.meaning).includes(normalized),
  );
}

/**
 * Mengambil daftar 114 surah dari https://equran.id/api/v2/surat
 * dengan cache otomatis AsyncStorage untuk dukungan offline.
 */
export async function fetchSurahs(): Promise<Surah[]> {
  try {
    const res = await equranClient.get<{data?: EquranSurahItem[]}>('/surat');
    const rawList = res.data?.data;
    if (Array.isArray(rawList) && rawList.length > 0) {
      const juzMap = getLocalJuzMap();
      const mapped = rawList.map(item => mapEquranSurah(item, juzMap));
      cachedSurahs = mapped;
      AsyncStorage.setItem(CACHE_KEY_SURAHS, JSON.stringify(mapped)).catch(
        () => {},
      );
      return mapped;
    }
  } catch {
    // Fallback ke cache AsyncStorage saat offline
  }

  try {
    const stored = await AsyncStorage.getItem(CACHE_KEY_SURAHS);
    if (stored) {
      const parsed = JSON.parse(stored) as Surah[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        cachedSurahs = parsed;
        return parsed;
      }
    }
  } catch {
    // Abaikan error parse cache
  }

  return getSurahs();
}

/**
 * Mengambil detail surah + seluruh ayat dari https://equran.id/api/v2/surat/:nomor
 * dengan cache otomatis AsyncStorage untuk dukungan offline.
 */
export async function fetchSurahDetail(
  surahNumber: number,
): Promise<{surah: Surah | null; content: SurahAyahs | null}> {
  try {
    const res = await equranClient.get<{data?: EquranSurahDetailData}>(
      `/surat/${surahNumber}`,
    );
    const data = res.data?.data;
    if (data && Array.isArray(data.ayat)) {
      const juzMap = getLocalJuzMap();
      const surah = mapEquranSurah(data, juzMap);
      const ayahs: Ayah[] = data.ayat.map(item => ({
        ayahNumber: item.nomorAyat,
        juzNumber: getJuzOfAyah(surahNumber, item.nomorAyat) ?? 1,
        arabic: item.teksArab,
        latin: item.teksLatin,
        translation: item.teksIndonesia,
        audio: item.audio,
      }));
      const content: SurahAyahs = {
        surahNumber,
        isPlaceholder: false,
        ayahs,
      };
      putInCache(ayahCache, surahNumber, content);
      AsyncStorage.setItem(
        CACHE_KEY_SURAH_DETAIL(surahNumber),
        JSON.stringify({surah, content}),
      ).catch(() => {});
      return {surah, content};
    }
  } catch {
    // Fallback ke cache AsyncStorage saat offline
  }

  try {
    const stored = await AsyncStorage.getItem(
      CACHE_KEY_SURAH_DETAIL(surahNumber),
    );
    if (stored) {
      const parsed = JSON.parse(stored) as {
        surah: Surah | null;
        content: SurahAyahs | null;
      };
      if (parsed?.content?.ayahs?.length) {
        putInCache(ayahCache, surahNumber, parsed.content);
        return parsed;
      }
    }
  } catch {
    // Abaikan error parse cache
  }

  return {
    surah: getSurahByNumber(surahNumber),
    content: getSurahAyahs(surahNumber),
  };
}

/**
 * Mengambil tafsir per-ayat dari https://equran.id/api/v2/tafsir/:nomor
 * dengan cache otomatis AsyncStorage untuk dukungan offline.
 */
export async function fetchSurahTafsir(
  surahNumber: number,
): Promise<AyahTafsir[]> {
  try {
    const res = await equranClient.get<{data?: EquranTafsirData}>(
      `/tafsir/${surahNumber}`,
    );
    const rawTafsir = res.data?.data?.tafsir;
    if (Array.isArray(rawTafsir)) {
      const mapped: AyahTafsir[] = rawTafsir.map(item => ({
        ayahNumber: item.ayat,
        text: item.teks,
      }));
      putInCache(tafsirCache, surahNumber, mapped);
      AsyncStorage.setItem(
        CACHE_KEY_TAFSIR(surahNumber),
        JSON.stringify(mapped),
      ).catch(() => {});
      return mapped;
    }
  } catch {
    // Fallback ke cache AsyncStorage saat offline
  }

  try {
    const stored = await AsyncStorage.getItem(CACHE_KEY_TAFSIR(surahNumber));
    if (stored) {
      const parsed = JSON.parse(stored) as AyahTafsir[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        putInCache(tafsirCache, surahNumber, parsed);
        return parsed;
      }
    }
  } catch {
    // Abaikan error parse cache
  }

  const load = TAFSIR_FILES[surahNumber];
  if (load) {
    const entries = (load() as {tafsir: AyahTafsir[]}).tafsir;
    putInCache(tafsirCache, surahNumber, entries);
    return entries;
  }
  return [];
}

export function getSurahAyahs(surahNumber: number): SurahAyahs | null {
  const cached = ayahCache.get(surahNumber);
  if (cached) {
    return cached;
  }
  const load = AYAH_FILES[surahNumber];
  if (!load) {
    return null;
  }
  const loaded = load() as SurahAyahs;
  putInCache(ayahCache, surahNumber, loaded);
  return loaded;
}

export function getAyahs(surahNumber: number): Ayah[] {
  return getSurahAyahs(surahNumber)?.ayahs ?? [];
}

export function getTafsir(
  surahNumber: number,
  ayahNumber: number,
): string | null {
  let entries = tafsirCache.get(surahNumber);
  if (!entries) {
    const load = TAFSIR_FILES[surahNumber];
    if (!load) {
      return null;
    }
    entries = (load() as {tafsir: AyahTafsir[]}).tafsir;
    putInCache(tafsirCache, surahNumber, entries);
  }
  return entries.find(item => item.ayahNumber === ayahNumber)?.text ?? null;
}
