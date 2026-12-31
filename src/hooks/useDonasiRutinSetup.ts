import {useCallback, useEffect, useState} from 'react';
import {useAuthStore} from '@/stores/authStore';
import {getPaymentMethods} from '@/services/donationService';
import {getPaymentMethodGroup} from '@/utils/paymentMethodGroup';
import {getWalletBalance} from '@/services/homeService';
import {getProgramSetup, storeRutin} from '@/services/recurringDonationService';
import {showToast} from '@/utils/toast';
import {formatCurrency} from '@/utils/formatCurrency';
import type {CreateDonationResult, PaymentMethod} from '@/types/payment';
import {
  RECURRING_INTENT,
  type RecurringDonationTab,
  type RecurringSetupIntent,
  type RutinRangeType,
  type StoreRutinPayload,
} from '@/types/recurringDonation';

export const MIN_RECURRING_AMOUNT = 1_000;

const DAY_TO_API: Record<string, string> = {
  Senin: 'Monday',
  Selasa: 'Tuesday',
  Rabu: 'Wednesday',
  Kamis: 'Thursday',
  Jumat: 'Friday',
  Sabtu: 'Saturday',
  Minggu: 'Sunday',
};

function pad(value: number): string {
  return value.toString().padStart(2, '0');
}

function normalizePhone(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) {
    return '';
  }
  return trimmed.startsWith('0') ? trimmed : `0${trimmed}`;
}

interface UseDonasiRutinSetupParams {
  intent: RecurringSetupIntent;
  initialProgramId?: string;
}

