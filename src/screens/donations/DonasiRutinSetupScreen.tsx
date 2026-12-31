import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  type NativeSyntheticEvent,
  type NativeScrollEvent,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {BottomSheetModal} from '@gorhom/bottom-sheet';
import {TransparentScrollHeader} from '@/components/shared/TransparentScrollHeader';
import {Button} from '@/components/ui/Button';
import {
  TopupAmountInput,
  type TopupAmountPreset,
} from '@/components/shared/TopupAmountInput';
import {MetodePembayaranBottomSheet} from '@/components/shared/MetodePembayaranBottomSheet';
import {RutinSetupProgramHeader} from '@/components/shared/RutinSetupProgramHeader';
import {RutinPaymentSection} from '@/components/shared/RutinPaymentSection';
import {RutinScheduleSection} from '@/components/shared/RutinScheduleSection';
import {RutinCommitmentSection} from '@/components/shared/RutinCommitmentSection';
import {RutinGuestAndNoteSection} from '@/components/shared/RutinGuestAndNoteSection';
import {useDonasiRutinSetup} from '@/hooks/useDonasiRutinSetup';
import {formatCurrency} from '@/utils/formatCurrency';
import {colors, spacing} from '@/theme';
import type {DonasiRutinSetupScreenProps} from '@/types/navigation';

const NOMINAL_PRESETS: TopupAmountPreset[] = [
  {amount: 5_000, label: 'Rp 5rb'},
  {amount: 10_000, label: 'Rp 10rb'},
  {amount: 25_000, label: 'Rp 25rb'},
  {amount: 50_000, label: 'Rp 50rb'},
  {amount: 100_000, label: 'Rp 100rb'},
  {amount: 250_000, label: 'Rp 250rb'},
];

