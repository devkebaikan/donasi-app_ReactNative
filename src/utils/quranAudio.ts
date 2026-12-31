import type {Qari} from '@/types/quran';

const AYAH_AUDIO_BASE = 'https://cdn.equran.id/audio-partial';
const SURAH_AUDIO_BASE = 'https://cdn.equran.id/audio-full';

export type EquranQariCode = '01' | '02' | '03' | '04' | '05' | '06';

interface QariOption {
  value: Qari;
  code: EquranQariCode;
  label: string;
  /** Nama folder di CDN eQuran.id. */
  slug: string;
}

const FALLBACK_QARI: QariOption = {
  value: 'alafasy',
  code: '05',
  label: 'Misyari Rasyid Al-Afasi',
  slug: 'Misyari-Rasyid-Al-Afasi',
};

export const QARI_OPTIONS: QariOption[] = [
  FALLBACK_QARI,
  {value: 'juhany', code: '01', label: 'Abdullah Al-Juhany', slug: 'Abdullah-Al-Juhany'},
  {value: 'qasim', code: '02', label: 'Abdul Muhsin Al-Qasim', slug: 'Abdul-Muhsin-Al-Qasim'},
  {value: 'sudais', code: '03', label: 'Abdurrahman as-Sudais', slug: 'Abdurrahman-as-Sudais'},
  {value: 'dossari', code: '04', label: 'Ibrahim Al-Dossari', slug: 'Ibrahim-Al-Dossari'},
  {value: 'dosari', code: '06', label: 'Yasser Al-Dosari', slug: 'Yasser-Al-Dosari'},
];

export const DEFAULT_QARI: Qari = 'alafasy';

function pad3(value: number): string {
  return String(value).padStart(3, '0');
}

/**
 * Mengambil URL audio satu ayat dari map audio eQuran.id v2 jika tersedia,
 * atau fallback ke pola CDN resmi eQuran.id.
 */
export function getAyahAudioUrl(
  surahNumber: number,
  ayahNumber: number,
  qari: Qari,
  audioMap?: Record<string, string>,
): string {
  const option =
    QARI_OPTIONS.find(item => item.value === qari) ?? FALLBACK_QARI;
  const fromApi = audioMap?.[option.code];
  if (fromApi) {
    return fromApi;
  }
  return `${AYAH_AUDIO_BASE}/${option.slug}/${pad3(surahNumber)}${pad3(ayahNumber)}.mp3`;
}

/** URL murottal satu surah penuh dalam satu berkas. */
export function getSurahAudioUrl(
  surahNumber: number,
  qari: Qari,
  audioFullMap?: Record<string, string>,
): string {
  const option =
    QARI_OPTIONS.find(item => item.value === qari) ?? FALLBACK_QARI;
  const fromApi = audioFullMap?.[option.code];
  if (fromApi) {
    return fromApi;
  }
  return `${SURAH_AUDIO_BASE}/${option.slug}/${pad3(surahNumber)}.mp3`;
}

export function getQariLabel(qari: Qari): string {
  return QARI_OPTIONS.find(item => item.value === qari)?.label ?? '';
}
