import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  LayoutAnimation,
} from 'react-native';
import {Lock} from '@solar-icons/react-native/Linear';
import {Icon} from '@/components/ui/Icon';
import {colors} from '@/theme';

const COMMITMENT_PRESETS = [3, 7, 14, 30];

interface RutinCommitmentSectionProps {
  commitment: number;
  isLocked: boolean;
  error: string | null;
  onChange: (value: number) => void;
}

export function RutinCommitmentSection({
  commitment,
  isLocked,
  error,
  onChange,
}: RutinCommitmentSectionProps): React.JSX.Element {
  const [showCustom, setShowCustom] = useState(
    !isLocked && !COMMITMENT_PRESETS.includes(commitment),
  );

  return (
    <View className="bg-white rounded-2xl border border-slate-100 p-4 gap-3 shadow-2xs">
      <View className="flex-row items-center justify-between">
        <Text className="text-sm font-semibold text-slate-900">
          Durasi Komitmen
        </Text>
        {isLocked ? (
          <View className="flex-row items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-full">
            <Icon icon={Lock} size={11} color={colors.neutral[500]} />
            <Text className="text-[10px] font-medium text-slate-500">
              {commitment} Kali
            </Text>
          </View>
        ) : null}
      </View>

      {isLocked ? (
        <View className="bg-primary-50 border border-primary-200 rounded-xl px-3.5 py-2.5">
          <Text className="text-xs font-semibold text-primary-700">
            Komitmen otomatis selama {commitment} kali periode
          </Text>
        </View>
      ) : (
        <>
          <View className="flex-row flex-wrap gap-2">
            {COMMITMENT_PRESETS.map(val => {
              const isSelected = !showCustom && commitment === val;
              return (
                <TouchableOpacity
                  key={val}
                  onPress={() => {
                    LayoutAnimation.configureNext(
                      LayoutAnimation.Presets.easeInEaseOut,
                    );
                    setShowCustom(false);
                    onChange(val);
                  }}
                  className={`px-3.5 py-2 rounded-xl border ${
                    isSelected
                      ? 'bg-primary-500 border-primary-500'
                      : 'bg-white border-slate-200'
                  }`}>
                  <Text
                    className={`text-xs font-semibold ${
                      isSelected ? 'text-white' : 'text-slate-600'
                    }`}>
                    {val} Kali
                  </Text>
                </TouchableOpacity>
              );
            })}
            <TouchableOpacity
              onPress={() => {
                LayoutAnimation.configureNext(
                  LayoutAnimation.Presets.easeInEaseOut,
                );
                setShowCustom(true);
              }}
              className={`px-3.5 py-2 rounded-xl border ${
                showCustom
                  ? 'bg-primary-500 border-primary-500'
                  : 'bg-white border-slate-200'
              }`}>
              <Text
                className={`text-xs font-semibold ${
                  showCustom ? 'text-white' : 'text-slate-600'
                }`}>
                Lainnya
              </Text>
            </TouchableOpacity>
          </View>

          {showCustom ? (
            <View className="flex-row items-center gap-2">
              <TextInput
                value={commitment > 0 ? String(commitment) : ''}
                onChangeText={val => {
                  const digits = val.replace(/\D/g, '');
                  onChange(digits ? parseInt(digits, 10) : 0);
                }}
                keyboardType="number-pad"
                placeholder="Masukkan jumlah kali"
                placeholderTextColor={colors.neutral[400]}
                className="flex-1 h-11 px-3 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white"
              />
              <Text className="text-xs font-medium text-slate-500">Kali</Text>
            </View>
          ) : null}
        </>
      )}

      {error ? (
        <Text className="text-xs text-rose-500 font-medium">{error}</Text>
      ) : null}
    </View>
  );
}
