import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import {
  MapPoint,
  Magnifer,
  Bell,
  Home,
  Sunrise,
  Sun,
  Sun2,
  Sunset,
  MoonStars,
} from '@solar-icons/react-native/Linear';
import {Icon, type SolarIconComponent} from '@/components/ui/Icon';
import type {PrayerName, PrayerTimeItem} from '@/types/prayerTime';
import {colors, mushaf} from '@/theme';

const DISPLAY_PRAYERS: {
  key: PrayerName;
  label: string;
  icon: SolarIconComponent;
}[] = [
  {key: 'SUBUH', label: 'Subuh', icon: Sunrise},
  {key: 'TERBIT', label: 'Terbit', icon: Sun},
  {key: 'DZUHUR', label: 'Dzuhur', icon: Sun2},
  {key: 'ASHAR', label: 'Ashar', icon: Sun},
  {key: 'MAGHRIB', label: 'Maghrib', icon: Sunset},
  {key: 'ISYA', label: 'Isya', icon: MoonStars},
];

function getNowTimeLabel(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

interface QuranPrayerHeroProps {
  locationName: string;
  hijriDate: string;
  times: PrayerTimeItem[];
  nextPrayerLabel?: string;
  countdown?: string;
  currentPrayerKey?: PrayerName | null;
  onPressLocation: () => void;
  onPressSearch: () => void;
  onPressNotification: () => void;
  onPressHome: () => void;
}

export function QuranPrayerHero({
  locationName,
  hijriDate,
  times,
  nextPrayerLabel,
  countdown,
  currentPrayerKey,
  onPressLocation,
  onPressSearch,
  onPressNotification,
  onPressHome,
}: QuranPrayerHeroProps): React.JSX.Element {
  const insets = useSafeAreaInsets();
  const [clock, setClock] = useState(getNowTimeLabel);

  useEffect(() => {
    const id = setInterval(() => setClock(getNowTimeLabel()), 15_000);
    return () => clearInterval(id);
  }, []);

  const timeByKey = new Map(times.map(item => [item.key, item.time]));

  return (
    <>
      <StatusBar
        translucent
        backgroundColor={colors.primary[900]}
        barStyle="light-content"
      />
      <LinearGradient
        colors={mushaf.heroGradient}
        start={{x: 0.2, y: 0}}
        end={{x: 0.8, y: 1}}
        style={{paddingTop: insets.top + 8}}
        className="relative px-4 pb-9 overflow-hidden">
        {/* Subtle Mosque Dome Silhouettes */}
        <View style={styles.domeLeft} />
        <View style={styles.domeCenter} />
        <View style={styles.domeRight} />

        {/* Top Bar: Location Pill + Actions */}
        <View className="flex-row items-center justify-between gap-2 mb-5 relative z-10">
          <TouchableOpacity
            onPress={onPressLocation}
            activeOpacity={0.8}
            className="flex-row items-center gap-1.5 bg-white/15 border border-white/20 px-3 py-1.5 rounded-full max-w-[58%]">
            <Icon icon={MapPoint} size={14} color={colors.neutral[0]} />
            <Text
              numberOfLines={1}
              className="text-xs font-medium text-white">
              {locationName || 'Pilih Lokasi'}
            </Text>
          </TouchableOpacity>

          <View className="flex-row items-center gap-1.5">
            <TouchableOpacity
              onPress={onPressSearch}
              activeOpacity={0.8}
              className="w-9 h-9 rounded-full bg-white/15 items-center justify-center"
              accessibilityLabel="Cari surah">
              <Icon icon={Magnifer} size={18} color={colors.neutral[0]} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onPressNotification}
              activeOpacity={0.8}
              className="w-9 h-9 rounded-full bg-white/15 items-center justify-center"
              accessibilityLabel="Notifikasi">
              <Icon icon={Bell} size={18} color={colors.neutral[0]} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onPressHome}
              activeOpacity={0.8}
              className="w-9 h-9 rounded-full bg-white/15 items-center justify-center"
              accessibilityLabel="Kembali ke Donasi">
              <Icon icon={Home} size={18} color={colors.neutral[0]} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Center: Hijri Date, Clock & Countdown */}
        <View className="items-center mb-6 relative z-10">
          <Text className="text-xs font-medium text-white/85 mb-1">
            {hijriDate}
          </Text>
          <Text className="text-4xl font-bold text-white tracking-tight">
            {clock}
          </Text>
          {nextPrayerLabel && countdown ? (
            <Text className="text-xs font-medium text-amber-200 mt-1">
              Menuju {nextPrayerLabel} dalam {countdown}
            </Text>
          ) : null}
        </View>

        {/* Bottom 6 Prayer Times */}
        <View className="flex-row items-center justify-between relative z-10">
          {DISPLAY_PRAYERS.map(prayer => {
            const isCurrent = currentPrayerKey === prayer.key;
            const timeValue = timeByKey.get(prayer.key) ?? '--:--';
            return (
              <View
                key={prayer.key}
                className={`flex-1 items-center py-1.5 rounded-xl ${
                  isCurrent ? 'bg-white/15' : ''
                }`}>
                <Text
                  className={`text-[10px] mb-1 ${
                    isCurrent
                      ? 'font-bold text-amber-200'
                      : 'font-medium text-white/80'
                  }`}>
                  {prayer.label}
                </Text>
                <Icon
                  icon={prayer.icon}
                  size={16}
                  color={isCurrent ? '#FDE68A' : '#FFFFFF'}
                />
                <Text
                  className={`text-[11px] mt-1 ${
                    isCurrent
                      ? 'font-bold text-white'
                      : 'font-semibold text-white/95'
                  }`}>
                  {timeValue}
                </Text>
              </View>
            );
          })}
        </View>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  domeLeft: {
    position: 'absolute',
    bottom: -24,
    left: -10,
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  domeCenter: {
    position: 'absolute',
    bottom: -36,
    alignSelf: 'center',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  domeRight: {
    position: 'absolute',
    bottom: -20,
    right: -14,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
});
