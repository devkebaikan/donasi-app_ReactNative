import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Book2, AltArrowRight} from '@solar-icons/react-native/Linear';
import {Icon} from '@/components/ui/Icon';
import {colors, fontFamily} from '@/theme';

interface QuranGreetingCardProps {
  userName: string;
  onPressReadQuran?: () => void;
}

export function QuranGreetingCard({
  userName,
  onPressReadQuran,
}: QuranGreetingCardProps): React.JSX.Element {
  return (
    <View className="px-4 pt-2 pb-1">
      <LinearGradient
        colors={['#FFFDF8', '#F2FAF8']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        className="rounded-2xl border border-[#E5D7BC] p-4 shadow-2xs overflow-hidden">
        <View className="flex-row items-center justify-between mb-2">
          <View className="bg-[#F5EFE2] border border-[#E5D7BC] px-2.5 py-0.5 rounded-full">
            <Text className="text-[10px] font-semibold text-[#7A6541] uppercase tracking-wider">
              Mushaf Digital
            </Text>
          </View>
          <Text
            style={{fontFamily: fontFamily.arabic}}
            className="text-base text-primary-700">
            بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
          </Text>
        </View>

        <Text className="text-xs text-slate-500">Assalamualaikum,</Text>
        <Text
          className="text-xl font-bold text-slate-900 mt-0.5 mb-3"
          numberOfLines={1}>
          {userName || 'Sahabat Kebaikan'}
        </Text>

        {onPressReadQuran ? (
          <TouchableOpacity
            onPress={onPressReadQuran}
            activeOpacity={0.85}
            className="self-start flex-row items-center gap-2 bg-primary-500 active:bg-primary-600 px-4 py-2 rounded-xl shadow-2xs">
            <Icon icon={Book2} size={15} color={colors.neutral[0]} />
            <Text className="text-xs font-bold text-white">Baca Al-Qur&apos;an</Text>
            <Icon icon={AltArrowRight} size={14} color={colors.neutral[0]} />
          </TouchableOpacity>
        ) : null}
      </LinearGradient>
    </View>
  );
}
