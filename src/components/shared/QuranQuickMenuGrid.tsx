import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {
  ClockCircle,
  Book2,
  HandHeart,
  ChecklistMinimalistic,
  Calendar,
  ChartSquare,
  Settings,
  Heart,
} from '@solar-icons/react-native/Linear';
import {Icon, type SolarIconComponent} from '@/components/ui/Icon';
import {colors} from '@/theme';

export type QuranQuickMenuId =
  | 'lastRead'
  | 'quran'
  | 'doa'
  | 'amalan'
  | 'prayer'
  | 'progress'
  | 'setting'
  | 'donation';

interface QuickMenuItem {
  id: QuranQuickMenuId;
  label: string;
  icon: SolarIconComponent;
}

const MENU_ITEMS: QuickMenuItem[] = [
  {id: 'lastRead', label: 'Terakhir Baca', icon: ClockCircle},
  {id: 'quran', label: "Al-Qur'an", icon: Book2},
  {id: 'doa', label: 'Doa Harian', icon: HandHeart},
  {id: 'amalan', label: 'Amalan', icon: ChecklistMinimalistic},
  {id: 'prayer', label: 'Jadwal Sholat', icon: Calendar},
  {id: 'progress', label: 'Progres', icon: ChartSquare},
  {id: 'setting', label: 'Pengaturan', icon: Settings},
  {id: 'donation', label: 'Donasi', icon: Heart},
];

interface QuranQuickMenuGridProps {
  onPressItem: (id: QuranQuickMenuId) => void;
}

export function QuranQuickMenuGrid({
  onPressItem,
}: QuranQuickMenuGridProps): React.JSX.Element {
  return (
    <View className="px-4 -mt-5 relative z-20">
      <View className="bg-[#FFFDF8] rounded-2xl border border-[#E5D7BC] px-2 py-4 shadow-sm flex-row flex-wrap">
        {MENU_ITEMS.map(item => (
          <TouchableOpacity
            key={item.id}
            onPress={() => onPressItem(item.id)}
            activeOpacity={0.75}
            style={{width: '25%'}}
            className="items-center py-2.5 px-1">
            <View className="w-11 h-11 rounded-2xl bg-[#F5EFE2] border border-[#E8DFCC] items-center justify-center mb-1.5">
              <Icon icon={item.icon} size={20} color={colors.primary[700]} />
            </View>
            <Text
              numberOfLines={1}
              className="text-[11px] font-medium text-slate-700 text-center">
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
