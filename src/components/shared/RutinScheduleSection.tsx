import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  LayoutAnimation,
} from 'react-native';
import {Lock} from '@solar-icons/react-native/Linear';
import {Icon} from '@/components/ui/Icon';
import {colors} from '@/theme';
import type {RutinRangeType} from '@/types/recurringDonation';

const RANGE_OPTIONS: {value: RutinRangeType; label: string}[] = [
  {value: 'daily', label: 'Harian'},
  {value: 'weekly', label: 'Mingguan'},
  {value: 'monthly', label: 'Bulanan'},
  {value: 'hourly', label: 'Per Jam'},
];

const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
const HOUR_INTERVALS = [1, 2, 3, 4, 6, 8, 12];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function pad(value: number): string {
  return value.toString().padStart(2, '0');
}

interface RutinScheduleSectionProps {
  rangeType: RutinRangeType;
  selectedDay: string;
  selectedDate: string;
  dateError?: string | null;
  hourInterval: number;
  scheduleHour: number;
  scheduleMinute: number;
  isLocked: boolean;
  lockedDay?: string;
  isBayarTab: boolean;
  onChangeRangeType: (type: RutinRangeType) => void;
  onChangeDay: (day: string) => void;
  onChangeDate: (date: string) => void;
  onChangeHourInterval: (hours: number) => void;
  onChangeHour: (hour: number) => void;
  onChangeMinute: (minute: number) => void;
}

export function RutinScheduleSection({
  rangeType,
  selectedDay,
  selectedDate,
  dateError = null,
  hourInterval,
  scheduleHour,
  scheduleMinute,
  isLocked,
  lockedDay,
  isBayarTab,
  onChangeRangeType,
  onChangeDay,
  onChangeDate,
  onChangeHourInterval,
  onChangeHour,
  onChangeMinute,
}: RutinScheduleSectionProps): React.JSX.Element {
  function handleSelectRangeType(type: RutinRangeType): void {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    onChangeRangeType(type);
  }

  return (
    <View className="bg-white rounded-2xl border border-slate-100 p-4 gap-3 shadow-2xs">
      <View className="flex-row items-center justify-between">
        <Text className="text-sm font-semibold text-slate-900">
          Jadwal donasi
        </Text>
        {isLocked ? (
          <View className="flex-row items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-full">
            <Icon icon={Lock} size={11} color={colors.neutral[500]} />
            <Text className="text-[10px] font-medium text-slate-500">
              Jadwal Tetap
            </Text>
          </View>
        ) : null}
      </View>

      <View className="flex-row flex-wrap gap-2">
        {RANGE_OPTIONS.map(opt => {
          const isSelected = opt.value === rangeType;
          return (
            <TouchableOpacity
              key={opt.value}
              disabled={isLocked}
              activeOpacity={0.85}
              onPress={() => handleSelectRangeType(opt.value)}
              className={`px-3.5 py-2 rounded-lg border ${
                isSelected
                  ? 'bg-primary-500 border-primary-500'
                  : 'bg-white border-slate-200'
              } ${isLocked && !isSelected ? 'opacity-40' : ''}`}>
              <Text
                className={`text-xs font-semibold ${
                  isSelected ? 'text-white' : 'text-slate-600'
                }`}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {rangeType === 'weekly' ? (
        <View className="gap-1.5">
          <Text className="text-xs font-medium text-slate-600">Pilih Hari</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row gap-2">
              {DAYS.map(day => {
                const isSelected = day === (lockedDay ?? selectedDay);
                const disabled = Boolean(lockedDay) || isLocked;
                return (
                  <TouchableOpacity
                    key={day}
                    disabled={disabled}
                    activeOpacity={0.85}
                    onPress={() => onChangeDay(day)}
                    className={`px-3 py-1.5 rounded-lg border ${
                      isSelected
                        ? 'bg-primary-500 border-primary-500'
                        : 'bg-white border-slate-200'
                    } ${disabled && !isSelected ? 'opacity-40' : ''}`}>
                    <Text
                      className={`text-xs font-semibold ${
                        isSelected ? 'text-white' : 'text-slate-600'
                      }`}>
                      {day}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>
        </View>
      ) : null}

      {rangeType === 'monthly' ? (
        <View className="gap-1.5">
          <View className="flex-row items-center justify-between">
            <Text className="text-xs font-medium text-slate-600">
              Setiap Tanggal
            </Text>
            <Text className="text-[11px] text-slate-400">
              Maksimal tanggal 28
            </Text>
          </View>
          <TextInput
            editable={!isLocked}
            value={selectedDate}
            onChangeText={onChangeDate}
            keyboardType="number-pad"
            maxLength={2}
            placeholder="Contoh: 15 (maks. 28)"
            placeholderTextColor={colors.neutral[400]}
            className={`h-11 px-3 rounded-lg border text-sm font-bold ${
              dateError ? 'border-rose-500' : 'border-slate-200'
            } ${
              isLocked
                ? 'bg-slate-100 text-slate-500'
                : 'bg-white text-slate-900'
            }`}
          />
          {dateError ? (
            <Text className="text-xs text-rose-500 font-medium">
              {dateError}
            </Text>
          ) : null}
        </View>
      ) : null}

      {rangeType === 'hourly' ? (
        <View className="gap-1.5">
          <Text className="text-xs font-medium text-slate-600">
            Interval Jam
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {HOUR_INTERVALS.map(hrs => {
              const isSelected = hrs === hourInterval;
              return (
                <TouchableOpacity
                  key={hrs}
                  disabled={isLocked}
                  activeOpacity={0.85}
                  onPress={() => onChangeHourInterval(hrs)}
                  className={`px-3 py-1.5 rounded-lg border ${
                    isSelected
                      ? 'bg-primary-500 border-primary-500'
                      : 'bg-white border-slate-200'
                  }`}>
                  <Text
                    className={`text-xs font-semibold ${
                      isSelected ? 'text-white' : 'text-slate-600'
                    }`}>
                    {hrs} Jam
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      ) : null}

      <View className="gap-1.5">
        <Text className="text-xs font-medium text-slate-600">Pukul (WIB)</Text>
        <View className="flex-row items-center gap-2">
          <TextInput
            editable={!isLocked}
            value={pad(scheduleHour)}
            onChangeText={val => {
              const digits = val.replace(/\D/g, '');
              onChangeHour(digits === '' ? 0 : clamp(Number(digits), 0, 23));
            }}
            keyboardType="number-pad"
            maxLength={2}
            className={`w-14 h-11 rounded-lg border border-slate-200 text-center text-sm font-bold ${
              isLocked
                ? 'bg-slate-100 text-slate-500'
                : 'bg-white text-slate-900'
            }`}
          />
          <Text className="text-base font-bold text-slate-500">:</Text>
          <TextInput
            editable={!isLocked}
            value={pad(scheduleMinute)}
            onChangeText={val => {
              const digits = val.replace(/\D/g, '');
              onChangeMinute(digits === '' ? 0 : clamp(Number(digits), 0, 59));
            }}
            keyboardType="number-pad"
            maxLength={2}
            className={`w-14 h-11 rounded-lg border border-slate-200 text-center text-sm font-bold ${
              isLocked
                ? 'bg-slate-100 text-slate-500'
                : 'bg-white text-slate-900'
            }`}
          />
        </View>
      </View>

      <Text className="text-[11px] text-slate-400 leading-relaxed">
        {isBayarTab
          ? 'Sistem akan memproses donasi rutin Anda secara otomatis sesuai jadwal'
          : 'Donasi rutin akan aktif selama saldo Saku Kebaikan Anda mencukupi'}
      </Text>
    </View>
  );
}
