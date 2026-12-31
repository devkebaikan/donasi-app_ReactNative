import React from 'react';
import {View, Text, TouchableOpacity, Modal, ActivityIndicator} from 'react-native';
import {DangerCircle} from '@solar-icons/react-native/Linear';
import {Icon} from '@/components/ui/Icon';
import {colors} from '@/theme';

interface RutinStopConfirmModalProps {
  visible: boolean;
  isStopping: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function RutinStopConfirmModal({
  visible,
  isStopping,
  onCancel,
  onConfirm,
}: RutinStopConfirmModalProps): React.JSX.Element {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}>
      <View className="flex-1 bg-black/40 items-center justify-center p-6">
        <View className="bg-white rounded-3xl p-6 w-full max-w-sm items-center shadow-xl">
          <View className="w-14 h-14 bg-rose-50 rounded-full items-center justify-center mb-3">
            <Icon icon={DangerCircle} size={30} color={colors.semantic.error} />
          </View>

          <Text className="text-base font-bold text-slate-900 mb-1">
            Hentikan Donasi Rutin
          </Text>
          <Text className="text-xs text-slate-500 text-center leading-relaxed mb-6">
            Apakah kamu yakin ingin menghentikan donasi rutin ini?
          </Text>

          <View className="flex-row gap-3 w-full">
            <TouchableOpacity
              onPress={onCancel}
              disabled={isStopping}
              className="flex-1 border border-slate-200 py-3 rounded-xl items-center justify-center">
              <Text className="text-xs font-semibold text-slate-600">
                Batal
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onConfirm}
              disabled={isStopping}
              className="flex-1 bg-rose-500 active:bg-rose-600 py-3 rounded-xl items-center justify-center shadow-sm">
              {isStopping ? (
                <ActivityIndicator size="small" color={colors.neutral[0]} />
              ) : (
                <Text className="text-xs font-bold text-white">
                  Ya, Hentikan
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
