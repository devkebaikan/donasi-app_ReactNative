import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StatusBar,
  Share as RNShare,
  StyleSheet,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {AltArrowLeft, Share} from '@solar-icons/react-native/Linear';
import {Icon} from '@/components/ui/Icon';
import {colors} from '@/theme';

interface TransparentScrollHeaderProps {
  title: string;
  isScrolled?: boolean;
  alwaysSolid?: boolean;
  belowStatusBar?: boolean;
  onBack?: () => void;
  onShare?: boolean | (() => void);
  shareUrl?: string;
  onPressShare?: () => void;
  centerSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
  hideRightSpacer?: boolean;
}

/**
 * Reusable header mengacu pada `Header.astro` (`type="title"` & `type="search"`):
 * - Sebelum scroll: transparan dengan tombol bulat putih semi-transparan (`bg-white/80`) & judul tersembunyi.
 * - Setelah scroll / `alwaysSolid`: solid `primary[500]` dengan shadow, teks putih, dan judul muncul smooth.
 */
export function TransparentScrollHeader({
  title,
  isScrolled = false,
  alwaysSolid = false,
  belowStatusBar = false,
  onBack,
  onShare = false,
  shareUrl = 'https://beramalbersama.com',
  onPressShare,
  centerSlot,
  rightSlot,
  hideRightSpacer = false,
}: TransparentScrollHeaderProps): React.JSX.Element {
  const insets = useSafeAreaInsets();
  const solid = alwaysSolid || isScrolled;
  const progress = useRef(new Animated.Value(solid ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: solid ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [solid, progress]);

  const headerBg = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(30, 184, 177, 0)', colors.primary[500]],
  });

  const buttonBg = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(255, 255, 255, 0.85)', 'rgba(255, 255, 255, 0)'],
  });

  const iconColor = solid ? colors.neutral[0] : colors.primary[600];

  const showShare = Boolean(onShare);

  function handleSharePress(): void {
    if (typeof onShare === 'function') {
      onShare();
      return;
    }
    if (onPressShare) {
      onPressShare();
      return;
    }
    RNShare.share({
      title,
      message: `${title}\n${shareUrl}`,
      url: shareUrl,
    }).catch(() => {});
  }

  const renderRight = (): React.JSX.Element | null => {
    if (rightSlot) {
      return <>{rightSlot}</>;
    }
    if (showShare) {
      return (
        <Animated.View style={[styles.circleBtnWrap, {backgroundColor: buttonBg}]}>
          <TouchableOpacity
            onPress={handleSharePress}
            activeOpacity={0.75}
            className="w-10 h-10 rounded-full items-center justify-center"
            accessibilityRole="button"
            accessibilityLabel="Bagikan">
            <Icon icon={Share} size={20} color={iconColor} />
          </TouchableOpacity>
        </Animated.View>
      );
    }
    if (hideRightSpacer) {
      return null;
    }
    return <View className="w-10 h-10" />;
  };

  return (
    <>
      <StatusBar
        translucent
        backgroundColor={belowStatusBar ? colors.primary[500] : 'transparent'}
        barStyle={belowStatusBar || solid ? 'light-content' : 'dark-content'}
      />
      {belowStatusBar ? (
        <View
          style={{height: insets.top, backgroundColor: colors.primary[500]}}
          className="absolute top-0 left-0 right-0 z-50"
        />
      ) : null}
      <Animated.View
        style={[
          styles.header,
          solid && styles.headerShadow,
          {
            top: belowStatusBar ? insets.top : 0,
            paddingTop: belowStatusBar ? 0 : insets.top,
            height: belowStatusBar ? 56 : insets.top + 56,
            backgroundColor: headerBg,
          },
        ]}>
        <View className="flex-row items-center justify-between px-4 h-[56px]">
          {onBack ? (
            <Animated.View
              style={[styles.circleBtnWrap, {backgroundColor: buttonBg}]}>
              <TouchableOpacity
                onPress={onBack}
                activeOpacity={0.75}
                className="w-10 h-10 rounded-full items-center justify-center"
                accessibilityRole="button"
                accessibilityLabel="Kembali">
                <Icon icon={AltArrowLeft} size={24} color={iconColor}  />
              </TouchableOpacity>
            </Animated.View>
          ) : (
            <View className="w-10 h-10" />
          )}

          {centerSlot ? (
            <View className="flex-1 ml-2">{centerSlot}</View>
          ) : (
            <Animated.View style={[styles.titleWrap, {opacity: progress}]}>
              <Text
                className="text-[16px] font-semibold text-white"
                numberOfLines={1}
                ellipsizeMode="tail">
                {title}
              </Text>
            </Animated.View>
          )}

          {renderRight()}
        </View>
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
  },
  headerShadow: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.14,
    shadowRadius: 6,
    elevation: 6,
  },
  circleBtnWrap: {
    width: 40,
    height: 40,
    borderRadius: 20, 
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleWrap: {
    flex: 1,
    paddingHorizontal: 12,
  },
});
