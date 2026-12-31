import React from 'react';
import {View, Text} from 'react-native';
import type {RutinDetailData} from '@/services/recurringDonationService';
import {formatCurrency} from '@/utils/formatCurrency';
import {formatDate} from '@/utils/formatDate';

const FREQUENCY_MAP: Record<string, {frequency: string; rangeLabel: string}> = {
  daily: {frequency: 'Harian', rangeLabel: ''},
  weekly: {frequency: 'Mingguan', rangeLabel: 'Hari'},
  monthly: {frequency: 'Bulanan', rangeLabel: 'Tanggal'},
  hourly: {frequency: 'Per Jam', rangeLabel: 'Interval'},
};

const DAYS_ID: Record<string, string> = {
  Monday: 'Senin',
  Tuesday: 'Selasa',
  Wednesday: 'Rabu',
  Thursday: 'Kamis',
  Friday: 'Jumat',
  Saturday: 'Sabtu',
  Sunday: 'Minggu',
};

interface RutinDetailInfoCardProps {
  detail: RutinDetailData;
  isPending: boolean;
}

export function RutinDetailInfoCard({
  detail,
  isPending,
}: RutinDetailInfoCardProps): React.JSX.Element {
  const isActive = detail.status === 'active';
  const freq = FREQUENCY_MAP[detail.range_type] ?? {
    frequency: '-',
    rangeLabel: '',
  };
  const rangeStr = String(detail.range ?? '');
  const rangeDisplay =
    detail.range_type === 'weekly' ? DAYS_ID[rangeStr] ?? rangeStr : rangeStr;
  const timeFormatted = detail.time ? detail.time.slice(0, 5) : '08:00';

  const rows: {label: string; value: string}[] = [
    {
      label: 'Dijadwalkan mulai tanggal',
      value: detail.created_at ? formatDate(detail.created_at) : '-',
    },
    {label: 'Frekuensi', value: freq.frequency},
    {label: 'Tiap Pukul', value: `${timeFormatted} WIB`},
    {
      label: 'Metode Pembayaran',
      value: detail.commitment == null ? 'Saku Kebaikan' : 'Bayar Langsung',
    },
    ...(detail.range_type !== 'daily' && freq.rangeLabel && rangeDisplay
      ? [{label: freq.rangeLabel, value: rangeDisplay}]
      : []),
    {label: 'Nominal per Periode', value: formatCurrency(detail.nominal)},
    {
      label: 'Sudah Berapa Hari',
      value: `${detail.summary?.frekuensi_donasi ?? 0} Hari`,
    },
    ...(detail.commitment != null
      ? [{label: 'Durasi Total', value: `${detail.commitment} Hari`}]
      : []),
  ];

  return (
    <View className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-xs">
      <View className="px-4 py-3 border-b border-slate-100">
        <Text className="text-sm font-semibold text-slate-700">
          Detail Donasi Rutin
        </Text>
      </View>

      <View className="p-4 gap-3">
        {rows.map(row => (
          <View
            key={row.label}
            className="flex-row items-start justify-between gap-4">
            <Text className="text-xs text-slate-500 font-semibold flex-1">
              {row.label}:
            </Text>
            <Text className="text-xs text-slate-700 text-right flex-1">
              {row.value}
            </Text>
          </View>
        ))}

        <View className="flex-row items-center justify-between gap-4">
          <Text className="text-xs text-slate-500 font-semibold">Status:</Text>
          <View
            className={`px-2.5 py-1 rounded-full ${
              isActive ? 'bg-primary-50' : 'bg-rose-50'
            }`}>
            <Text
              className={`text-xs font-bold ${
                isActive ? 'text-primary-600' : 'text-rose-500'
              }`}>
              {isActive ? 'Aktif' : 'Nonaktif'}
            </Text>
          </View>
        </View>

        <View className="flex-row items-center justify-between border-t border-dashed border-slate-300 pt-4 mt-1">
          <Text className="text-xs font-semibold text-slate-600 flex-1">
            {isPending
              ? 'Total Yang Perlu Dibayarkan:'
              : 'Total Yang Didonasikan:'}
          </Text>
          <Text className="text-sm font-bold text-slate-800 text-right">
            {isPending
              ? formatCurrency(detail.invoicing?.total ?? 0)
              : formatCurrency(detail.summary?.total_donasi ?? 0)}
          </Text>
        </View>
      </View>
    </View>
  );
}
