import React, {useCallback, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Heart, User} from '@solar-icons/react-native/Linear';
import {Icon} from '@/components/ui/Icon';
import {RutinHeroBanner} from '@/components/shared/RutinHeroBanner';
import {RutinFeatureCards} from '@/components/shared/RutinFeatureCards';
import {RutinListItemCard} from '@/components/shared/RutinListItemCard';
import {useAuthStore} from '@/stores/authStore';
import {
  getMyRutinList,
  type MyRutinItem,
} from '@/services/recurringDonationService';
import {showToast} from '@/utils/toast';
import {colors} from '@/theme';
import type {
  MainTabNavigationProp,
  RootStackNavigationProp,
} from '@/types/navigation';

export default function RecurringDonationScreen(): React.JSX.Element {
  const tabNavigation = useNavigation<MainTabNavigationProp>();
  const rootNavigation = tabNavigation.getParent<RootStackNavigationProp>();
  const insets = useSafeAreaInsets();
  const isAuthenticated = useAuthStore(state => Boolean(state.accessToken));

  const [items, setItems] = useState<MyRutinItem[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isError, setIsError] = useState(false);

  const fetchRutin = useCallback(
    async (targetPage = 1, append = false, isRefresh = false) => {
      if (!isAuthenticated) {
        setItems([]);
        setHasMore(false);
        setIsLoading(false);
        setIsRefreshing(false);
        return;
      }

      if (append) {
        setIsLoadingMore(true);
      } else if (!isRefresh) {
        setIsLoading(true);
      }
      setIsError(false);

      try {
        const res = await getMyRutinList(targetPage);
        if (!res.success) {
          throw new Error(res.message || 'Gagal memuat donasi rutin');
        }
        const nextItems = Array.isArray(res.data) ? res.data : [];
        setItems(prev => (append ? [...prev, ...nextItems] : nextItems));
        setPage(targetPage);

        const currentPage = res.meta?.current_page ?? targetPage;
        const lastPage = res.meta?.last_page ?? targetPage;
        setHasMore(currentPage < lastPage);
      } catch (err: unknown) {
        if (append) {
          showToast(
            err instanceof Error ? err.message : 'Gagal memuat donasi rutin',
          );
        } else {
          setIsError(true);
        }
      } finally {
        setIsLoading(false);
        setIsLoadingMore(false);
        setIsRefreshing(false);
      }
    },
    [isAuthenticated],
  );

  useFocusEffect(
    useCallback(() => {
      fetchRutin(1, false, false);
    }, [fetchRutin]),
  );

  function handleRefresh(): void {
    setIsRefreshing(true);
    fetchRutin(1, false, true);
  }

  function handleLoadMore(): void {
    if (isLoadingMore || !hasMore) {
      return;
    }
    fetchRutin(page + 1, true, false);
  }

  function handlePressStart(): void {
    rootNavigation?.navigate('DonasiRutinJenis');
  }

  function handlePressLogin(): void {
    rootNavigation?.navigate('Login', {
      redirectTo: {screen: 'Home', params: {screen: 'RecurringDonation'}},
    });
  }

  function handlePressItem(item: MyRutinItem): void {
    rootNavigation?.navigate('DetailDonasiRutin', {recurringId: String(item.id)});
  }

  return (
    <View className="flex-1 bg-slate-50">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 40}}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            colors={[colors.primary[500]]}
          />
        }>
        <RutinHeroBanner
          ctaLabel="Mulai Donasi Rutin"
          onPressCta={handlePressStart}
          withOverlapBottom
        />
        <RutinFeatureCards />

        <View className="mt-2 px-4 space-y-3">
          {!isAuthenticated ? (
            <View className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 items-center">
              <View className="w-14 h-14 bg-slate-100 rounded-full items-center justify-center mb-3">
                <Icon icon={User} size={28} color={colors.neutral[400]} />
              </View>
              <Text className="text-sm font-bold text-slate-800">
                Masuk untuk melihat donasi rutin
              </Text>
              <Text className="text-xs text-slate-400 mt-1 mb-4 text-center">
                Kelola jadwal donasi otomatis kamu
              </Text>
              <TouchableOpacity
                onPress={handlePressLogin}
                activeOpacity={0.85}
                className="bg-primary-500 active:bg-primary-600 px-5 py-2.5 rounded-xl shadow-sm">
                <Text className="text-xs font-bold text-white">
                  Masuk Sekarang
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <View className="px-4 py-3 border-b border-slate-100 flex-row items-center justify-between">
                <Text className="text-sm font-bold text-slate-800">
                  Donasi Rutin Saya
                </Text>
                {items.length > 0 ? (
                  <TouchableOpacity onPress={handlePressStart}>
                    <Text className="text-xs font-semibold text-primary-600">
                      + Tambah
                    </Text>
                  </TouchableOpacity>
                ) : null}
              </View>

              {isLoading ? (
                <View className="p-4 gap-3">
                  {[1, 2, 3, 4].map(n => (
                    <View key={n} className="flex-row items-center gap-3">
                      <View className="w-36 h-20 rounded-lg bg-slate-200 animate-pulse" />
                      <View className="flex-1 gap-2">
                        <View className="w-3/4 h-3.5 rounded bg-slate-200 animate-pulse" />
                        <View className="w-1/2 h-3 rounded bg-slate-200 animate-pulse" />
                      </View>
                    </View>
                  ))}
                </View>
              ) : isError ? (
                <View className="py-10 items-center justify-center px-4">
                  <Text className="text-sm font-medium text-slate-700">
                    Gagal memuat data
                  </Text>
                  <Text className="text-xs text-slate-400 mt-1 mb-4">
                    Periksa koneksi dan coba lagi
                  </Text>
                  <TouchableOpacity
                    onPress={() => fetchRutin(1, false, false)}
                    className="px-4 py-2 border border-primary-500 rounded-xl">
                    <Text className="text-xs font-bold text-primary-600">
                      Coba Lagi
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : items.length === 0 ? (
                <View className="py-10 px-4 items-center justify-center">
                  <View className="w-14 h-14 bg-primary-50 rounded-full items-center justify-center mb-3">
                    <Icon icon={Heart} size={28} color={colors.primary[500]} />
                  </View>
                  <Text className="text-sm font-bold text-slate-800">
                    Belum ada donasi rutin
                  </Text>
                  <Text className="text-xs text-slate-400 mt-1 mb-4 text-center">
                    Mulai jadwalkan kebaikanmu sekarang
                  </Text>
                  <TouchableOpacity
                    onPress={handlePressStart}
                    className="bg-primary-500 active:bg-primary-600 px-5 py-2.5 rounded-xl shadow-sm">
                    <Text className="text-xs font-bold text-white">
                      Buat Donasi Rutin
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <>
                  <View className="divide-y divide-slate-100">
                    {items.map((item, index) => (
                      <RutinListItemCard
                        key={`${item.id ?? 'recurring'}-${index}`}
                        item={item}
                        onPress={handlePressItem}
                      />
                    ))}
                  </View>

                  {hasMore ? (
                    <View className="p-4 border-t border-slate-100">
                      <TouchableOpacity
                        onPress={handleLoadMore}
                        disabled={isLoadingMore}
                        activeOpacity={0.8}
                        className="w-full border border-primary-400 py-2.5 rounded-xl items-center justify-center active:bg-primary-50">
                        {isLoadingMore ? (
                          <ActivityIndicator
                            size="small"
                            color={colors.primary[600]}
                          />
                        ) : (
                          <Text className="text-sm font-semibold text-primary-600">
                            Lihat lebih banyak
                          </Text>
                        )}
                      </TouchableOpacity>
                    </View>
                  ) : null}
                </>
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
