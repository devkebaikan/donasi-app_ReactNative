import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  type NativeSyntheticEvent,
  type NativeScrollEvent,
} from 'react-native';
import {TransparentScrollHeader} from '@/components/shared/TransparentScrollHeader';
import {RutinProgramStatsHeader} from '@/components/shared/RutinProgramStatsHeader';
import {RutinProgramCard} from '@/components/shared/RutinProgramCard';
import {RutinProgramSkeleton} from '@/components/shared/RutinProgramSkeleton';
import {getRutinPrograms} from '@/services/recurringDonationService';
import type {RutinProgramItem} from '@/types/recurringDonation';
import {colors} from '@/theme';
import type {DonasiRutinProgramScreenProps} from '@/types/navigation';

export default function DonasiRutinProgramScreen({
  navigation,
}: DonasiRutinProgramScreenProps): React.JSX.Element {
  const [isScrolled, setIsScrolled] = useState(false);
  const [programs, setPrograms] = useState<RutinProgramItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isError, setIsError] = useState(false);

  const fetchPrograms = useCallback(async (isRefresh = false) => {
    if (!isRefresh) {
      setIsLoading(true);
    }
    setIsError(false);
    try {
      const res = await getRutinPrograms();
      if (res.success && Array.isArray(res.data)) {
        setPrograms(res.data);
      } else {
        setPrograms([]);
        if (!res.success) {
          setIsError(true);
        }
      }
    } catch {
      setPrograms([]);
      setIsError(true);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchPrograms();
  }, [fetchPrograms]);

  function handleRefresh(): void {
    setIsRefreshing(true);
    fetchPrograms(true);
  }

  function handlePressProgram(item: RutinProgramItem): void {
    navigation.navigate('DonasiRutinSetup', {
      intent: 'program',
      programId: String(item.id),
      programTitle: item.title,
      programImageUrl: item.image,
      nominalAchieved: Number(item.nominal_achieved) || 0,
      totalDonors: Number(item.total_donors) || 0,
    });
  }

  function handleScroll(e: NativeSyntheticEvent<NativeScrollEvent>): void {
    const nextScrolled = e.nativeEvent.contentOffset.y > 24;
    if (nextScrolled !== isScrolled) {
      setIsScrolled(nextScrolled);
    }
  }

  return (
    <View className="flex-1 bg-slate-50">
      <TransparentScrollHeader
        title="Pilih program donasi rutin"
        isScrolled={isScrolled}
        onBack={() => navigation.goBack()}
        onShare
        shareUrl="https://beramalbersama.com/donasi-rutin/program"
      />

      <FlatList
        data={programs}
        keyExtractor={(item, index) => `${item.id || 'program'}-${index}`}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{paddingBottom: 40}}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            colors={[colors.primary[500]]}
          />
        }
        ListHeaderComponent={
          <RutinProgramStatsHeader
            totalPrograms={programs.length}
            isLoading={isLoading}
            withOverlayHeader
          />
        }
        renderItem={({item}) => (
          <RutinProgramCard item={item} onPress={handlePressProgram} />
        )}
        ListEmptyComponent={
          isLoading ? (
            <RutinProgramSkeleton />
          ) : isError ? (
            <View className="py-12 items-center justify-center px-4">
              <Text className="text-sm font-semibold text-slate-700 mb-1">
                Gagal memuat program rutin
              </Text>
              <Text className="text-xs text-slate-400 mb-4 text-center">
                Periksa koneksi Anda dan coba lagi
              </Text>
              <TouchableOpacity
                onPress={() => fetchPrograms()}
                className="px-4 py-2 border border-primary-500 rounded-xl">
                <Text className="text-xs font-bold text-primary-600">
                  Coba Lagi
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View className="py-12 items-center justify-center px-4">
              <Text className="text-sm font-semibold text-slate-600">
                Belum ada program rutin tersedia
              </Text>
            </View>
          )
        }
      />
    </View>
  );
}
