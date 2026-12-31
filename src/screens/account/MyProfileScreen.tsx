import React from 'react';
import {
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {TransparentScrollHeader} from '@/components/shared/TransparentScrollHeader';
import {ProfileHeaderCard} from '@/components/shared/ProfileHeaderCard';
import {ProfilePersonalForm} from '@/components/shared/ProfilePersonalForm';
import {ProfilePasswordForm} from '@/components/shared/ProfilePasswordForm';
import {useMyProfile} from '@/hooks/useMyProfile';
import type {RootStackNavigationProp} from '@/types/navigation';

export default function MyProfileScreen(): React.JSX.Element {
  const navigation = useNavigation<RootStackNavigationProp>();
  const insets = useSafeAreaInsets();
  const profile = useMyProfile();

  return (
    <View className="flex-1 bg-slate-50">
      <TransparentScrollHeader
        title="Ubah Profil"
        alwaysSolid
        onBack={() => navigation.goBack()}
      />

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            padding: 16,
            paddingTop: insets.top + 68,
            paddingBottom: insets.bottom + 36,
            gap: 24,
          }}>
          <ProfileHeaderCard
            name={profile.name || profile.user?.name || ''}
            phone={profile.phone || profile.user?.phone || ''}
            email={profile.email || profile.user?.email || ''}
            avatarUrl={profile.user?.avatarUrl ?? null}
            isUploadingAvatar={profile.isUploadingAvatar}
            onPressAvatar={profile.showAvatarSourcePicker}
          />

          <ProfilePersonalForm
            name={profile.name}
            phone={profile.phone}
            email={profile.email}
            reffCode={profile.reffCode}
            isSaving={profile.isSavingProfile}
            onChangeName={profile.setName}
            onChangePhone={profile.setPhone}
            onChangeEmail={profile.setEmail}
            onChangeReffCode={profile.setReffCode}
            onSubmit={profile.saveProfile}
          />

          <ProfilePasswordForm
            password={profile.password}
            passwordConfirmation={profile.passwordConfirmation}
            error={profile.passwordError}
            isSaving={profile.isSavingPassword}
            onChangePassword={profile.setPassword}
            onChangePasswordConfirmation={profile.setPasswordConfirmation}
            onSubmit={profile.savePassword}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
