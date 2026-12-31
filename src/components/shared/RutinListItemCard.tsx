import React from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import {Heart} from '@solar-icons/react-native/Linear';
import {Icon} from '@/components/ui/Icon';
import type {MyRutinItem} from '@/services/recurringDonationService';
import {formatCurrency} from '@/utils/formatCurrency';
import {colors} from '@/theme';

interface RutinListItemCardProps {
  item: MyRutinItem;
  onPress: (item: MyRutinItem) => void;
}

const DAYS_ID: Record<string, string> = {
  Monday: 'Senin',
  Tuesday: 'Selasa',
  Wednesday: 'Rabu',
  Thursday: 'Kamis',
  Friday: 'Jumat',
  Saturday: 'Sabtu',
  Sunday: 'Minggu',
};

function formatSchedule(item: MyRutinItem): string {
  if (!item.range_type) {
    return '-';
  }

  const timeValue = item.time ? item.time.slice(0, 5) : '08:00';
  const rangeValue = Number(item.range ?? 1);

  switch (item.range_type) {
    case 'daily':
      return rangeValue === 1
        ? `Setiap hari • ${timeValue}`
        : `Setiap ${rangeValue} hari • ${timeValue}`;
    case 'weekly': {
      const dayLabel =
        typeof item.range === 'string' && DAYS_ID[item.range]
          ? DAYS_ID[item.range]
          : String(item.range ?? '1');
      return typeof item.range === 'string' && Number.isNaN(Number(item.range))
        ? `Setiap ${dayLabel} • ${timeValue}`
        : rangeValue === 1
          ? `Setiap minggu • ${timeValue}`
          : `Setiap ${rangeValue} minggu • ${timeValue}`;
    }
    case 'monthly':
      return rangeValue === 1
        ? `Setiap bulan • ${timeValue}`
        : `Setiap tgl ${rangeValue} • ${timeValue}`;
    case 'hourly':
      return rangeValue === 1
        ? `Setiap jam • ${timeValue}`
        : `Setiap ${rangeValue} jam • ${timeValue}`;
    default:
      return '-';
  }
}

export function RutinListItemCard({
  item,
  onPress,
}: RutinListItemCardProps): React.JSX.Element {
  const isActive = item.status === 'active' || item.status === 'AKTIF';
  const imageUrl = item.program?.image?.trim();
  const title = item.program?.title?.trim() || 'Program Donasi Rutin';

  return (
    <TouchableOpacity
      onPress={() => onPress(item)}
      activeOpacity={0.7}
      className="p-3 flex-row gap-3 items-center active:bg-slate-50">
      {imageUrl ? (
        <Image
          source={{uri: imageUrl}}
          className="w-36 h-20 rounded-lg bg-slate-100"
          resizeMode="cover"
        />
      ) : (
        <View className="w-36 h-20 rounded-lg bg-primary-50 items-center justify-center">
          <Icon icon={Heart} size={24} color={colors.primary[500]} />
        </View>
      )}

      <View className="flex-1 justify-between py-0.5 min-w-0">
        <Text
          numberOfLines={2}
          className="text-xs font-bold text-slate-800 leading-snug mb-1">
          {title}
        </Text>

        <Text className="text-[11px] text-slate-400 mb-2">
          {formatSchedule(item)}
        </Text>

        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-[10px] text-slate-400">Nominal</Text>
            <Text className="text-xs font-bold text-primary-600">
              {formatCurrency(item.nominal ?? 0)}
            </Text>
          </View>

          <View
            className={`px-2 py-0.5 rounded-full ${
              isActive ? 'bg-primary-50' : 'bg-slate-100'
            }`}>
            <Text
              className={`text-[10px] font-semibold ${
                isActive ? 'text-primary-600' : 'text-slate-400'
              }`}>
              {isActive ? 'Aktif' : 'Nonaktif'}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
