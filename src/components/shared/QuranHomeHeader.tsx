import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Icon} from '@/components/ui/Icon';
import {Bell, Magnifer} from '@solar-icons/react-native/Linear';
import {colors} from '@/theme';

interface QuranHomeHeaderProps {
  onPressAppLogo: () => void;
  onPressSearch: () => void;
  onPressNotification: () => void;
  isScrolled?: boolean;
}

export function QuranHomeHeader({
  onPressAppLogo,
  onPressSearch,
  onPressNotification,
  isScrolled = false,
}: QuranHomeHeaderProps): React.JSX.Element {
  const insets = useSafeAreaInsets();

  return (
    <>
      <StatusBar
        translucent
        backgroundColor={colors.primary[500]}
        barStyle="light-content"
      />
      <View
        style={[
          styles.header,
          isScrolled && styles.headerShadow,
          {paddingTop: insets.top},
        ]}>
        <View className="h-14 flex-row items-center justify-between px-3 gap-2.5">
          <TouchableOpacity
            onPress={onPressAppLogo}
            activeOpacity={0.8}
            className="h-9 justify-center items-center shrink-0"
            accessibilityRole="button"
            accessibilityLabel="Kembali ke halaman utama">
            <Image
              source={require('@/assets/images/logo/logo-short-white.png')}
              className="h-8 w-14"
              resizeMode="contain"
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onPressSearch}
            activeOpacity={0.85}
            className="flex-1 h-10 px-3.5 rounded-full bg-white flex-row items-center gap-2"
            accessibilityRole="button"
            accessibilityLabel="Cari surah">
            <Icon icon={Magnifer} size={17} color={colors.neutral[400]} />
            <Text className="text-xs text-neutral-400 font-medium" numberOfLines={1}>
              Cari surah atau ayat...
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onPressNotification}
            activeOpacity={0.8}
            className="w-10 h-10 rounded-full bg-white/15 border border-white/25 items-center justify-center shrink-0"
            accessibilityRole="button"
            accessibilityLabel="Notifikasi">
            <Icon icon={Bell} size={20} color={colors.neutral[0]} />
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.primary[500],
    zIndex: 40,
  },
  headerShadow: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.14,
    shadowRadius: 6,
    elevation: 6,
  },
});
