import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {AltArrowRight} from '@solar-icons/react-native/Linear';
import {Icon} from '@/components/ui/Icon';
import {getSurahByNumber} from '@/services/quranContentService';
import {toArabicNumber} from '@/utils/arabicNumber';
import {colors, spacing, fontSize, fontWeight} from '@/theme';
import type {JuzRange} from '@/types/quran';

interface QuranJuzListItemProps {
  juz: JuzRange;
  onPress: (juz: JuzRange) => void;
}

export function QuranJuzListItem({
  juz,
  onPress,
}: QuranJuzListItemProps): React.JSX.Element {
  const startSurah = getSurahByNumber(juz.startSurah);
  const endSurah = getSurahByNumber(juz.endSurah);

  return (
    <TouchableOpacity
      style={styles.row}
      onPress={() => onPress(juz)}
      activeOpacity={0.75}
      accessibilityRole="button"
      accessibilityLabel={`Juz ${juz.juzNumber}`}>
      <View style={styles.starWrapper}>
        <View style={styles.starSquare} />
        <View style={[styles.starSquare, styles.starRotated]} />
        <Text style={styles.number}>{toArabicNumber(juz.juzNumber)}</Text>
      </View>

      <View style={styles.texts}>
        <Text style={styles.name}>Juz {juz.juzNumber}</Text>
        <Text style={styles.meta} numberOfLines={1}>
          {startSurah?.nameLatin ?? `Surah ${juz.startSurah}`} : {juz.startAyah}{' '}
          — {endSurah?.nameLatin ?? `Surah ${juz.endSurah}`} : {juz.endAyah} ·{' '}
          {juz.totalAyah} Ayat
        </Text>
      </View>

      <Icon icon={AltArrowRight} size={16} color={colors.neutral[400]} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: '#FFFDF9',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E8DFCC',
  },
  starWrapper: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  starSquare: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderRadius: 4,
    backgroundColor: '#F5EFE2',
    borderWidth: 1,
    borderColor: '#DFCCA6',
  },
  starRotated: {
    transform: [{rotate: '45deg'}],
  },
  number: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    color: '#7A6541',
    zIndex: 1,
  },
  texts: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.semiBold,
    color: colors.neutral[900],
  },
  meta: {
    fontSize: fontSize.xs,
    color: colors.neutral[500],
  },
});
