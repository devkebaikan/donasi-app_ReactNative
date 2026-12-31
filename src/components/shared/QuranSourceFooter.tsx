import React from 'react';
import {View, Text} from 'react-native';
import {Book2} from '@solar-icons/react-native/Linear';
import {Icon} from '@/components/ui/Icon';
import {EQURAN_SOURCE_LABEL} from '@/types/quran';
import {colors} from '@/theme';

interface QuranSourceFooterProps {
  compact?: boolean;
}

export function QuranSourceFooter({
  compact = false,
}: QuranSourceFooterProps): React.JSX.Element {
  return (
    <View
      className={`items-center justify-center ${
        compact ? 'py-2.5 px-3' : 'py-5 px-4'
      }`}>
      <View className="flex-row items-center gap-1.5 bg-[#F5EFE2] border border-[#E5D7BC] px-3.5 py-1.5 rounded-full">
        <Icon icon={Book2} size={13} color={colors.primary[600]} />
        <Text className="text-[11px] font-medium text-[#6B5B3E]">
          {EQURAN_SOURCE_LABEL}
        </Text>
      </View>
    </View>
  );
}