export default function DonasiRutinSetupScreen({
  route,
  navigation,
}: DonasiRutinSetupScreenProps): React.JSX.Element {
  const params = route.params ?? {};
  const intent = params.intent ?? 'dipilihkan';
  const insets = useSafeAreaInsets();
  const metodeSheetRef = useRef<BottomSheetModal>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  function handleScroll(e: NativeSyntheticEvent<NativeScrollEvent>): void {
    const nextScrolled = e.nativeEvent.contentOffset.y > 24;
    if (nextScrolled !== isScrolled) {
      setIsScrolled(nextScrolled);
    }
  }

  const setup = useDonasiRutinSetup({
    intent,
    initialProgramId: params.programId,
  });

  useEffect(() => {
    setup.loadWalletBalance();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleOpenMethodPicker(): void {
    setup.loadPaymentMethods();
    metodeSheetRef.current?.present();
  }

  function handleChangeTab(tab: typeof setup.activeTab): void {
    setup.setActiveTab(tab);
    if (tab === 'saldo') {
      setup.loadWalletBalance();
    }
  }

  async function handleConfirm(): Promise<void> {
    const result = await setup.submit();
    if (result) {
      navigation.replace('PaymentInvoice', {
        ...result,
        programId: params.programId,
        programTitle: params.programTitle || setup.intentConfig?.title || 'Donasi Rutin',
        programImageUrl: params.programImageUrl,
        isNewTransaction: true,
      });
    }
  }

  const headerTitle =
    setup.intentConfig?.pageTitle ?? params.programTitle ?? 'Donasi Rutin';
  const shareUrl = setup.intentConfig
    ? `https://beramalbersama.com/donasi-rutin/form-rutin/${setup.intentConfig.slug}`
    : 'https://beramalbersama.com/donasi-rutin/program';

  return (
    <View className="flex-1 bg-slate-50">
      <TransparentScrollHeader
        title={headerTitle}
        isScrolled={isScrolled}
        onBack={() => navigation.goBack()}
        onShare
        shareUrl={shareUrl}
      />

      <ScrollView
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{
          padding: spacing.lg,
          paddingTop: insets.top + 28,
          gap: spacing.md,
          paddingBottom: 32,
        }}
        showsVerticalScrollIndicator={false}>
        <RutinSetupProgramHeader
          intentConfig={setup.intentConfig}
          programTitle={params.programTitle ?? ''}
          programImageUrl={params.programImageUrl}
          nominalAchieved={params.nominalAchieved}
          totalDonors={params.totalDonors}
        />

     

        <View className="gap-2">
          <Text className="text-sm font-semibold text-slate-900">
            Nominal Donasi per Periode
          </Text>
          <TopupAmountInput
            amount={setup.amount}
            selectedPreset={setup.selectedPreset}
            presets={NOMINAL_PRESETS}
            error={setup.amountError}
            accessibilityLabel="Input nominal donasi rutin"
            onSelectPreset={setup.selectPreset}
            onChangeAmount={setup.setCustomAmount}
          />
        </View>

           <RutinPaymentSection
          activeTab={setup.activeTab}
          isAuthenticated={setup.isAuthenticated}
          selectedMethod={setup.selectedMethod}
          methodError={setup.methodError}
          walletBalance={setup.walletBalance}
          isLoadingWalletBalance={setup.isLoadingWalletBalance}
          isWalletInsufficient={setup.isWalletInsufficient}
          amount={setup.amount}
          onChangeTab={handleChangeTab}
          onOpenMethodPicker={handleOpenMethodPicker}
          onPressTopup={() =>
            navigation.navigate('Topup', {redirectAfter: 'donasi-rutin'})
          }
          onPressLogin={() =>
            navigation.navigate('Login', {
              redirectTo: {screen: 'DonasiRutinSetup', params: route.params},
            })
          }
        />

        <RutinScheduleSection
          rangeType={setup.rangeType}
          selectedDay={setup.selectedDay}
          selectedDate={setup.selectedDate}
          dateError={setup.dateError}
          hourInterval={setup.hourInterval}
          scheduleHour={setup.scheduleHour}
          scheduleMinute={setup.scheduleMinute}
          isLocked={setup.isLocked}
          lockedDay={setup.lockedDay}
          isBayarTab={setup.isBayarTab}
          onChangeRangeType={setup.setRangeType}
          onChangeDay={setup.setSelectedDay}
          onChangeDate={setup.setSelectedDate}
          onChangeHourInterval={setup.setHourInterval}
          onChangeHour={setup.setScheduleHour}
          onChangeMinute={setup.setScheduleMinute}
        />

        {setup.isBayarTab ? (
          <RutinCommitmentSection
            commitment={setup.commitment}
            isLocked={setup.isCommitmentLocked}
            error={setup.commitmentError}
            onChange={setup.setCommitment}
          />
        ) : null}

        <RutinGuestAndNoteSection
          isAuthenticated={setup.isAuthenticated}
          isBayarTab={setup.isBayarTab}
          showAtasNama={setup.showAtasNama}
          donaturName={setup.donaturName}
          donaturPhone={setup.donaturPhone}
          atasNama={setup.atasNama}
          prayer={setup.prayer}
          onChangeName={setup.setDonaturName}
          onChangePhone={setup.setDonaturPhone}
          onChangeAtasNama={setup.setAtasNama}
          onChangePrayer={setup.setPrayer}
        />
      </ScrollView>

      <View
        style={{
          paddingBottom: insets.bottom + spacing.md,
          borderTopColor: colors.neutral[200],
        }}
        className="bg-white border-t px-4 pt-3 flex-row items-center justify-between gap-4">
        <View>
          <Text className="text-[11px] text-slate-400">Total Pembayaran</Text>
          <Text className="text-base font-bold text-slate-900">
            {setup.totalPayable > 0
              ? formatCurrency(setup.totalPayable)
              : 'Total : -'}
          </Text>
        </View>
        <View className="flex-1 max-w-[200px]">
          <Button
            label={setup.isSubmitting ? 'Memproses...' : 'Konfirmasi'}
            onPress={handleConfirm}
            isLoading={setup.isSubmitting}
            isDisabled={setup.isSubmitting}
            size="lg"
          />
        </View>
      </View>

      <MetodePembayaranBottomSheet
        ref={metodeSheetRef}
        paymentMethods={setup.paymentMethods}
        isLoadingMethods={setup.isLoadingMethods}
        selectedMethod={setup.selectedMethod}
        onSelectMethod={setup.selectMethod}
        onConfirm={() => metodeSheetRef.current?.dismiss()}
      />
    </View>
  );
}
