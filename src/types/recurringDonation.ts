export type RecurringDonationTab = 'saldo' | 'bayar';

export type RecurringStatusFilter = 'semua' | 'aktif' | 'jeda';

// Dari mana form donasi rutin dibuka — menentukan program & aturan lock.
//   program                                            : user memilih sendiri programnya dari katalog
//   dipilihkan / pilihan                               : Beramal Bersama memilihkan programnya
//   subuh                                              : Donasi Tiap Subuh
//   jumat                                              : Donasi Tiap Jum'at
//   30-hari-temani-bertumbuh                           : 30 Hari Temani Bertumbuh
//   100-hari-menuju-ramadhan                           : 100 Hari Menuju Ramadhan
//   52-kirim-hadiah-tiap-jumat-subuh-atas-nama-ortu    : 52 Kirim Hadiah Tiap Jumat Subuh Atas Nama Ortu
export type RecurringSetupIntent =
  | 'program'
  | 'pilihan'
  | 'dipilihkan'
  | 'subuh'
  | 'jumat'
  | '30-hari-temani-bertumbuh'
  | '100-hari-menuju-ramadhan'
  | '52-kirim-hadiah-tiap-jumat-subuh-atas-nama-ortu';

export type RutinRangeType = 'hourly' | 'daily' | 'weekly' | 'monthly';

export type RutinBannerKey =
  | 'dipilihkan'
  | 'subuh'
  | 'jumat'
  | '30hari'
  | 'ramadhan'
  | 'orangtua';

export interface RecurringIntentConfig {
  slug: Exclude<RecurringSetupIntent, 'program'>;
  title: string;
  pageTitle: string;
  description: string;
  programId: string;
  campaignKey: 'rutin' | 'subuh' | 'jumat';
  isLocked: boolean;
  isCommitmentLocked: boolean;
  defaultHour: number;
  defaultMinute: number;
  defaultRangeType: RutinRangeType;
  lockedDay?: string;
  defaultCommitment: number;
  showAtasNama?: boolean;
  bannerKey: RutinBannerKey;
}

const DIPILIHKAN_CONFIG: RecurringIntentConfig = {
  slug: 'dipilihkan',
  title: 'Program Donasi Rutin Dipilihkan',
  pageTitle: 'Donasi Rutin',
  description: 'Donasi rutin ke program yang dipilihkan Beramal Bersama',
  programId: '',
  campaignKey: 'rutin',
  isLocked: false,
  isCommitmentLocked: false,
  defaultHour: 8,
  defaultMinute: 0,
  defaultRangeType: 'daily',
  defaultCommitment: 1,
  bannerKey: 'dipilihkan',
};

export const RECURRING_INTENT: Record<
  Exclude<RecurringSetupIntent, 'program'>,
  RecurringIntentConfig
> = {
  pilihan: DIPILIHKAN_CONFIG,
  dipilihkan: DIPILIHKAN_CONFIG,
  subuh: {
    slug: 'subuh',
    title: 'Donasi Tiap Subuh',
    pageTitle: 'Donasi Tiap Subuh',
    description: 'Awali hari anda dengan keberkahan donasi rutin tiap Subuh',
    programId: '',
    campaignKey: 'subuh',
    isLocked: true,
    isCommitmentLocked: false,
    defaultHour: 4,
    defaultMinute: 33,
    defaultRangeType: 'daily',
    defaultCommitment: 1,
    bannerKey: 'subuh',
  },
  jumat: {
    slug: 'jumat',
    title: "Donasi Tiap Jum'at",
    pageTitle: 'Donasi Tiap Jumat',
    description: 'Jangan sampai ketinggalan keberkahan donasi di hari terbaik',
    programId: '',
    campaignKey: 'jumat',
    isLocked: true,
    isCommitmentLocked: false,
    defaultHour: 3,
    defaultMinute: 0,
    defaultRangeType: 'weekly',
    lockedDay: 'Jumat',
    defaultCommitment: 1,
    bannerKey: 'jumat',
  },
  '30-hari-temani-bertumbuh': {
    slug: '30-hari-temani-bertumbuh',
    title: '30 Hari Temani Bertumbuh',
    pageTitle: '30 Hari Temani Bertumbuh',
    description: 'Rutinkan sedekah subuh selama 30 hari penuh kebaikan',
    programId: '',
    campaignKey: 'subuh',
    isLocked: true,
    isCommitmentLocked: true,
    defaultHour: 4,
    defaultMinute: 33,
    defaultRangeType: 'daily',
    defaultCommitment: 30,
    bannerKey: '30hari',
  },
  '100-hari-menuju-ramadhan': {
    slug: '100-hari-menuju-ramadhan',
    title: '100 Hari Menuju Ramadhan',
    pageTitle: '100 Hari Menuju Ramadhan',
    description:
      'Persiapkan hati dan pahala terbaik tiap subuh menyambut Ramadhan',
    programId: '',
    campaignKey: 'subuh',
    isLocked: true,
    isCommitmentLocked: true,
    defaultHour: 4,
    defaultMinute: 33,
    defaultRangeType: 'daily',
    defaultCommitment: 100,
    bannerKey: 'ramadhan',
  },
  '52-kirim-hadiah-tiap-jumat-subuh-atas-nama-ortu': {
    slug: '52-kirim-hadiah-tiap-jumat-subuh-atas-nama-ortu',
    title: '52 Kirim Hadiah Tiap Jumat Subuh Atas Nama Ortu',
    pageTitle: '52 Kirim Hadiah Tiap Jumat Subuh',
    description:
      'Kirim hadiah pahala jariyah terbaik tiap Jumat subuh untuk orang tua',
    programId: '',
    campaignKey: 'jumat',
    isLocked: true,
    isCommitmentLocked: true,
    defaultHour: 4,
    defaultMinute: 33,
    defaultRangeType: 'weekly',
    lockedDay: 'Jumat',
    defaultCommitment: 52,
    showAtasNama: true,
    bannerKey: 'orangtua',
  },
};

