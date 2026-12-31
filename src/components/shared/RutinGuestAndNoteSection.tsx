import React from 'react';
import {View, Text, TextInput} from 'react-native';
import {colors} from '@/theme';

interface RutinGuestAndNoteSectionProps {
  isAuthenticated: boolean;
  isBayarTab: boolean;
  showAtasNama: boolean;
  donaturName: string;
  donaturPhone: string;
  atasNama: string;
  prayer: string;
  onChangeName: (value: string) => void;
  onChangePhone: (value: string) => void;
  onChangeAtasNama: (value: string) => void;
  onChangePrayer: (value: string) => void;
}

export function RutinGuestAndNoteSection({
  isAuthenticated,
  isBayarTab,
  showAtasNama,
  donaturName,
  donaturPhone,
  atasNama,
  prayer,
  onChangeName,
  onChangePhone,
  onChangeAtasNama,
  onChangePrayer,
}: RutinGuestAndNoteSectionProps): React.JSX.Element {
  return (
    <View className="bg-white rounded-2xl border border-slate-100 p-4 gap-3.5 shadow-2xs">
      {!isAuthenticated && isBayarTab ? (
        <>
          <Text className="text-sm font-semibold text-slate-900">
            Informasi Donatur
          </Text>
          <View className="gap-1.5">
            <Text className="text-xs font-medium text-slate-700">
              Nama Lengkap *
            </Text>
            <TextInput
              value={donaturName}
              onChangeText={onChangeName}
              placeholder="Masukkan nama lengkap"
              placeholderTextColor={colors.neutral[400]}
              className="h-11 px-3 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white"
            />
          </View>
          <View className="gap-1.5">
            <Text className="text-xs font-medium text-slate-700">
              Nomor WhatsApp *
            </Text>
            <TextInput
              value={donaturPhone}
              onChangeText={onChangePhone}
              placeholder="08xxxxxxxxxx"
              placeholderTextColor={colors.neutral[400]}
              keyboardType="phone-pad"
              className="h-11 px-3 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white"
            />
          </View>
        </>
      ) : null}

      <View className="gap-1.5">
        <Text className="text-xs font-medium text-slate-700">
          {showAtasNama
            ? 'Atas Nama Orang Tua (Opsional)'
            : 'Donasi Atas Nama (Opsional)'}
        </Text>
        <TextInput
          value={atasNama}
          onChangeText={onChangeAtasNama}
          placeholder={
            showAtasNama
              ? 'Contoh: Bapak Fulan & Ibu Fulanah'
              : 'Nama orang yang diniatkan'
          }
          placeholderTextColor={colors.neutral[400]}
          className="h-11 px-3 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white"
        />
      </View>

      <View className="gap-1.5">
        <Text className="text-xs font-medium text-slate-700">
          Do&apos;a &amp; Harapan (Opsional)
        </Text>
        <TextInput
          value={prayer}
          onChangeText={onChangePrayer}
          placeholder="Tulis do'a atau pesan kebaikan"
          placeholderTextColor={colors.neutral[400]}
          multiline
          numberOfLines={3}
          textAlignVertical="top"
          className="min-h-[84px] p-3 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white"
        />
      </View>
    </View>
  );
}
