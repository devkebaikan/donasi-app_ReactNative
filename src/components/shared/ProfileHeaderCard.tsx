import React from 'react';
import {View, Text, TouchableOpacity, ActivityIndicator} from 'react-native';
import {Pen} from '@solar-icons/react-native/Linear';
import {Icon} from '@/components/ui/Icon';
import {Avatar} from '@/components/ui/Avatar';
import {colors} from '@/theme';

interface ProfileHeaderCardProps {
  name: string;
  phone: string;
  email: string;
  avatarUrl: string | null;
  isUploadingAvatar: boolean;
  onPressAvatar: () => void;
}

export function ProfileHeaderCard({
  name,
  phone,
  email,
  avatarUrl,
  isUploadingAvatar,
  onPressAvatar,
}: ProfileHeaderCardProps): React.JSX.Element {
  return (
    <View className="bg-white rounded-2xl border border-slate-100 shadow-xs p-4 flex-row items-center gap-3.5">
      <View className="relative">
        <Avatar uri={avatarUrl} name={name} size={60} />
        <TouchableOpacity
          onPress={onPressAvatar}
          disabled={isUploadingAvatar}
          hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}
          accessibilityRole="button"
          accessibilityLabel="Ubah foto profil"
          className="absolute -right-0.5 -bottom-0.5 w-6 h-6 rounded-full bg-primary-500 border-2 border-white items-center justify-center">
          {isUploadingAvatar ? (
            <ActivityIndicator size="small" color={colors.neutral[0]} />
          ) : (
            <Icon icon={Pen} size={12} color={colors.neutral[0]} />
          )}
        </TouchableOpacity>
      </View>

      <View className="flex-1 min-w-0">
        <Text
          numberOfLines={1}
          className="text-base font-bold text-slate-900 mb-0.5">
          {name || 'Hamba Allah'}
        </Text>
        <Text numberOfLines={1} className="text-xs text-slate-500">
          {phone || '-'}
        </Text>
        <Text numberOfLines={1} className="text-xs text-slate-400">
          {email || '-'}
        </Text>
      </View>
    </View>
  );
}
