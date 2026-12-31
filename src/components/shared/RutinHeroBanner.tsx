import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import {AltArrowRight} from '@solar-icons/react-native/Linear';
import {Icon} from '@/components/ui/Icon';
import {colors} from '@/theme';

interface RutinHeroBannerProps {
  ctaLabel?: string;
  onPressCta?: () => void;
  withOverlapBottom?: boolean;
  withOverlayHeader?: boolean;
} 

export function RutinHeroBanner({
  ctaLabel,
  onPressCta,
  withOverlapBottom = false,
  withOverlayHeader = false,
}: RutinHeroBannerProps): React.JSX.Element {
  const insets = useSafeAreaInsets();
  const topPadding = withOverlayHeader ? insets.top + 68 : 40;

  return (
    <View className="relative overflow-hidden">
      <LinearGradient
        colors={[colors.primary[200], colors.primary[400]]}
        start={{x: 1, y: 0}}
        end={{x: 0, y: 1}}
        style={{paddingTop: topPadding}}
        className={`relative px-5 overflow-hidden ${
          withOverlapBottom ? 'pb-12' : 'pb-8'
        }`}>
        <View className="absolute -top-8 -right-8 w-40 h-40 bg-white/20 rounded-full" />
        <View className="absolute -bottom-6 right-10 w-24 h-24 bg-white/10 rounded-full" />

        <View className="relative z-10 w-11/12">
          <Text className="text-[18px] font-bold text-slate-800 leading-tight mb-2">
            Berbagi Kebaikan{'\n'}
            <Text className="text-primary-700">Setiap Hari, Tanpa Putus</Text>
          </Text>

          <Text
            className={`text-[13px] text-slate-700/90 leading-relaxed font-medium ${
              ctaLabel ? 'mb-4' : ''
            }`}>
            Wujudkan pahala yang mengalir terus menerus dengan donasi rutin
            otomatis dari Saku Kebaikanmu
          </Text>

          {ctaLabel && onPressCta ? (
            <TouchableOpacity
              onPress={onPressCta}
              activeOpacity={0.85}
              className="self-start flex-row items-center gap-2 bg-orange-500 active:bg-orange-600 px-5 py-2.5 rounded-xl shadow-md">
              <Text className="text-xs font-bold text-white">{ctaLabel}</Text>
              <Icon icon={AltArrowRight} size={14} color={colors.neutral[0]} />
            </TouchableOpacity>
          ) : null}
        </View>
      </LinearGradient>
    </View>
  );
}
