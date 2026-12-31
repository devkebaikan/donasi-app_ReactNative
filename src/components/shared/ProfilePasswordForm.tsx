import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity} from 'react-native';
import {Eye, EyeClosed} from '@solar-icons/react-native/Linear';
import {Icon} from '@/components/ui/Icon';
import {Button} from '@/components/ui/Button';
import {colors} from '@/theme';

interface ProfilePasswordFormProps {
  password: string;
  passwordConfirmation: string;
  error: string | null;
  isSaving: boolean;
  onChangePassword: (value: string) => void;
  onChangePasswordConfirmation: (value: string) => void;
  onSubmit: () => void;
}

export function ProfilePasswordForm({
  password,
  passwordConfirmation,
  error,
  isSaving,
  onChangePassword,
  onChangePasswordConfirmation,
  onSubmit,
}: ProfilePasswordFormProps): React.JSX.Element {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <View className="gap-3">
      <Text className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
        Ubah Password
      </Text>

      <View className="bg-white rounded-2xl border border-slate-100 shadow-xs p-4 gap-3.5">
        <View className="gap-1.5">
          <Text className="text-xs font-medium text-slate-500">
            Password Baru
          </Text>
          <View className="flex-row items-center h-11 px-3.5 rounded-xl border border-slate-200 bg-white">
            <TextInput
              value={password}
              onChangeText={onChangePassword}
              placeholder="Masukkan password baru"
              placeholderTextColor={colors.neutral[400]}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              className="flex-1 text-sm text-slate-900 p-0"
            />
            <TouchableOpacity
              onPress={() => setShowPassword(v => !v)}
              hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}
              accessibilityRole="button"
              accessibilityLabel="Tampilkan atau sembunyikan password">
              <Icon
                icon={showPassword ?  Eye :EyeClosed }
                size={20}
                color={colors.neutral[400]}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View className="gap-1.5">
          <Text className="text-xs font-medium text-slate-500">
            Konfirmasi Password
          </Text>
          <View className="flex-row items-center h-11 px-3.5 rounded-xl border border-slate-200 bg-white">
            <TextInput
              value={passwordConfirmation}
              onChangeText={onChangePasswordConfirmation}
              placeholder="Ulangi password baru"
              placeholderTextColor={colors.neutral[400]}
              secureTextEntry={!showConfirm}
              autoCapitalize="none"
              className="flex-1 text-sm text-slate-900 p-0"
            />
            <TouchableOpacity
              onPress={() => setShowConfirm(v => !v)}
              hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}
              accessibilityRole="button"
              accessibilityLabel="Tampilkan atau sembunyikan konfirmasi password">
              <Icon
                icon={showConfirm ?  Eye :EyeClosed }
                size={20}
                color={colors.neutral[400]}
              />
            </TouchableOpacity>
          </View>
        </View>

        {error ? (
          <Text className="text-xs text-rose-500 font-medium">{error}</Text>
        ) : null}
      </View>

      <Button
        label={isSaving ? 'Memproses...' : 'Ubah Password'}
        onPress={onSubmit}
        isLoading={isSaving}
        isDisabled={isSaving}
        size="lg"
      />
    </View>
  );
}
