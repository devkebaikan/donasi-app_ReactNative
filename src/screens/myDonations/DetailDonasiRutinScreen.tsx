import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {AltArrowLeft} from '@solar-icons/react-native/Linear';
import {Icon} from '@/components/ui/Icon';
import {
  RutinDetailStatusBanner,
  type RutinBannerType,
} from '@/components/shared/RutinDetailStatusBanner';
import {RutinDetailInfoCard} from '@/components/shared/RutinDetailInfoCard';
import {RutinDetailActionBar} from '@/components/shared/RutinDetailActionBar';
import {RutinStopConfirmModal} from '@/components/shared/RutinStopConfirmModal';
import {
  getRutinDetail,
  stopMyRutin,
  type RutinDetailData,
} from '@/services/recurringDonationService';
import {showToast} from '@/utils/toast';
import {colors} from '@/theme';
import type {DetailDonasiRutinScreenProps} from '@/types/navigation';

function resolveBannerType(detail: RutinDetailData): RutinBannerType {
  if (detail.status === 'active') {
    return 'sukses';
  }
  if (!detail.invoicing) {
    return 'berhenti';
  }
  return detail.invoicing.status === 'Pending' ? 'pending' : 'gagal';
}

export default function DetailDonasiRutinScreen({
  route,
  navigation,
}: DetailDonasiRutinScreenProps): React.JSX.Element {
  const {recurringId} = route.params;
  const insets = useSafeAreaInsets();

  const [detail, setDetail] = useState<RutinDetailData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isStopping, setIsStopping] = useState(false);
  const [isStopModalVisible, setIsStopModalVisible] = useState(false);

  const fetchDetail = useCallback(async () => {
    try {
      const res = await getRutinDetail(recurringId);
      if (res.success && res.data) {
        setDetail(res.data);
      }
    } catch {
      showToast('Gagal memuat detail donasi rutin');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [recurringId]);

  useEffect(() => {
    fetchDetail();
  }, [fetchDetail]);

  function handleRefresh(): void {
    setIsRefreshing(true);
    fetchDetail();
  }

  async function handleConfirmStop(): Promise<void> {
    setIsStopping(true);
    try {
      const res = await stopMyRutin(recurringId);
      if (res.success) {
        showToast('Donasi rutin berhasil dihentikan');
        setIsStopModalVisible(false);
        navigation.goBack();
      } else {
        showToast(res.message || 'Gagal menghentikan donasi rutin');
      }
    } catch {
      showToast('Terjadi kesalahan saat menghentikan donasi rutin');
    } finally {
      setIsStopping(false);
    }
  }

  const invoicing = detail?.invoicing ?? null;
  const isPending = Boolean(invoicing && invoicing.status === 'Pending');
  const isActive = detail?.status === 'active';

  return (
    <View className="flex-1 bg-slate-50">
      <View
        style={{paddingTop: insets.top}}
        className="bg-white border-b border-slate-100 flex-row items-center px-4 py-3">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="w-10 h-10 items-center justify-center -ml-2 rounded-full active:bg-slate-100"
          accessibilityRole="button"
          accessibilityLabel="Kembali">
          <Icon icon={AltArrowLeft} size={22} color={colors.neutral[800]} />
        </TouchableOpacity>
        <Text className="text-base font-bold text-slate-900 ml-2">
          Donasi Rutin
        </Text>
      </View>

      {isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={colors.primary[500]} />
        </View>
      ) : !detail ? (
        <View className="flex-1 items-center justify-center p-6">
          <Text className="text-sm font-semibold text-slate-700">
            Data donasi rutin tidak ditemukan
          </Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: 40}}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              colors={[colors.primary[500]]}
            />
          }>
          <View className="p-4 gap-4">
            <RutinDetailStatusBanner
              bannerType={resolveBannerType(detail)}
              programTitle={detail.program?.title || 'Donasi Rutin'}
            />

            <RutinDetailInfoCard detail={detail} isPending={isPending} />

            <RutinDetailActionBar
              isPending={isPending}
              hasInvoicing={invoicing !== null}
              isActive={isActive}
              onPressPayNow={() => {
                if (!invoicing?.invoice) {
                  return;
                }
                navigation.navigate('PaymentInvoice', {
                  donationId: invoicing.invoice,
                  invoiceId: invoicing.invoice,
                  programTitle: detail.program?.title || 'Donasi Rutin',
                  amount: invoicing.total,
                  adminFee: 0,
                  totalAmount: invoicing.total,
                  expiredAt: '',
                  paymentMethod: 'TRANSFER',
                });
              }}
              onPressChooseAnother={() => navigation.navigate('DonasiRutinJenis')}
              onPressStop={() => setIsStopModalVisible(true)}
            />
          </View>
        </ScrollView>
      )}

      <RutinStopConfirmModal
        visible={isStopModalVisible}
        isStopping={isStopping}
        onCancel={() => setIsStopModalVisible(false)}
        onConfirm={handleConfirmStop}
      />
    </View>
  );
}
