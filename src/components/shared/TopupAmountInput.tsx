import React, {useRef} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';
import {colors, spacing, radius, fontSize, fontWeight} from '@/theme';

export interface TopupAmountPreset {
  amount: number;
  label: string;
}

interface TopupAmountInputProps {
  amount: number;
  selectedPreset: number | null;
  presets: TopupAmountPreset[];
  error?: string | null;
  accessibilityLabel?: string;
  onSelectPreset: (amount: number) => void;
  onChangeAmount: (rawDigits: string) => void;
}

interface AnimatedPresetChipProps {
  preset: TopupAmountPreset;
  isSelected: boolean;
  onPress: (amount: number) => void;
}

function AnimatedPresetChip({
  preset,
  isSelected,
  onPress,
}: AnimatedPresetChipProps): React.JSX.Element {
  const scale = useRef(new Animated.Value(1)).current;

  function handlePress(): void {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 0.95,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 6,
        tension: 120,
        useNativeDriver: true,
      }),
    ]).start();
    onPress(preset.amount);
  }

  return (
    <Animated.View style={[styles.presetWrapper, {transform: [{scale}]}]}>
      <TouchableOpacity
        style={[styles.presetItem, isSelected && styles.presetItemSelected]}
        onPress={handlePress}
        activeOpacity={0.85}
        accessibilityRole="button"
        accessibilityLabel={preset.label}
        accessibilityState={{selected: isSelected}}>
        <Text
          style={[styles.presetLabel, isSelected && styles.presetLabelSelected]}>
          {preset.label}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

function formatAmountDisplay(amount: number): string {
  if (!amount) {
    return '';
  }
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function TopupAmountInput({
  amount,
  selectedPreset,
  presets,
  error = null,
  accessibilityLabel = 'Input nominal saldo',
  onSelectPreset,
  onChangeAmount,
}: TopupAmountInputProps): React.JSX.Element {
  function handleChangeText(value: string): void {
    onChangeAmount(value.replace(/\D/g, ''));
  }

  return (
    <View style={styles.container}>
      <View style={[styles.inputWrapper, error && styles.inputError]}>
        <Text style={styles.prefix}>Rp</Text>
        <TextInput
          style={styles.input}
          value={formatAmountDisplay(amount)}
          onChangeText={handleChangeText}
          keyboardType="number-pad"
          placeholder="0"
          placeholderTextColor={colors.neutral[400]}
          accessibilityLabel={accessibilityLabel}
        />
      </View>
      {error ? (
        <Text style={styles.errorText} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : null}

      <View style={styles.presetGrid}>
        {presets.map(preset => (
          <AnimatedPresetChip
            key={preset.amount}
            preset={preset}
            isSelected={selectedPreset === preset.amount}
            onPress={onSelectPreset}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderWidth: 1,
    backgroundColor: colors.neutral[0],
    borderColor: colors.neutral[200],
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    gap: spacing.xs,
  },
  inputError: {
    borderColor: colors.semantic.error,
  },
  prefix: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.medium,
    color: colors.neutral[500],
  },
  input: {
    flex: 1,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semiBold,
    color: colors.neutral[900],
    padding: 0,
  },
  errorText: {
    fontSize: fontSize.sm,
    color: colors.semantic.error,
  },
  presetGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  presetWrapper: {
    flexBasis: '31%',
    flexGrow: 1,
  },
  presetItem: {
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.neutral[200],
    backgroundColor: colors.neutral[0],
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
  },
  presetItemSelected: {
    borderColor: colors.primary[500],
    backgroundColor: colors.primary[500],
  },
  presetLabel: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: colors.neutral[900],
  },
  presetLabelSelected: {
    color: colors.neutral[0],
    fontWeight: fontWeight.semiBold,
  },
});
