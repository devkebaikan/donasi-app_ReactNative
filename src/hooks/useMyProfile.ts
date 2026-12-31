import {useEffect, useState} from 'react';
import {Alert} from 'react-native';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {
  changePassword,
  changePersonalData,
  getMyAccount,
  updateAvatar,
} from '@/services/userService';
import {useAuthStore} from '@/stores/authStore';
import {showToast} from '@/utils/toast';
import type {User} from '@/types/user';

export function useMyProfile() {
  const user = useAuthStore(s => s.user);
  const updateUser = useAuthStore(s => s.updateUser);

  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [reffCode, setReffCode] = useState(user?.reff_code ?? '');
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function syncAccount(): Promise<void> {
      const res = await getMyAccount();
      const acc = res.data;
      if (!mounted || !acc) {
        return;
      }
      setName(acc.name ?? '');
      setPhone(acc.phone ?? '');
      setEmail(acc.email ?? '');
      setReffCode(acc.reff_code ?? '');
      updateUser({
        name: acc.name ?? '',
        phone: acc.phone ?? '',
        email: acc.email ?? '',
        avatarUrl: acc.img ?? null,
        reff_code: acc.reff_code ?? '',
      });
    }
    syncAccount();
    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function uploadFromSource(
    source: 'camera' | 'library',
  ): Promise<void> {
    const result =
      source === 'camera'
        ? await launchCamera({mediaType: 'photo', quality: 0.8})
        : await launchImageLibrary({mediaType: 'photo', quality: 0.8});

    if (result.didCancel || !result.assets?.length) {
      return;
    }

    const asset = result.assets[0];
    if (!asset?.uri) {
      return;
    }

    setIsUploadingAvatar(true);
    try {
      const response = await updateAvatar({
        uri: asset.uri,
        fileName: asset.fileName ?? 'avatar.jpg',
        type: asset.type ?? 'image/jpeg',
      });
      if (!response.success) {
        showToast(response.message);
        return;
      }
      updateUser({avatarUrl: response.data.avatarUrl});
    } catch {
      showToast('Tidak dapat terhubung.');
    } finally {
      setIsUploadingAvatar(false);
    }
  }

  function showAvatarSourcePicker(): void {
    Alert.alert('Ubah foto profil', undefined, [
      {text: 'Kamera', onPress: () => uploadFromSource('camera')},
      {text: 'Galeri', onPress: () => uploadFromSource('library')},
      {text: 'Batal', style: 'cancel'},
    ]);
  }

  async function saveProfile(): Promise<void> {
    const payload = {
      ...(name.trim() ? {name: name.trim()} : {}),
      ...(phone.trim() ? {phone: phone.trim()} : {}),
      ...(email.trim() ? {email: email.trim()} : {}),
      ...(reffCode.trim() ? {reff_code: reffCode.trim()} : {}),
    };

    if (Object.keys(payload).length === 0) {
      showToast('Isi minimal satu data yang ingin diubah');
      return;
    }

    setIsSavingProfile(true);
    try {
      const res = await changePersonalData(payload);
      if (!res.success) {
        showToast(res.message);
        return;
      }
      const updated = res.data;
      if (updated) {
        setName(updated.name ?? name);
        setPhone(updated.phone ?? phone);
        setEmail(updated.email ?? email);
        setReffCode(updated.reff_code ?? reffCode);
        updateUser({
          name: updated.name ?? name,
          phone: updated.phone ?? phone,
          email: updated.email ?? email,
          reff_code: updated.reff_code ?? reffCode,
        });
      } else {
        updateUser({
          name: name.trim() || user?.name,
          phone: phone.trim() || user?.phone,
          email: email.trim() || user?.email,
          reff_code: reffCode.trim() || user?.reff_code,
        });
      }
      showToast('Profil berhasil diubah');
    } finally {
      setIsSavingProfile(false);
    }
  }

  function handleChangePassword(value: string): void {
    setPassword(value);
    setPasswordError(null);
  }

  function handleChangePasswordConfirmation(value: string): void {
    setPasswordConfirmation(value);
    setPasswordError(null);
  }

  async function savePassword(): Promise<void> {
    if (!password || !passwordConfirmation) {
      const msg = 'Password tidak boleh kosong.';
      setPasswordError(msg);
      showToast(msg);
      return;
    }
    if (password !== passwordConfirmation) {
      const msg = 'Password dan konfirmasi password tidak cocok.';
      setPasswordError(msg);
      showToast(msg);
      return;
    }

    setIsSavingPassword(true);
    try {
      const res = await changePassword({
        password,
        password_confirmation: passwordConfirmation,
      });
      if (!res.success) {
        setPasswordError(res.message);
        showToast(res.message);
        return;
      }
      setPassword('');
      setPasswordConfirmation('');
      setPasswordError(null);
      showToast('Password berhasil diubah!');
    } finally {
      setIsSavingPassword(false);
    }
  }

  return {
    user: user as User | null,
    isUploadingAvatar,
    showAvatarSourcePicker,
    name,
    phone,
    email,
    reffCode,
    isSavingProfile,
    setName,
    setPhone,
    setEmail,
    setReffCode,
    saveProfile,
    password,
    passwordConfirmation,
    passwordError,
    isSavingPassword,
    setPassword: handleChangePassword,
    setPasswordConfirmation: handleChangePasswordConfirmation,
    savePassword,
  };
}
