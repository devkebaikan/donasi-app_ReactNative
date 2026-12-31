import React from 'react';
import {View, Text, TextInput} from 'react-native';
import {Button} from '@/components/ui/Button';
import {colors} from '@/theme';

interface ProfilePersonalFormProps {
  name: string;
  phone: string;
  email: string;
  reffCode: string;
  isSaving: boolean;
  onChangeName: (value: string) => void;
  onChangePhone: (value: string) => void;
  onChangeEmail: (value: string) => void;
  onChangeReffCode: (value: string) => void;
  onSubmit: () => void;
}

export function ProfilePersonalForm({
  name,
  phone,
  email,
  reffCode,
  isSaving,
  onChangeName,
  onChangePhone,
  onChangeEmail,
  onChangeReffCode,
  onSubmit,
}: ProfilePersonalFormProps): React.JSX.Element {
  return (
    <View className="gap-3">
      <Text className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
        Data Pribadi
      </Text>

      <View className="bg-white rounded-2xl border border-slate-100 shadow-xs p-4 gap-3.5">
        <View className="gap-1.5">
          <Text className="text-xs font-medium text-slate-500">
            Nama Pengguna
          </Text>
          <TextInput
            value={name}
            onChangeText={onChangeName}
            placeholder="Nama lengkap"
            placeholderTextColor={colors.neutral[400]}
            className="h-11 px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white"
          />
        </View>

        <View className="gap-1.5">
          <Text className="text-xs font-medium text-slate-500">
            Nomor WhatsApp
          </Text>
          <TextInput
            value={phone}
            onChangeText={onChangePhone}
            placeholder="08xxxxxxxxxx"
            placeholderTextColor={colors.neutral[400]}
            keyboardType="phone-pad"
            className="h-11 px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white"
          />
        </View>

        <View className="gap-1.5">
          <Text className="text-xs font-medium text-slate-500">Email</Text>
          <TextInput
            value={email}
            onChangeText={onChangeEmail}
            placeholder="email@domain.com"
            placeholderTextColor={colors.neutral[400]}
            keyboardType="email-address"
            autoCapitalize="none"
            className="h-11 px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white"
          />
        </View>

        <View className="gap-1.5">
          <Text className="text-xs font-medium text-slate-500">
            Kode Referral
          </Text>
          <TextInput
            value={reffCode}
            onChangeText={onChangeReffCode}
            placeholder="Kode referral"
            placeholderTextColor={colors.neutral[400]}
            autoCapitalize="none"
            className="h-11 px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white"
          />
        </View>
      </View>

      <Button
        label={isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
        onPress={onSubmit}
        isLoading={isSaving}
        isDisabled={isSaving}
        size="lg"
      />
    </View>
  );
}
