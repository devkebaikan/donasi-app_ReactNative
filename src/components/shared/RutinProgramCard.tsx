import React from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import {VerifiedCheck, Heart} from '@solar-icons/react-native/Linear';
import {Icon} from '@/components/ui/Icon';
import {ProgressBar} from '@/components/ui/ProgressBar';
import {formatCurrency} from '@/utils/formatCurrency';
import type {RutinProgramItem} from '@/types/recurringDonation';
import {colors} from '@/theme';

interface RutinProgramCardProps {
  item: RutinProgramItem;
  onPress: (item: RutinProgramItem) => void;
}

const MS_PER_DAY = 1000 * 60 * 60 * 24;

function formatDaysLeft(item: RutinProgramItem): string | null {
  if (typeof item.remaining_days === 'number') {
    return item.remaining_days <= 0 ? 'Berakhir' : `${item.remaining_days} hari`;
  }

  const raw = item.time_target;
  if (raw == null || raw === '') {
    return null;
  }

  if (typeof raw === 'number' || /^\d+$/.test(String(raw).trim())) {
    const days = Math.max(0, Number(raw));
    return days === 0 ? 'Berakhir' : `${days} hari`;
  }

  const parsedMs = Date.parse(String(raw));
  if (Number.isNaN(parsedMs)) {
    return null;
  }

  const diffDays = Math.ceil((parsedMs - Date.now()) / MS_PER_DAY);
  if (diffDays <= 0) {
    return 'Berakhir';
  }
  return `${diffDays} hari`;
}

export function RutinProgramCard({
  item,
  onPress,
}: RutinProgramCardProps): React.JSX.Element {
  const achieved = Number(item.nominal_achieved) || 0;
  const target = Number(item.nominal_target) || 1;
  const rawProgress =
    item.progress_achieved != null
      ? Number(item.progress_achieved) / 100
      : achieved / target;
  const progress = Math.min(1, Math.max(0, rawProgress));
  const daysLeftText = formatDaysLeft(item);

  return (
    <View className="px-4 mb-3">
      <TouchableOpacity
        onPress={() => onPress(item)}
        activeOpacity={0.75}
        className="bg-white rounded-2xl border border-slate-100 p-3 flex-row gap-3 shadow-2xs active:bg-slate-50">
        {item.image ? (
          <Image
            source={{uri: item.image}}
            className="w-40 h-24 rounded-xl bg-slate-100"
            resizeMode="cover"
          />
        ) : (
          <View className="w-28 h-24 rounded-xl bg-primary-50 items-center justify-center">
            <Icon icon={Heart} size={26} color={colors.primary[500]} />
          </View>
        )}

        <View className="flex-1 justify-between py-0.5 min-w-0">
          <View>
            <Text
              numberOfLines={2}
              className="text-xs font-bold text-slate-800 leading-snug mb-1">
              {item.title}
            </Text>

            <View className="flex-row items-center gap-1 mb-2">
              <Text
                numberOfLines={1}
                className="text-[10px] text-slate-500 font-medium flex-shrink">
                {item.mitra?.name || 'Mitra Penyalur'}
              </Text>
              <Icon
                icon={VerifiedCheck}
                size={12}
                color={colors.primary[500]}
              />
            </View>
          </View>

          <View className="gap-1.5">
            <ProgressBar progress={progress} height={4} />

            <View className="flex-row items-end justify-between gap-2">
              <View>
                <Text className="text-[9px] text-slate-400">Terkumpul</Text>
                <Text className="text-[11px] font-bold text-primary-600">
                  {formatCurrency(achieved)}
                </Text>
              </View>

              {daysLeftText ? (
                <View className="items-end">
                  <Text className="text-[9px] text-slate-400">Sisa hari</Text>
                  <Text className="text-[11px] font-semibold text-slate-700">
                    {daysLeftText}
                  </Text>
                </View>
              ) : null}
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}
