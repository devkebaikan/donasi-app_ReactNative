import React, {useMemo} from 'react';
import {View, ScrollView, RefreshControl} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useQuery} from '@tanstack/react-query';
import {
  QuranPrayerHero,
} from '@/components/shared/QuranPrayerHero';
import {
  QuranQuickMenuGrid,
  type QuranQuickMenuId,
} from '@/components/shared/QuranQuickMenuGrid';
import {QuranTodayActivityCard} from '@/components/shared/QuranTodayActivityCard';
import {QuranSourceFooter} from '@/components/shared/QuranSourceFooter';
import {usePrayerSchedule} from '@/hooks/usePrayerSchedule';
import {usePrayerLocation} from '@/hooks/usePrayerLocation';
import {getAmalanDay} from '@/services/amalanService';
import {useQuranReadingStore} from '@/stores/quranReadingStore';
import {queryKeys} from '@/utils/queryKeys';
import {toDateOnly} from '@/utils/prayerTime';
import {getHijriDateLabel} from '@/utils/hijriDate';
import type {
  QuranTabNavigationProp,
  RootStackNavigationProp,
} from '@/types/navigation';
import {colors} from '@/theme';

function QuranHomeScreen(): React.JSX.Element {
  const tabNavigation = useNavigation<QuranTabNavigationProp>();
  const prayer = usePrayerSchedule();
  const {location: prayerLocation} = usePrayerLocation();
  const positions = useQuranReadingStore(s => s.positions);

  const today = useMemo(() => toDateOnly(new Date()), []);
  const amalanQuery = useQuery({
    queryKey: queryKeys.amalan.day(today),
    queryFn: () => getAmalanDay(today),
    retry: false,
  });

  const lastReadPosition = useMemo(() => {
    const entries = Object.values(positions);
    if (entries.length === 0) {
      return null;
    }
    return entries.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0];
  }, [positions]);

  function getRootNavigation(): RootStackNavigationProp | undefined {
    return tabNavigation.getParent<RootStackNavigationProp>();
  }

  function handleQuickMenu(id: QuranQuickMenuId): void {
    const root = getRootNavigation();
    switch (id) {
      case 'lastRead':
        if (lastReadPosition) {
          root?.navigate('QuranReader', {
            surahNumber: lastReadPosition.surahNumber,
            ayahNumber: lastReadPosition.ayahNumber,
          });
        } else {
          tabNavigation.navigate('QuranSurahList');
        }
        break;
      case 'quran':
        tabNavigation.navigate('QuranSurahList');
        break;
      case 'doa':
        root?.navigate('DoaList');
        break;
      case 'amalan':
        root?.navigate('AmalanHome');
        break;
      case 'prayer':
        root?.navigate('PrayerSchedule');
        break;
      case 'progress':
        tabNavigation.navigate('QuranProgress');
        break;
      case 'setting':
        tabNavigation.navigate('QuranSetting');
        break;
      case 'donation':
        root?.navigate('Home');
        break;
    }
  }

  const amalanData = amalanQuery.data?.data;
  const completedAmalan = amalanData?.summary?.done ?? 0;
  const totalAmalan = amalanData?.summary?.total ?? 0;

  async function handleRefresh(): Promise<void> {
    await Promise.all([prayer.refresh(), amalanQuery.refetch()]);
  }

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 32}}
        refreshControl={
          <RefreshControl
            refreshing={prayer.isRefreshing}
            onRefresh={handleRefresh}
            colors={[colors.primary[500]]}
          />
        }>
        <QuranPrayerHero
          locationName={prayer.schedule?.location.name ?? prayerLocation.name}
          hijriDate={prayer.schedule?.hijriLabel ?? getHijriDateLabel()}
          times={prayer.schedule?.times ?? []}
          nextPrayerLabel={prayer.nextPrayer?.item.label}
          countdown={prayer.countdown}
          currentPrayerKey={prayer.currentPrayerKey}
          onPressLocation={() =>
            getRootNavigation()?.navigate('PrayerSetting', {focus: 'location'})
          }
          onPressSearch={() => getRootNavigation()?.navigate('QuranSearch')}
          onPressNotification={() =>
            getRootNavigation()?.navigate('Notifikasi')
          }
          onPressHome={() => getRootNavigation()?.navigate('Home')}
        />

        <QuranQuickMenuGrid onPressItem={handleQuickMenu} />

        <QuranTodayActivityCard
          completedCount={completedAmalan}
          totalCount={totalAmalan}
          onPressChecklist={() => getRootNavigation()?.navigate('AmalanHome')}
        />

        <QuranSourceFooter />
      </ScrollView>
    </View>
  );
}

export default QuranHomeScreen;
