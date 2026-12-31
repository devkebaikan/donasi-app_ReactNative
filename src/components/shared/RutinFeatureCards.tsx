import React from 'react';
import {View, Text, Image, type ImageSourcePropType} from 'react-native';
import {RUTIN_ASSETS} from '@/assets/images/rutin';

interface FeatureItem {
  image: ImageSourcePropType;
  title: string;
  caption: string;
  bg: string;
}

const FEATURES: FeatureItem[] = [
  {
    image: RUTIN_ASSETS.aturJadwal,
    title: 'Atur Jadwal',
    caption: 'Fleksibel',
    bg: 'bg-blue-50',
  },
  {
    image: RUTIN_ASSETS.autoDebit,
    title: 'Auto Debit',
    caption: 'Mudah',
    bg: 'bg-emerald-50',
  },
  {
    image: RUTIN_ASSETS.pahalaRutin,
    title: 'Pahala Rutin',
    caption: 'Berkah',
    bg: 'bg-rose-50',
  },
];

export function RutinFeatureCards(): React.JSX.Element {
  return (
    <View className="px-4 -mt-6 relative z-20 mb-4">
      <View className="bg-white rounded-2xl shadow-sm p-4 border border-slate-100">
        <View className="flex-row justify-between">
          {FEATURES.map(feature => (
            <View key={feature.title} className="flex-1 items-center px-1">
              <View
                className={`w-12 h-12 rounded-xl items-center justify-center mb-2 shadow-2xs overflow-hidden ${feature.bg}`}>
                <Image
                  source={feature.image}
                  className="w-12 h-12"
                  resizeMode="contain"
                />
              </View>
              <Text className="text-xs font-semibold text-slate-700 text-center leading-tight">
                {feature.title}
              </Text>
              <Text className="text-[11px] text-slate-400 mt-0.5">
                {feature.caption}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
