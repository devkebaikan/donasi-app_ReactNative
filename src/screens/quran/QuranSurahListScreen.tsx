import React, {useMemo, useState} from 'react';
import {View, Text, FlatList, TouchableOpacity, StyleSheet} from 'react-native';
import {useNavigation, useRoute, type RouteProp} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Icon} from '@/components/ui/Icon';
import {Magnifer, BookBookmark} from '@solar-icons/react-native/Linear';
import {EmptyState} from '@/components/ui/EmptyState';
import {Button} from '@/components/ui/Button';
import {TransparentScrollHeader} from '@/components/shared/TransparentScrollHeader';
import {QuranSurahListItem} from '@/components/shared/QuranSurahListItem';
import {QuranJuzListItem} from '@/components/shared/QuranJuzListItem';
import {QuranSourceFooter} from '@/components/shared/QuranSourceFooter';
import {getJuzList} from '@/services/quranContentService';
import {useQuranSurahList} from '@/hooks/useQuranSurahList';
import type {
  QuranTabNavigationProp,
  QuranTabParamList,
  RootStackNavigationProp,
} from '@/types/navigation';
import type {JuzRange, Surah, SurahMeta} from '@/types/quran';
import {colors, spacing} from '@/theme';

type IndexTab = 'surah' | 'juz';
const INITIAL_RENDER_COUNT = 15;

function QuranSurahListScreen(): React.JSX.Element {
  const navigation = useNavigation<QuranTabNavigationProp>();
  const route = useRoute<RouteProp<QuranTabParamList, 'QuranSurahList'>>();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<IndexTab>(
    route.params?.juz != null ? 'juz' : 'surah',
  );

  const {
    surahs,
    hasActiveFilter,
    isEmpty,
    clearAllFilters,
    getResumeAyah,
  } = useQuranSurahList({
    initialSearch: route.params?.search,
    initialJuz: route.params?.juz,
  });

  const juzList = useMemo(() => getJuzList(), []);

  function getRootNavigation(): RootStackNavigationProp | undefined {
    return navigation.getParent<RootStackNavigationProp>();
  }

  function handlePressSearch(): void {
    getRootNavigation()?.navigate('QuranSearch');
  }

  function handlePressSurah(surah: SurahMeta): void {
    getRootNavigation()?.navigate('QuranReader', {
      surahNumber: surah.number,
      ayahNumber: getResumeAyah(surah.number),
    });
  }

  function handlePressJuz(juz: JuzRange): void {
    getRootNavigation()?.navigate('QuranReader', {
      surahNumber: juz.startSurah,
      ayahNumber: juz.startAyah,
    });
  }

  return (
    <View style={styles.container}>
      <TransparentScrollHeader
        title="Al-Qur'an"
        alwaysSolid
        onBack={() => navigation.navigate('QuranHome')}
        rightSlot={
          <TouchableOpacity
            onPress={handlePressSearch}
            activeOpacity={0.75}
            className="w-10 h-10 rounded-full items-center justify-center"
            accessibilityRole="button"
            accessibilityLabel="Cari surah">
            <Icon icon={Magnifer} size={20} color={colors.neutral[0]} />
          </TouchableOpacity>
        }
      />

      {/* Underline 2-Tab Bar: Surah | Juz */}
      <View
        style={{marginTop: insets.top + 56}}
        className="flex-row bg-[#FFFDF9] border-b border-[#E8DFCC]">
        <TouchableOpacity
          onPress={() => setActiveTab('surah')}
          activeOpacity={0.75}
          className={`flex-1 py-3 items-center border-b-2 ${
            activeTab === 'surah' ? 'border-primary-500' : 'border-transparent'
          }`}>
          <Text
            className={`text-sm ${
              activeTab === 'surah'
                ? 'font-bold text-primary-700'
                : 'font-medium text-slate-500'
            }`}>
            Surah
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActiveTab('juz')}
          activeOpacity={0.75}
          className={`flex-1 py-3 items-center border-b-2 ${
            activeTab === 'juz' ? 'border-primary-500' : 'border-transparent'
          }`}>
          <Text
            className={`text-sm ${
              activeTab === 'juz'
                ? 'font-bold text-primary-700'
                : 'font-medium text-slate-500'
            }`}>
            Juz
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'surah' ? (
        <FlatList<Surah>
          data={surahs}
          keyExtractor={item => String(item.number)}
          initialNumToRender={INITIAL_RENDER_COUNT}
          ListFooterComponent={<QuranSourceFooter />}
          ListEmptyComponent={
            isEmpty ? (
              <View style={styles.empty}>
                <EmptyState
                  icon={BookBookmark}
                  title="Surah tidak ditemukan"
                  description="Coba periksa ejaannya, atau cari dengan nomor surah."
                />
                {hasActiveFilter ? (
                  <Button
                    label="Hapus Filter"
                    variant="ghost"
                    onPress={clearAllFilters}
                  />
                ) : null}
              </View>
            ) : null
          }
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({item}) => (
            <QuranSurahListItem surah={item} onPress={handlePressSurah} />
          )}
        />
      ) : (
        <FlatList<JuzRange>
          data={juzList}
          keyExtractor={item => String(item.juzNumber)}
          initialNumToRender={INITIAL_RENDER_COUNT}
          ListFooterComponent={<QuranSourceFooter />}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({item}) => (
            <QuranJuzListItem juz={item} onPress={handlePressJuz} />
          )}
        />
      )}
    </View>
  );
}

export default QuranSurahListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF8F3',
  },
  list: {
    paddingBottom: spacing['2xl'],
  },
  empty: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    gap: spacing.md,
  },
});
