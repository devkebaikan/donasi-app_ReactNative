import {apiClient} from './apiClient';
import type {ApiResponse} from '@/types/api';
import type {
  RecurringApiFrequency,
  RecurringDonation,
  RecurringDonationDetail,
  RecurringDonationStatus,
  RutinProgramItem,
  StoreRutinPayload,
  StoreRutinResponseData,
  UpdateRecurringDonationPayload,
} from '@/types/recurringDonation';

export interface MyRutinItem {
  id: string | number;
  status?: string;
  nominal?: number;
  range_type?: 'hourly' | 'daily' | 'weekly' | 'monthly';
  range?: number | string;
  time?: string;
  program?: {
    id?: number | string;
    image?: string;
    title?: string;
    link?: string;
  };
}

export interface MyRutinPaginationMeta {
  current_page: number;
  last_page: number;
  total: number;
}

export interface MyRutinListResult extends ApiResponse<MyRutinItem[]> {
  meta?: MyRutinPaginationMeta;
}

export interface RutinDetailData {
  id: string | number;
  status: string;
  invoicing?: {
    status: string;
    invoice: string;
    total: number;
  } | null;
  program?: {
    id?: number | string;
    title?: string;
    image?: string;
    link?: string;
  };
  nominal: number;
  time: string;
  range_type: string;
  range: string | number;
  commitment?: number | null;
  created_at?: string;
  summary?: {
    frekuensi_donasi?: number;
    total_donasi?: number;
  };
}

export interface ProgramSetupData {
  value?: string;
}

