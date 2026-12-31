import React from 'react';
import {View, Text, Image, type ImageSourcePropType} from 'react-native';
import {RUTIN_ASSETS} from '@/assets/images/rutin';
import {formatCurrency} from '@/utils/formatCurrency';
import type {RecurringIntentConfig} from '@/types/recurringDonation';

interface RutinSetupProgramHeaderProps {
  intentConfig: RecurringIntentConfig | null;
  programTitle: string;
  programImageUrl?: string;
  nominalAchieved?: number;
  totalDonors?: number;
}

function getIntentIcon(config: RecurringIntentConfig): ImageSourcePropType {
  switch (config.bannerKey) {
    case 'subuh':
      return RUTIN_ASSETS.rutinSubuh;
    case 'jumat':
      return RUTIN_ASSETS.rutinJumat;
    case 'dipilihkan':
      return RUTIN_ASSETS.programDipilihkan;
    default:
      return RUTIN_ASSETS.pilihSendiri;
  }
}

export function RutinSetupProgramHeader({
  intentConfig,
  programTitle,
  programImageUrl,
  nominalAchieved = 0,
  totalDonors = 0,
}: RutinSetupProgramHeaderProps): React.JSX.Element {
  if (intentConfig) {
    return (
      <View className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-4 flex-row items-center gap-3">
        <View className="w-12 h-12 rounded-full bg-primary-50 items-center justify-center shrink-0 overflow-hidden">
          <Image
            source={getIntentIcon(intentConfig)}
            className="w-8 h-8"
            resizeMode="contain"
          />
        </View>
        <View className="flex-1 min-w-0">
          <Text className="text-sm font-semibold text-slate-900 mb-0.5">
            {intentConfig.title}
          </Text>
          <Text className="text-xs text-slate-500 leading-relaxed">
            {intentConfig.description}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View className="bg-white rounded-2xl border border-slate-100 shadow-2xs overflow-hidden">
      {programImageUrl ? (
        <Image
          source={{uri: programImageUrl}}
          className="w-full h-44 bg-slate-100"
          resizeMode="cover"
        />
      ) : null}
      <View className="p-4">
        <Text className="text-sm font-semibold text-slate-900 leading-snug mb-3">
          {programTitle || 'Program Donasi Rutin'}
        </Text>
        <View className="flex-row items-stretch border-t border-slate-100 pt-3">
          <View className="flex-1 items-center py-1 px-2">
            <Text className="text-[11px] text-slate-400 mb-0.5">
              Donasi Terkumpul
            </Text>
            <Text className="text-sm font-semibold text-primary-600">
              {formatCurrency(nominalAchieved)}
            </Text>
          </View>
          <View className="w-px bg-slate-200" />
          <View className="flex-1 items-center py-1 px-2">
            <Text className="text-[11px] text-slate-400 mb-0.5">
              Orang Bergabung
            </Text>
            <Text className="text-sm font-semibold text-primary-600">
              {totalDonors}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
