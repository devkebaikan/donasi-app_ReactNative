import React from 'react';
import {View, Text, Pressable, TouchableOpacity, StyleSheet} from 'react-native';
import type {AccessibilityActionEvent} from 'react-native';
import {MenuDots} from '@solar-icons/react-native/Linear';
import {Icon} from '@/components/ui/Icon';
import {ARABIC_FONT_SCALE} from '@/stores/quranSettingStore';
import {toArabicNumber} from '@/utils/arabicNumber';
import {colors, fontFamily, spacing, fontSize, fontWeight} from '@/theme';
import type {ArabicFontSize, Ayah} from '@/types/quran';

function ayahMarker(ayahNumber: number): string {
  return `﴿${toArabicNumber(ayahNumber)}﴾`;
}

const ACTION_ACCESSIBILITY_LABEL = 'Buka pilihan ayat';

interface QuranAyahItemProps {
  ayah: Ayah;
  surahName: string;
  isActive: boolean;
  onPress: (ayah: Ayah) => void;
  arabicFontSize: ArabicFontSize;
  showLatin: boolean;
  showTranslation: boolean;
  onPressActions: (ayah: Ayah) => void;
}

function QuranAyahItemComponent({
  ayah,
  surahName,
  isActive,
  onPress,
  arabicFontSize,
  showLatin,
  showTranslation,
  onPressActions,
}: QuranAyahItemProps): React.JSX.Element {
  const arabicScale = ARABIC_FONT_SCALE[arabicFontSize];

  function handleAccessibilityAction(event: AccessibilityActionEvent): void {
    if (event.nativeEvent.actionName === 'longpress') {
      onPressActions(ayah);
    }
  }

  return (
    <Pressable
      style={[styles.card, isActive && styles.cardActive]}
      onPress={() => onPress(ayah)}
      onLongPress={() => onPressActions(ayah)}
      delayLongPress={300}
      accessibilityRole="button"
      accessibilityLabel={`${surahName} ayat ${ayah.ayahNumber}${
        isActive ? ', sedang diputar' : ''
      }`}
      accessibilityHint="Ketuk untuk memutar ayat ini. Tahan untuk membuka pilihan bagikan, tafsir, dan salin"
      accessibilityActions={[
        {name: 'longpress', label: ACTION_ACCESSIBILITY_LABEL},
      ]}
      onAccessibilityAction={handleAccessibilityAction}>
      {({pressed}) => (
        <View style={pressed ? styles.pressed : undefined}>
          {/* Top Bar: Gold Ayah Number + More (...) */}
          <View style={styles.cardHeader}>
            <View style={styles.ayahBadge}>
              <Text style={styles.ayahBadgeText}>{ayah.ayahNumber}</Text>
            </View>
            <TouchableOpacity
              onPress={() => onPressActions(ayah)}
              hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}
              accessibilityRole="button"
              accessibilityLabel={`Pilihan ayat ${ayah.ayahNumber}`}>
              <Icon icon={MenuDots} size={18} color={colors.neutral[400]} />
            </TouchableOpacity>
          </View>

          <Text
            style={[
              styles.arabic,
              {
                fontSize: arabicScale.fontSize,
                lineHeight: arabicScale.lineHeight,
              },
            ]}>
            {ayah.arabic} {ayahMarker(ayah.ayahNumber)}
          </Text>

          {showLatin ? <Text style={styles.latin}>{ayah.latin}</Text> : null}

          {showTranslation ? (
            <Text style={styles.translation}>{ayah.translation}</Text>
          ) : null}
        </View>
      )}
    </Pressable>
  );
}

export const QuranAyahItem = React.memo(QuranAyahItemComponent);

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.lg,
    marginVertical: 6,
    padding: spacing.lg,
    borderRadius: 16,
    backgroundColor: '#FFFDF9',
    borderWidth: 1,
    borderColor: '#E8DFCC',
  },
  cardActive: {
    backgroundColor: '#EBF9F8',
    borderColor: colors.primary[500],
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  ayahBadge: {
    minWidth: 26,
    height: 26,
    paddingHorizontal: 6,
    borderRadius: 13,
    backgroundColor: '#F5EFE2',
    borderWidth: 1,
    borderColor: '#DFCCA6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ayahBadgeText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    color: '#9A7230',
  },
  pressed: {
    opacity: 0.7,
  },
  arabic: {
    fontFamily: fontFamily.arabic,
    color: colors.neutral[900],
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: spacing.md,
  },
  latin: {
    fontSize: fontSize.sm,
    fontStyle: 'italic',
    fontWeight: fontWeight.semiBold,
    color: colors.primary[700],
    lineHeight: fontSize.sm * 1.6,
    marginBottom: spacing.xs,
  },
  translation: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.regular,
    color: colors.neutral[800],
    lineHeight: fontSize.md * 1.6,
  },
});
