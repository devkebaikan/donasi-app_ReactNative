import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {colors, mushaf, spacing, radius, fontSize, fontWeight} from '@/theme';
import type {QuranProgressTab} from '@/types/navigation';

interface TabOption {
  value: QuranProgressTab;
  label: string;
}

const TAB_OPTIONS: TabOption[] = [
  {value: 'surah', label: 'Surah'},
  {value: 'juz', label: 'Juz'},
  {value: 'saved', label: 'Disimpan'},
  {value: 'schedule', label: 'Jadwal'},
];

interface QuranProgressTabBarProps {
  activeTab: QuranProgressTab;
  onChange: (tab: QuranProgressTab) => void;
}

export function QuranProgressTabBar({
  activeTab,
  onChange,
}: QuranProgressTabBarProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      {TAB_OPTIONS.map(option => {
        const isActive = option.value === activeTab;
        return (
          <TouchableOpacity
            key={option.value}
            style={[styles.tab, isActive && styles.tabActive]}
            onPress={() => onChange(option.value)}
            accessibilityRole="tab"
            accessibilityLabel={option.label}
            accessibilityState={{selected: isActive}}>
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: spacing.lg,
    backgroundColor: mushaf.goldSoft,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: mushaf.divider,
    padding: spacing.xs,
    gap: spacing.xs,
  },
  tab: {
    flex: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
  },
  tabActive: {
    backgroundColor: colors.primary[500],
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: mushaf.goldText,
  },
  labelActive: {
    color: colors.neutral[0],
    fontWeight: fontWeight.semiBold,
  },
});
