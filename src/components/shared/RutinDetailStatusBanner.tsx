import React from 'react';
import {View, Text, Image, type ImageSourcePropType} from 'react-native';
import {RUTIN_ASSETS} from '@/assets/images/rutin';

export type RutinBannerType = 'sukses' | 'pending' | 'gagal' | 'berhenti';

interface BannerConfig {
  title: string;
  image: ImageSourcePropType;
  statusText: string;
  statusColor: string;
  headerBg: string;
}

const BANNER_CONFIG: Record<RutinBannerType, BannerConfig> = {
  sukses: {
    title: 'Pembayaran Donasi Rutin Sukses',
    image: RUTIN_ASSETS.ilustrasiSukses,
    statusText: 'Berhasil Dilakukan',
    statusColor: 'text-primary-600',
    headerBg: 'bg-primary-500',
  },
  pending: {
    title: 'Menunggu Pembayaran',
    image: RUTIN_ASSETS.ilustrasiPending,
    statusText: 'Sedang Diproses',
    statusColor: 'text-amber-500',
    headerBg: 'bg-amber-400',
  },
  gagal: {
    title: 'Pembayaran Donasi Rutin Gagal',
    image: RUTIN_ASSETS.ilustrasiGagal,
    statusText: 'Gagal Dilakukan',
    statusColor: 'text-rose-500',
    headerBg: 'bg-rose-500',
  },
  berhenti: {
    title: 'Donasi Rutin Dihentikan',
    image: RUTIN_ASSETS.ilustrasiGagal,
    statusText: 'Sudah Dihentikan',
    statusColor: 'text-rose-500',
    headerBg: 'bg-rose-500',
  },
};

interface RutinDetailStatusBannerProps {
  bannerType: RutinBannerType;
  programTitle: string;
}

export function RutinDetailStatusBanner({
  bannerType,
  programTitle,
}: RutinDetailStatusBannerProps): React.JSX.Element {
  const banner = BANNER_CONFIG[bannerType];
  const prefixText =
    bannerType === 'berhenti'
      ? 'Penjadwalan donasi rutin untuk program '
      : 'Pembayaran dan penjadwalan donasi rutin untuk program ';

  return (
    <View className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-xs">
      <View className={`px-4 py-3 ${banner.headerBg}`}>
        <Text className="text-white text-sm font-semibold text-center leading-snug">
          {banner.title}
        </Text>
      </View>

      <View className="px-5 py-6 items-center">
        <Image
          source={banner.image}
          className="w-44 h-44 mb-4"
          resizeMode="contain"
        />
        <Text className="text-sm text-slate-600 leading-relaxed text-center">
          {prefixText}
          <Text className="font-bold text-slate-800">{programTitle}</Text>{' '}
          <Text className={`font-semibold ${banner.statusColor}`}>
            {banner.statusText}
          </Text>
        </Text>
      </View>
    </View>
  );
}
