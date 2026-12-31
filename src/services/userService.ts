import {apiClient} from './apiClient';
import type {ApiResponse} from '@/types/api';
import type {User} from '@/types/user';
import type {DonationReminderFrequency} from '@/types/setting';

function extractUserServiceError(error: unknown, fallback: string): string {
  if (
    typeof error === 'object' &&
    error !== null &&
    'response' in error &&
    typeof (error as {response?: {data?: {message?: unknown}}}).response?.data
      ?.message === 'string'
  ) {
    return (error as {response: {data: {message: string}}}).response.data.message;
  }
  return fallback;
}

export async function getMe(): Promise<ApiResponse<User>> {
  try {
    const res = await apiClient.get<{data?: MyAccountData} & MyAccountData>(
      '/dashboard/donatur/my-account',
    );
    const data = res.data?.data ?? res.data ?? {};
    return {
      success: true,
      message: 'OK',
      data: {
        id: String(data.id || ''),
        name: data.name || '',
        email: data.email || '',
        phone: data.phone || '',
        avatarUrl: data.img || null,
        reff_code: data.reff_code || '',
      },
    };
  } catch (error: unknown) {
    return {
      success: false,
      message: extractUserServiceError(error, 'Gagal memuat profil'),
      data: null as unknown as User,
    };
  }
}

interface UpdateProfilePayload {
  name: string;
  email: string;
}

export type UpdateProfileData = Pick<User, 'name' | 'email'>;

export async function updateProfile(
  payload: UpdateProfilePayload,
): Promise<ApiResponse<UpdateProfileData>> {
  const res = await apiClient.patch<ApiResponse<UpdateProfileData>>(
    '/users/me',
    payload,
  );
  return res.data;
}

interface UpdateAvatarPayload {
  uri: string;
  fileName: string;
  type: string;
}

export type UpdateAvatarData = {
  avatarUrl: string;
};

export async function updateAvatar(
  payload: UpdateAvatarPayload,
): Promise<ApiResponse<UpdateAvatarData>> {
  const formData = new FormData();
  formData.append('avatar', {
    uri: payload.uri,
    name: payload.fileName,
    type: payload.type,
  } as unknown as Blob);

  const res = await apiClient.patch<ApiResponse<UpdateAvatarData>>(
    '/users/me/avatar',
    formData,
    {headers: {'Content-Type': 'multipart/form-data'}},
  );
  return res.data;
}

// Semua field opsional: layar Pengaturan mengirim HANYA preferensi yang baru
// saja diubah, bukan seluruh isi form — tiap toggle berdiri sendiri.
export interface UpdateSettingsPayload {
  hideNominal?: boolean;
  hideName?: boolean;
  contactable?: boolean;
  reminderEnabled?: boolean;
  reminderFrequency?: DonationReminderFrequency;
  reminderTime?: string;
}

export type UpdateSettingsData = Required<UpdateSettingsPayload>;

export async function updateSettings(
  payload: UpdateSettingsPayload,
): Promise<ApiResponse<UpdateSettingsData>> {
  const res = await apiClient.patch<ApiResponse<UpdateSettingsData>>(
    '/users/me/settings',
    payload,
  );
  return res.data;
}

export interface MyAccountData {
  id?: number | string;
  name?: string;
  phone?: string;
  email?: string;
  img?: string | null;
  reff_code?: string;
  dompet_kebaikan?: {
    saldo?: number;
    [key: string]: unknown;
  };
}

export async function getMyAccount(): Promise<ApiResponse<MyAccountData>> {
  try {
    const res = await apiClient.get<ApiResponse<MyAccountData>>(
      '/dashboard/donatur/my-account',
    );
    return res.data;
  } catch (error: unknown) {
    return {
      success: false,
      message: extractUserServiceError(error, 'Gagal memuat akun'),
      data: null as unknown as MyAccountData,
    };
  }
}

export interface ChangePersonalDataPayload {
  name?: string;
  phone?: string;
  email?: string;
  reff_code?: string;
}

export async function changePersonalData(
  payload: ChangePersonalDataPayload,
): Promise<ApiResponse<MyAccountData | null>> {
  try {
    const res = await apiClient.post<{
      status?: number | string;
      data?: MyAccountData;
      message?: string;
    }>('/dashboard/donatur/change-personal-data', payload);
    return {
      success:
        res.data?.status === 200 ||
        res.data?.status === 'success' ||
        Boolean(res.data?.data),
      data: res.data?.data ?? null,
      message: res.data?.message ?? 'Profil berhasil diubah',
    };
  } catch (error: unknown) {
    const message =
      typeof error === 'object' &&
      error !== null &&
      'response' in error &&
      typeof (error as {response?: {data?: {message?: unknown}}}).response?.data
        ?.message === 'string'
        ? (error as {response: {data: {message: string}}}).response.data.message
        : 'Gagal mengubah profil. Silakan coba lagi.';
    return {
      success: false,
      data: null,
      message,
    };
  }
}

export interface ChangePasswordPayload {
  password: string;
  password_confirmation: string;
}

export async function changePassword(
  payload: ChangePasswordPayload,
): Promise<ApiResponse<null>> {
  try {
    const res = await apiClient.post<{
      status?: number | string;
      success?: boolean;
      message?: string;
    }>('/dashboard/donatur/change-password', payload);
    return {
      success:
        res.data?.status === 200 ||
        res.data?.status === 'success' ||
        res.data?.success === true ||
        true,
      data: null,
      message: res.data?.message ?? 'Password berhasil diubah!',
    };
  } catch (error: unknown) {
    const message =
      typeof error === 'object' &&
      error !== null &&
      'response' in error &&
      typeof (error as {response?: {data?: {message?: unknown}}}).response?.data
        ?.message === 'string'
        ? (error as {response: {data: {message: string}}}).response.data.message
        : 'Gagal mengubah password. Silakan coba lagi.';
    return {
      success: false,
      data: null,
      message,
    };
  }
}

