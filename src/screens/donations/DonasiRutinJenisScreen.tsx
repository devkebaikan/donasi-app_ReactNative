import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  type ImageSourcePropType,
  type NativeSyntheticEvent,
  type NativeScrollEvent,
} from 'react-native';
import {AltArrowRight} from '@solar-icons/react-native/Linear';
import {Icon} from '@/components/ui/Icon';
import {TransparentScrollHeader} from '@/components/shared/TransparentScrollHeader';
import {RutinHeroBanner} from '@/components/shared/RutinHeroBanner';
import {RUTIN_ASSETS} from '@/assets/images/rutin';
import {colors} from '@/theme';
import type {DonasiRutinJenisScreenProps} from '@/types/navigation';

interface OptionItem {
  image: ImageSourcePropType;
  title: string;
  description: string;
  onPress: () => void;
}

export default function DonasiRutinJenisScreen({
  navigation,
}: DonasiRutinJenisScreenProps): React.JSX.Element {
  const [isScrolled, setIsScrolled] = useState(false);

  function handleScroll(e: NativeSyntheticEvent<NativeScrollEvent>): void {
    const offsetY = e.nativeEvent.contentOffset.y;
    const nextScrolled = offsetY > 24;
    if (nextScrolled !== isScrolled) {
      setIsScrolled(nextScrolled);
    }
  }

  const generalItems: OptionItem[] = [
    {
      image: RUTIN_ASSETS.programDipilihkan,
      title: 'Pilih Tujuan Donasi Rutin',
      description:
        'Donasi rutin ke program yang dipilihkan Beramalbersama.com untuk Anda',
      onPress: () =>
        navigation.navigate('DonasiRutinSetup', {intent: 'dipilihkan'}),
    },
    {
      image: RUTIN_ASSETS.pilihSendiri,
      title: 'Pilih Program Sendiri',
      description:
        'Cari program kebaikan yang akan ditambahkan ke dalam donasi rutin',
      onPress: () => navigation.navigate('DonasiRutinProgram'),
    },
  ];

  const categoryItems: OptionItem[] = [
    {
      image: RUTIN_ASSETS.rutinSubuh,
      title: 'Donasi Tiap Subuh',
      description:
        'Awali hari anda dengan keberkahan donasi rutin tiap Subuh',
      onPress: () => navigation.navigate('DonasiRutinSetup', {intent: 'subuh'}),
    },
    {
      image: RUTIN_ASSETS.rutinJumat,
      title: "Donasi Tiap Jum'at",
      description:
        'Jangan sampai ketinggalan keberkahan donasi di hari terbaik',
      onPress: () => navigation.navigate('DonasiRutinSetup', {intent: 'jumat'}),
    },
    {
      image: RUTIN_ASSETS.pilihSendiri,
      title: '30 Hari Temani Bertumbuh',
      description: 'Rutinkan sedekah subuh selama 30 hari penuh kebaikan',
      onPress: () =>
        navigation.navigate('DonasiRutinSetup', {
          intent: '30-hari-temani-bertumbuh',
        }),
    },
    {
      image: RUTIN_ASSETS.pilihSendiri,
      title: '100 Hari Menuju Ramadhan',
      description:
        'Persiapkan hati dan pahala terbaik tiap subuh menyambut Ramadhan',
      onPress: () =>
        navigation.navigate('DonasiRutinSetup', {
          intent: '100-hari-menuju-ramadhan',
        }),
    },
    {
      image: RUTIN_ASSETS.pilihSendiri,
      title: '52 Kirim Hadiah Tiap Jumat Subuh Atas Nama Ortu',
      description:
        'Kirim hadiah pahala jariyah terbaik tiap Jumat subuh untuk orang tua',
      onPress: () =>
        navigation.navigate('DonasiRutinSetup', {
          intent: '52-kirim-hadiah-tiap-jumat-subuh-atas-nama-ortu',
        }),
    },
  ];

  function renderOptionRow(item: OptionItem): React.JSX.Element {
    return (
      <TouchableOpacity
        key={item.title}
        onPress={item.onPress}
        activeOpacity={0.7}
        className="flex-row items-center gap-3 px-4 py-3.5 active:bg-slate-50">
        <View className="w-12 h-12 rounded-full bg-white border border-slate-100 items-center justify-center shrink-0 shadow-2xs overflow-hidden">
          <Image
            source={item.image}
            className="w-8 h-8"
            resizeMode="contain"
          />
        </View>
        <View className="flex-1 min-w-0">
          <Text className="text-sm font-semibold text-slate-900 mb-0.5 leading-snug">
            {item.title}
          </Text>
          <Text className="text-xs text-slate-500 leading-relaxed">
            {item.description}
          </Text>
        </View>
        <Icon icon={AltArrowRight} size={16} color={colors.neutral[300]} />
      </TouchableOpacity>
    );
  }

  return (
    <View className="flex-1 bg-slate-50">
      <TransparentScrollHeader
        title="Pilih tujuan donasi rutin"
        isScrolled={isScrolled}
        onBack={() => navigation.goBack()}
        onShare
        shareUrl="https://beramalbersama.com/donasi-rutin/opsi"
      />

      <ScrollView
        onScroll={handleScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 40}}>
        <View className="mb-5">
          <RutinHeroBanner withOverlayHeader />
        </View>

        <View className="px-3 gap-5">
          <View>
            <Text className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-2.5 ml-1">
              Pilih untuk saya
            </Text>
            <View className="bg-white rounded-xl border border-slate-100 divide-y divide-slate-100 overflow-hidden shadow-sm">
              {generalItems.map(renderOptionRow)}
            </View>
          </View>

          <View>
            <Text className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-2.5 ml-1">
              Kategori pilihan
            </Text>
            <View className="bg-white rounded-xl border border-slate-100 divide-y divide-slate-100 overflow-hidden shadow-sm">
              {categoryItems.map(renderOptionRow)}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
