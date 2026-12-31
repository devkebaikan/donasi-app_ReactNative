import React from 'react';
import {View, Text} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import {colors} from '@/theme';

interface RutinProgramStatsHeaderProps {
  totalPrograms: number;
  isLoading: boolean;
  withOverlayHeader?: boolean;
}

export function RutinProgramStatsHeader({
  totalPrograms,
  isLoading,
  withOverlayHeader = false,
}: RutinProgramStatsHeaderProps): React.JSX.Element {
  const insets = useSafeAreaInsets();
  const topPadding = withOverlayHeader ? insets.top + 68 : 24;

  return (
    <View className="mb-4 overflow-hidden rounded-b-3xl">
      <LinearGradient
        colors={[colors.primary[400], colors.primary[600]]}
        start={{x: 1, y: 0}}
        end={{x: 0, y: 1}}
        style={{paddingTop: topPadding}}
        className="relative px-5 pb-6 overflow-hidden">
        <View className="absolute -top-8 -right-8 w-40 h-40 bg-white/15 rounded-full" />
        <View className="absolute -bottom-6 right-10 w-24 h-24 bg-white/10 rounded-full" />

        <View className="relative z-10">
          <Text className="text-xs text-primary-100 font-medium mb-1">
            Program tersedia
          </Text>
          <Text className="text-2xl font-bold text-white mb-1">
            {isLoading ? '...' : `${totalPrograms} Program`}
          </Text>
          <Text className="text-xs text-primary-100">
            Pilih program terbaik untuk donasi rutinmu
          </Text>
        </View>
      </LinearGradient>
    </View>
  );
}
