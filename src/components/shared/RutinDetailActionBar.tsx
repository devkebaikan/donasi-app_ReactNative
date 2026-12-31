import React from 'react';
import {Text, TouchableOpacity} from 'react-native';
import {
  ClockCircle,
  CheckCircle,
  StopCircle,
} from '@solar-icons/react-native/Linear';
import {Icon} from '@/components/ui/Icon';
import {colors} from '@/theme';

interface RutinDetailActionBarProps {
  isPending: boolean;
  hasInvoicing: boolean;
  isActive: boolean;
  onPressPayNow: () => void;
  onPressChooseAnother: () => void;
  onPressStop: () => void;
}

export function RutinDetailActionBar({
  isPending,
  hasInvoicing,
  isActive,
  onPressPayNow,
  onPressChooseAnother,
  onPressStop,
}: RutinDetailActionBarProps): React.JSX.Element | null {
  if (isPending) {
    return (
      <TouchableOpacity
        onPress={onPressPayNow}
        activeOpacity={0.85}
        className="w-full flex-row items-center justify-center gap-2 bg-orange-500 active:bg-orange-600 py-4 rounded-2xl shadow-md">
        <Icon icon={ClockCircle} size={18} color={colors.neutral[0]} />
        <Text className="text-sm font-bold text-white">Bayar Sekarang</Text>
      </TouchableOpacity>
    );
  }

  if (hasInvoicing || !isActive) {
    return (
      <TouchableOpacity
        onPress={onPressChooseAnother}
        activeOpacity={0.85}
        className="w-full flex-row items-center justify-center gap-2 bg-primary-500 active:bg-primary-600 py-4 rounded-2xl shadow-md">
        <Icon icon={CheckCircle} size={18} color={colors.neutral[0]} />
        <Text className="text-sm font-bold text-white">
          Pilih Donasi Rutin Lainnya
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPressStop}
      activeOpacity={0.85}
      className="w-full flex-row items-center justify-center gap-2 bg-rose-500 active:bg-rose-600 py-4 rounded-2xl shadow-md">
      <Icon icon={StopCircle} size={18} color={colors.neutral[0]} />
      <Text className="text-sm font-bold text-white">
        Hentikan Donasi Rutin
      </Text>
    </TouchableOpacity>
  );
}