export interface StoreRutinPayload {
  program_id: number;
  range_type: RutinRangeType;
  range: string;
  time: string;
  nominal: number;
  status: 'Pending';
  type: 'default' | 'commitment';
  payment_method_id: number;
  dompet_kebaikan_store?: number;
  commitment?: number;
  name?: string;
  phone?: string;
  atas_nama?: string;
  doa?: string;
  reff_code?: string;
  leads?: string;
}

export interface StoreRutinResponseData {
  id?: number | string;
  invoice: string;
  total?: number;
  account_number?: string;
  bank_name?: string;
}

export interface RutinProgramItem {
  id: number | string;
  title: string;
  link?: string;
  image?: string;
  short_description?: string;
  nominal_achieved?: number;
  nominal_target?: number;
  total_donors?: number;
  progress_achieved?: number;
  time_target?: string | number | null;
  remaining_days?: number | null;
  mitra?: {
    name?: string;
  };
  category?: {
    name?: string;
  };
}

// Frekuensi versi UI — inilah yang dipakai JadwalPicker dan seluruh label di
// layar.
export type RecurringFrequency = 'harian' | 'mingguan' | 'bulanan';

// Frekuensi versi API. Dua-duanya hidup berdampingan; peta di bawah yang
// menjembatani, supaya konversinya tidak ditulis ulang di tiap pemakai.
export type RecurringApiFrequency = 'daily' | 'weekly' | 'monthly';

export const FREQUENCY_TO_API: Record<RecurringFrequency, RecurringApiFrequency> = {
  harian: 'daily',
  mingguan: 'weekly',
  bulanan: 'monthly',
};

export const FREQUENCY_FROM_API: Record<RecurringApiFrequency, RecurringFrequency> = {
  daily: 'harian',
  weekly: 'mingguan',
  monthly: 'bulanan',
};

export interface RecurringDonationPayload {
  programId: string;
  amount: number;
  frequency: RecurringApiFrequency;
  scheduleTime: string;
  onBehalfOf?: string;
  prayer?: string;
}

export interface PrepayRecurringDonationPayload extends RecurringDonationPayload {
  repeatCount: number;
  paymentMethodId: string;
  donaturName: string;
  donaturPhone: string;
}

export interface CreateRecurringDonationResult {
  recurringDonationId: string;
}

// 'BERHENTI' sengaja TIDAK ada di union ini: "hentikan" menghapus rutinitas
// dari daftar, bukan menandainya, jadi status itu tidak pernah sampai ke UI.
// Menyimpannya cuma memancing orang membangun badge untuk keadaan yang tak
// pernah datang. Lihat docs/08-features/donasi-rutin/README.md.
export type RecurringDonationStatus = 'AKTIF' | 'JEDA';

export interface RecurringDonation {
  id: string;
  programTitle: string;
  programImageUrl: string;
  amount: number;
  frequency: RecurringApiFrequency;
  scheduleTime: string;
  scheduleDay?: number; // weekly: 0–6 (Minggu–Sabtu, ikut Date.getDay()); monthly: 1–31
  status: RecurringDonationStatus;
  totalDonated: number;
  startDate: string;
}

export type RecurringDonationHistoryStatus = 'BERHASIL' | 'GAGAL';

export interface RecurringDonationHistoryEntry {
  id: string;
  amount: number;
  executedAt: string;
  status: RecurringDonationHistoryStatus;
}

export interface RecurringDonationDetail extends RecurringDonation {
  history: RecurringDonationHistoryEntry[];
}

export interface UpdateRecurringDonationPayload {
  amount: number;
  frequency: RecurringApiFrequency;
  scheduleTime: string; // "HH:mm", jam & menit sudah di-pad
  scheduleDay?: number; // daily: tidak dikirim
}
