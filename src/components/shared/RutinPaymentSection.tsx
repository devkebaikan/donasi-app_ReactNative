import React from 'react';
import {View, Text, TouchableOpacity, Image, LayoutAnimation} from 'react-native';
import {Button} from '@/components/ui/Button';
import {DonasiRutinTabBar} from '@/components/shared/DonasiRutinTabBar';
import {formatCurrency} from '@/utils/formatCurrency';
import type {PaymentMethod} from '@/types/payment';
import type {RecurringDonationTab} from '@/types/recurringDonation';

const WALLET_ICON = require('@/assets/images/icons/wallet.png');

interface RutinPaymentSectionProps {
  activeTab: RecurringDonationTab;
  isAuthenticated: boolean;
  selectedMethod: PaymentMethod | null;
  methodError: string | null;
  walletBalance: number;
  isLoadingWalletBalance: boolean;
  isWalletInsufficient: boolean;
  amount: number;
  onChangeTab: (tab: RecurringDonationTab) => void;
  onOpenMethodPicker: () => void;
  onPressTopup: () => void;
  onPressLogin: () => void;
}

export function RutinPaymentSection({
  activeTab,
  isAuthenticated,
  selectedMethod,
  methodError,
  walletBalance,
  isLoadingWalletBalance,
  isWalletInsufficient,
  amount,
  onChangeTab,
  onOpenMethodPicker,
  onPressTopup,
  onPressLogin,
}: RutinPaymentSectionProps): React.JSX.Element {
  const isBayarTab = activeTab === 'bayar';
  const walletShortfall = Math.max(0, amount - walletBalance);
  const methodLogo = selectedMethod?.logoUrl || selectedMethod?.image_url;

  function handleTabChange(tab: RecurringDonationTab): void {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    onChangeTab(tab);
  }

  return (
    <View className="gap-3">
      <DonasiRutinTabBar activeTab={activeTab} onChange={handleTabChange} />

      {isBayarTab ? (
        <View className="bg-white rounded-xl border border-slate-100 p-4 gap-2.5 shadow-2xs">
          <Text className="text-sm font-semibold text-slate-900">
            Metode Pembayaran (Transfer Bank)
          </Text>
          <TouchableOpacity
            onPress={onOpenMethodPicker}
            activeOpacity={0.7}
            className="flex-row items-center gap-3 py-3.5 px-3 rounded-lg border border-slate-200 bg-slate-50/50">
            {methodLogo ? (
              <View className="w-11 h-7 rounded bg-white border border-slate-100 items-center justify-center px-1">
                <Image
                  source={{uri: methodLogo}}
                  className="w-full h-full"
                  resizeMode="contain"
                />
              </View>
            ) : null}
            <Text className="flex-1 text-sm font-medium text-slate-800">
              {selectedMethod ? selectedMethod.name : 'Pilih transfer bank'}
            </Text>
            <Text className="text-xs font-bold text-primary-600">
              {selectedMethod ? 'Ubah' : 'Pilih'}
            </Text>
          </TouchableOpacity>
          {methodError ? (
            <Text className="text-xs text-rose-500 font-medium">
              {methodError}
            </Text>
          ) : null}
        </View>
      ) : !isAuthenticated ? (
        <View className="bg-amber-50 border border-amber-200 rounded-2xl p-4 gap-2">
          <Text className="text-xs font-semibold text-amber-800">
            Login diperlukan untuk Saku Berbagi
          </Text>
          <Text className="text-[11px] text-amber-700 leading-relaxed">
            Silakan masuk terlebih dahulu agar donasi rutin dapat dipotong
            otomatis dari saldo Saku Berbagi Anda.
          </Text>
          <TouchableOpacity
            onPress={onPressLogin}
            className="self-start bg-primary-500 px-4 py-2 rounded-xl mt-1">
            <Text className="text-xs font-bold text-white">Masuk Sekarang</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View className="bg-white rounded-2xl border border-slate-100 p-4 gap-3 shadow-2xs">
          <View className="flex-row items-center justify-between gap-2">
            <View className="flex-row items-center gap-3 flex-1">
              <View className="w-10 h-10 rounded-xl bg-primary-50 items-center justify-center p-1.5">
                <Image
                  source={WALLET_ICON}
                  className="w-full h-full"
                  resizeMode="contain"
                />
              </View>
              <View className="flex-1">
                <Text className="text-xs text-slate-500 font-medium">
                  Saldo Saku Berbagi
                </Text>
                <Text className="text-sm font-bold text-slate-900">
                  {isLoadingWalletBalance
                    ? 'Memuat saldo...'
                    : formatCurrency(walletBalance)}
                </Text>
              </View>
            </View>
            <Button
              label="Top Up"
              size="smWide"
              onPress={onPressTopup}
              accessibilityLabel="Top up saldo Saku Berbagi"
            />
          </View>

          {isWalletInsufficient ? (
            <View className="bg-rose-50 border border-rose-200 rounded-xl p-3 gap-1.5">
              <Text className="text-xs font-semibold text-rose-700">
                Saldo tidak mencukupi (kurang {formatCurrency(walletShortfall)})
              </Text>
              <TouchableOpacity onPress={onPressTopup}>
                <Text className="text-xs font-bold text-primary-600">
                  Top up sekarang →
                </Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      )}
    </View>
  );
}