export function useDonasiRutinSetup({
  intent,
  initialProgramId = '',
}: UseDonasiRutinSetupParams) {
  const isAuthenticated = useAuthStore(s => s.accessToken != null);
  const intentConfig = intent === 'program' ? null : RECURRING_INTENT[intent];

  const [resolvedProgramId, setResolvedProgramId] = useState(initialProgramId);
  const [activeTab, setActiveTab] = useState<RecurringDonationTab>('bayar');
  const [amount, setAmount] = useState(5_000);
  const [selectedPreset, setSelectedPreset] = useState<number | null>(5_000);
  const [rangeType, setRangeType] = useState<RutinRangeType>(
    intentConfig?.defaultRangeType ?? 'daily',
  );
  const [selectedDay, setSelectedDay] = useState<string>(
    intentConfig?.lockedDay ?? 'Jumat',
  );
  const [selectedDate, setSelectedDateState] = useState<string>('');
  const [dateError, setDateError] = useState<string | null>(null);
  const [hourInterval, setHourInterval] = useState<number>(1);
  const [scheduleHour, setScheduleHour] = useState<number>(
    intentConfig?.defaultHour ?? 8,
  );
  const [scheduleMinute, setScheduleMinute] = useState<number>(
    intentConfig?.defaultMinute ?? 0,
  );
  const [commitment, setCommitmentState] = useState<number>(
    intentConfig?.defaultCommitment ?? 3,
  );
  const [atasNama, setAtasNama] = useState('');
  const [prayer, setPrayer] = useState('');
  const [donaturName, setDonaturName] = useState('');
  const [donaturPhone, setDonaturPhone] = useState('');

  const [amountError, setAmountError] = useState<string | null>(null);
  const [commitmentError, setCommitmentError] = useState<string | null>(null);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [isLoadingMethods, setIsLoadingMethods] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(
    null,
  );
  const [methodError, setMethodError] = useState<string | null>(null);

  const [walletBalance, setWalletBalance] = useState(0);
  const [isLoadingWalletBalance, setIsLoadingWalletBalance] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isLocked = intentConfig?.isLocked ?? false;
  const isCommitmentLocked = intentConfig?.isCommitmentLocked ?? false;
  const lockedDay = intentConfig?.lockedDay;
  const showAtasNama = intentConfig?.showAtasNama ?? false;
  const isBayarTab = activeTab === 'bayar';
  const totalPayable = isBayarTab ? amount * Math.max(1, commitment) : amount;
  const isWalletInsufficient =
    isAuthenticated && !isLoadingWalletBalance && walletBalance < amount;

  useEffect(() => {
    if (initialProgramId) {
      setResolvedProgramId(initialProgramId);
      return;
    }
    let mounted = true;
    async function loadSetupProgram(): Promise<void> {
      const res = await getProgramSetup('rutin');
      if (mounted && res.success && res.data?.value) {
        setResolvedProgramId(String(res.data.value));
      }
    }
    loadSetupProgram();
    return () => {
      mounted = false;
    };
  }, [initialProgramId]);

  const loadPaymentMethods = useCallback(async (): Promise<void> => {
    setIsLoadingMethods(true);
    try {
      const response = await getPaymentMethods();
      if (!response.success) {
        showToast(response.message);
        return;
      }
      setPaymentMethods(
        response.data.filter(
          m => getPaymentMethodGroup(m.type) === 'bank_transfer',
        ),
      );
    } catch {
      showToast('Tidak dapat terhubung.');
    } finally {
      setIsLoadingMethods(false);
    }
  }, []);

  const loadWalletBalance = useCallback(async (): Promise<void> => {
    if (!isAuthenticated) {
      setWalletBalance(0);
      return;
    }
    setIsLoadingWalletBalance(true);
    try {
      const response = await getWalletBalance();
      if (response.success) {
        setWalletBalance(response.data);
      }
    } catch {
      setWalletBalance(0);
    } finally {
      setIsLoadingWalletBalance(false);
    }
  }, [isAuthenticated]);

  function selectPreset(value: number): void {
    setAmount(value);
    setSelectedPreset(value);
    setAmountError(null);
  }

  function setCustomAmount(rawDigits: string): void {
    const value = Number(rawDigits) || 0;
    setAmount(value);
    setSelectedPreset(null);
    setAmountError(null);
  }

  function setSelectedDate(raw: string): void {
    const digits = raw.replace(/\D/g, '');
    setDateError(null);
    if (!digits) {
      setSelectedDateState('');
      return;
    }
    const numeric = Number(digits);
    setSelectedDateState(numeric > 28 ? '28' : digits);
  }

  function setCommitment(value: number): void {
    setCommitmentState(value);
    setCommitmentError(null);
  }

  function selectMethod(method: PaymentMethod): void {
    setMethodError(null);
    setSelectedMethod(method);
  }

  function buildRangeValue(): string {
    if (rangeType === 'weekly') {
      return DAY_TO_API[selectedDay] ?? 'Friday';
    }
    if (rangeType === 'monthly') {
      return String(Number(selectedDate));
    }
    if (rangeType === 'hourly') {
      return String(hourInterval);
    }
    return '1';
  }

  async function submit(): Promise<CreateDonationResult | null> {
    if (!isAuthenticated && !isBayarTab) {
      showToast('Silakan login untuk menggunakan Saku Kebaikan');
      return null;
    }

    const cleanName = donaturName.trim();
    const cleanPhone = normalizePhone(donaturPhone);
    if (!isAuthenticated && (!cleanName || !cleanPhone)) {
      showToast('Nama dan nomor telepon wajib diisi');
      return null;
    }

    if (amount < MIN_RECURRING_AMOUNT) {
      setAmountError(`Nominal minimal ${formatCurrency(MIN_RECURRING_AMOUNT)}`);
      return null;
    }

    if (rangeType === 'monthly') {
      const dateNum = Number(selectedDate);
      if (!selectedDate || !Number.isFinite(dateNum) || dateNum < 1 || dateNum > 28) {
        const msg = 'Tanggal bulanan wajib diisi (1–28)';
        setDateError(msg);
        showToast(msg);
        return null;
      }
    }

    if (!isBayarTab && isWalletInsufficient) {
      showToast('Saldo Saku Kebaikan tidak mencukupi');
      return null;
    }

    if (isBayarTab) {
      if (commitment <= 0) {
        setCommitmentError('Durasi komitmen minimal 1 kali');
        return null;
      }
      if (!selectedMethod) {
        setMethodError('Pilih metode pembayaran terlebih dahulu');
        showToast('Pilih metode pembayaran terlebih dahulu');
        return null;
      }
    }

    const programIdNum = Number(resolvedProgramId || '3');
    const cleanAtasNama = atasNama.trim();
    const cleanPrayer = prayer.trim();

    const payload: StoreRutinPayload = {
      program_id: Number.isFinite(programIdNum) && programIdNum > 0 ? programIdNum : 3,
      range_type: rangeType,
      range: buildRangeValue(),
      time: `${pad(scheduleHour)}:${pad(scheduleMinute)}`,
      nominal: amount,
      status: 'Pending',
      ...(isBayarTab
        ? {
            type: 'commitment',
            payment_method_id: Number(selectedMethod?.id),
            commitment: Math.max(1, commitment),
          }
        : {
            type: 'default',
            payment_method_id: 3000,
            dompet_kebaikan_store: walletBalance,
          }),
      ...(!isAuthenticated ? {name: cleanName, phone: cleanPhone} : {}),
      ...(cleanAtasNama ? {atas_nama: cleanAtasNama} : {}),
      ...(cleanPrayer ? {doa: cleanPrayer} : {}),
    };

    setIsSubmitting(true);
    try {
      const res = await storeRutin(payload);
      if (!res.success || !res.data?.invoice) {
        showToast(res.message || 'Gagal membuat donasi rutin');
        return null;
      }
      return {
        donationId: String(res.data.id ?? res.data.invoice),
        invoiceId: res.data.invoice,
        paymentMethod: isBayarTab
          ? selectedMethod?.name ?? 'Pembayaran'
          : 'Saku Kebaikan',
        paymentMethodType: selectedMethod?.type,
        paymentMethodLogoUrl: selectedMethod?.logoUrl,
        accountNumber: res.data.account_number,
        bankName: res.data.bank_name,
        amount: totalPayable,
        adminFee: 0,
        totalAmount: Number(res.data.total ?? totalPayable),
        expiredAt: '',
      };
    } catch {
      showToast('Terjadi kesalahan, coba lagi');
      return null;
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    isAuthenticated,
    activeTab,
    isBayarTab,
    amount,
    totalPayable,
    selectedPreset,
    rangeType,
    selectedDay,
    selectedDate,
    hourInterval,
    scheduleHour,
    scheduleMinute,
    commitment,
    commitmentError,
    atasNama,
    prayer,
    donaturName,
    donaturPhone,
    amountError,
    dateError,
    paymentMethods,
    isLoadingMethods,
    selectedMethod,
    methodError,
    walletBalance,
    isLoadingWalletBalance,
    isWalletInsufficient,
    isSubmitting,
    isLocked,
    isCommitmentLocked,
    lockedDay,
    showAtasNama,
    intentConfig,
    setActiveTab,
    selectPreset,
    setCustomAmount,
    setRangeType,
    setSelectedDay,
    setSelectedDate,
    setHourInterval,
    setScheduleHour,
    setScheduleMinute,
    setCommitment,
    setAtasNama,
    setPrayer,
    setDonaturName,
    setDonaturPhone,
    loadPaymentMethods,
    loadWalletBalance,
    selectMethod,
    submit,
  };
}
