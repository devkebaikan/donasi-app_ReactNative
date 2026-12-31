import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {toArabicNumber} from '@/utils/arabicNumber';
import {colors, fontFamily, spacing, fontSize, fontWeight} from '@/theme';
import type {SurahMeta} from '@/types/quran';

const REVELATION_LABEL: Record<string, string> = {
  MAKKIYAH: 'Makki',
  MADANIYAH: 'Madani',
};

interface QuranSurahListItemProps {
  surah: SurahMeta;
  onPress: (surah: SurahMeta) => void;
}

export function QuranSurahListItem({
  surah,
  onPress,
}: QuranSurahListItemProps): React.JSX.Element {
  const revelation = REVELATION_LABEL[surah.revelation] ?? surah.revelation;

  return (
    <TouchableOpacity
      style={styles.row}
      onPress={() => onPress(surah)}
      activeOpacity={0.75}
      accessibilityRole="button"
      accessibilityLabel={`Surah ${surah.nameLatin}, ${surah.totalAyah} ayat, ${revelation}`}>
      {/* 8-pointed Rub el Hizb star badge */}
      <View style={styles.starWrapper}>
        <View style={styles.starSquare} />
        <View style={[styles.starSquare, styles.starRotated]} />
        <Text style={styles.number}>{toArabicNumber(surah.number)}</Text>
      </View>

      <View style={styles.texts}>
        <Text style={styles.name} numberOfLines={1}>
          {surah.nameLatin}{' '}
          <Text style={styles.meaning}>({surah.meaning})</Text>
        </Text>
        <Text style={styles.meta} numberOfLines={1}>
          {revelation} • {surah.totalAyah} Ayat
        </Text>
      </View>

      <Text style={styles.arabic} numberOfLines={1}>
        {surah.nameArabic}
      </Text>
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
  meaning: {
    fontWeight: fontWeight.regular,
    color: colors.neutral[500],
    fontSize: fontSize.sm,
  },
  meta: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.regular,
    color: colors.neutral[500],
  },
  arabic: {
    fontFamily: fontFamily.arabic,
    fontSize: fontSize.xl,
    color: colors.primary[700],
    writingDirection: 'rtl',
  },
});
