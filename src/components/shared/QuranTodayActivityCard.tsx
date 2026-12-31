import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {colors, mushaf} from '@/theme';

const SEGMENT_COUNT = 24;

interface QuranTodayActivityCardProps {
  completedCount: number;
  totalCount: number;
  onPressChecklist: () => void;
}

export function QuranTodayActivityCard({
  completedCount,
  totalCount,
  onPressChecklist,
}: QuranTodayActivityCardProps): React.JSX.Element {
  const safeTotal = Math.max(0, totalCount);
  const safeCompleted = Math.min(safeTotal, Math.max(0, completedCount));
  const percentage =
    safeTotal > 0 ? Math.round((safeCompleted / safeTotal) * 100) : 0;
  const filledSegments = Math.round((percentage / 100) * SEGMENT_COUNT);

  return (
    <View className="px-4 mt-4">
      <View className="bg-white rounded-2xl border border-[#E5D7BC] p-4 shadow-xs">
        <View className="flex-row items-center justify-between mb-1">
          <Text className="text-sm font-bold text-slate-900">
            Aktivitas Hari Ini
          </Text>
          <View
            style={{backgroundColor: colors.primary[700]}}
            className="px-2.5 py-0.5 rounded-full">
            <Text className="text-[11px] font-bold text-white">
              {percentage}%
            </Text>
          </View>
        </View>

        <Text className="text-xs text-slate-500 mb-3">
          Lengkapi checklist amalan ibadah harianmu.
        </Text>

        <Text className="text-xs font-bold text-slate-800 mb-2">
          {safeTotal > 0
            ? `${safeCompleted} dari ${safeTotal} Amalan`
            : 'Belum ada checklist hari ini'}
        </Text>

        {/* Segmented Progress Bars */}
        <View className="flex-row items-center gap-1 mb-4">
          {Array.from({length: SEGMENT_COUNT}).map((_, index) => {
            const isFilled = index < filledSegments;
            return (
              <View
                key={index}
                style={{
                  backgroundColor: isFilled
                    ? colors.primary[600]
                    : colors.neutral[200],
                }}
                className="flex-1 h-4 rounded-sm"
              />
            );
          })}
        </View>

        <TouchableOpacity
          onPress={onPressChecklist}
          activeOpacity={0.85}
          style={{backgroundColor: mushaf.gold}}
          className="w-full py-3 rounded-xl items-center justify-center shadow-2xs">
          <Text className="text-xs font-bold text-white">
            Buka Checklist Amalan
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