function getAxiosErrorMessage(error: unknown, fallback: string): string {
  if (
    typeof error === 'object' &&
    error !== null &&
    'response' in error &&
    typeof (error as {response?: {data?: {message?: unknown}}}).response?.data
      ?.message === 'string'
  ) {
    return (error as {response: {data: {message: string}}}).response.data.message;
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return fallback;
}

/**
 * Fetch list donasi rutin donatur
 * GET /dashboard/donatur/my-rutin?page=1
 */
export async function getMyRutinList(page = 1): Promise<MyRutinListResult> {
  try {
    const res = await apiClient.get<{
      status?: number | string;
      data?: MyRutinItem[];
      meta?: MyRutinPaginationMeta;
      message?: string;
    }>(`/dashboard/donatur/my-rutin?page=${page}`);
    return {
      success:
        res.data?.status === 200 ||
        res.data?.status === 'success' ||
        Boolean(res.data?.data),
      data: res.data?.data ?? [],
      meta: res.data?.meta,
      message: res.data?.message ?? '',
    };
  } catch (error: unknown) {
    return {
      success: false,
      data: [],
      message: getAxiosErrorMessage(error, 'Gagal memuat donasi rutin'),
    };
  }
}

/**
 * Fetch detail donasi rutin
 * GET /rutin/detail/:slug
 */
export async function getRutinDetail(
  slug: string | number,
): Promise<ApiResponse<RutinDetailData | null>> {
  try {
    const res = await apiClient.get<{
      data?: RutinDetailData;
      id?: string | number;
      message?: string;
    }>(`/rutin/detail/${slug}`);
    const payload = res.data?.data ?? (res.data?.id ? (res.data as unknown as RutinDetailData) : null);
    return {
      success: Boolean(payload),
      data: payload,
      message: res.data?.message ?? '',
    };
  } catch (error: unknown) {
    return {
      success: false,
      data: null,
      message: getAxiosErrorMessage(error, 'Gagal memuat detail donasi rutin'),
    };
  }
}

/**
 * Hentikan donasi rutin
 * POST /dashboard/my-rutin/:id/stop
 */
export async function stopMyRutin(
  id: string | number,
): Promise<ApiResponse<unknown>> {
  try {
    const res = await apiClient.post<{
      status?: number;
      success?: boolean;
      data?: unknown;
      message?: string;
    }>(`/dashboard/my-rutin/${id}/stop`);
    return {
      success: res.data?.status === 200 || res.data?.success === true,
      data: res.data?.data ?? null,
      message: res.data?.message ?? 'Donasi rutin berhasil dihentikan',
    };
  } catch (error: unknown) {
    return {
      success: false,
      data: null,
      message: getAxiosErrorMessage(error, 'Gagal menghentikan donasi rutin'),
    };
  }
}

/**
 * Program khusus donasi rutin
 * GET /program-show/rutin
 */
export async function getRutinPrograms(): Promise<ApiResponse<RutinProgramItem[]>> {
  try {
    const res = await apiClient.get<
      RutinProgramItem[] | {data?: RutinProgramItem[]}
    >('/program-show/rutin');
    const items = Array.isArray(res.data) ? res.data : res.data?.data ?? [];
    return {
      success: true,
      data: items,
      message: '',
    };
  } catch (error: unknown) {
    return {
      success: false,
      data: [],
      message: getAxiosErrorMessage(error, 'Gagal memuat program rutin'),
    };
  }
}

/**
 * Program setup donasi rutin
 * GET /program-setup/:type
 */
export async function getProgramSetup(
  type = 'rutin',
): Promise<ApiResponse<ProgramSetupData | null>> {
  try {
    const res = await apiClient.get<{data?: ProgramSetupData} & ProgramSetupData>(
      `/program-setup/${type}`,
    );
    const data = res.data?.data ?? res.data ?? null;
    return {
      success: Boolean(data),
      data,
      message: '',
    };
  } catch (error: unknown) {
    return {
      success: false,
      data: null,
      message: getAxiosErrorMessage(error, ''),
    };
  }
}

/**
 * Submit simpan komitmen donasi rutin
 * POST /rutin/store
 */
export async function storeRutin(
  payload: StoreRutinPayload,
): Promise<ApiResponse<StoreRutinResponseData | null>> {
  try {
    const res = await apiClient.post<{
      status?: number | string;
      data?: StoreRutinResponseData;
      message?: string;
    }>('/rutin/store', payload);
    const result = res.data?.data ?? null;
    return {
      success:
        res.data?.status === 200 ||
        res.data?.status === 'success' ||
        Boolean(result?.invoice),
      data: result,
      message: res.data?.message ?? '',
    };
  } catch (error: unknown) {
    return {
      success: false,
      data: null,
      message: getAxiosErrorMessage(error, 'Gagal menyimpan donasi rutin'),
    };
  }
}

function toLegacyFrequency(rangeType?: string): RecurringApiFrequency {
  if (rangeType === 'weekly' || rangeType === 'monthly') {
    return rangeType;
  }
  return 'daily';
}

// Legacy fallback methods to support existing hooks during migration
export async function getRecurringDonations(): Promise<
  ApiResponse<RecurringDonation[]>
> {
  const res = await getMyRutinList(1);
  const items: RecurringDonation[] = (res.data || []).map(item => ({
    id: String(item.id),
    programTitle: item.program?.title ?? 'Donasi Rutin',
    programImageUrl: item.program?.image ?? '',
    amount: item.nominal ?? 0,
    frequency: toLegacyFrequency(item.range_type),
    scheduleTime: item.time || '08:00',
    startDate: '',
    status: (item.status === 'active' ? 'AKTIF' : 'JEDA') as RecurringDonationStatus,
    totalDonated: item.nominal ?? 0,
  }));
  return {
    success: true,
    data: items,
    message: '',
  };
}

export async function getRecurringDonationDetail(
  recurringId: string,
): Promise<ApiResponse<RecurringDonationDetail>> {
  const res = await getRutinDetail(recurringId);
  const item = res.data;
  return {
    success: res.success,
    data: {
      id: String(item?.id ?? recurringId),
      programTitle: item?.program?.title ?? 'Donasi Rutin',
      programImageUrl: item?.program?.image ?? '',
      amount: item?.nominal ?? 0,
      frequency: toLegacyFrequency(item?.range_type),
      scheduleTime: item?.time || '08:00',
      startDate: item?.created_at ?? '',
      status: (item?.status === 'active' ? 'AKTIF' : 'JEDA') as RecurringDonationStatus,
      totalDonated: item?.summary?.total_donasi ?? item?.nominal ?? 0,
      history: [],
    },
    message: res.message,
  };
}

export async function updateRecurringDonation(
  recurringId: string,
  payload: UpdateRecurringDonationPayload,
): Promise<ApiResponse<RecurringDonation>> {
  const res = await apiClient.put<ApiResponse<RecurringDonation>>(
    `/recurring-donations/${recurringId}`,
    payload,
  );
  return res.data;
}

export async function pauseRecurringDonation(
  recurringId: string,
): Promise<ApiResponse<RecurringDonation>> {
  const res = await stopMyRutin(recurringId);
  return {
    success: res.success,
    data: {} as RecurringDonation,
    message: res.message,
  };
}

export async function resumeRecurringDonation(
  _recurringId: string,
): Promise<ApiResponse<RecurringDonation>> {
  return {success: true, data: {} as RecurringDonation, message: ''};
}

export async function stopRecurringDonation(
  recurringId: string,
): Promise<ApiResponse<null>> {
  const res = await stopMyRutin(recurringId);
  return {success: res.success, data: null, message: res.message};
}
