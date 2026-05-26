import { Image, type ImageSource } from 'expo-image';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';

type SocialAuthButtonProps = {
  icon: ImageSource;
  label?: string;
  mode?: 'circle' | 'wide';
  onPress?: () => void;
};

export function SocialAuthButton({ icon, label, mode = 'circle', onPress }: SocialAuthButtonProps) {
  if (mode === 'wide') {
    return (
      <Pressable accessibilityRole="button" onPress={onPress} style={styles.wideButton}>
        <Text style={styles.wideLabel}>{label}</Text>
        <Image contentFit="contain" source={icon} style={styles.wideIcon} />
      </Pressable>
    );
  }

  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.circleButton}>
      <Image contentFit="contain" source={icon} style={styles.circleIcon} />
    </Pressable>
  );
}

export const socialIcons = {
  apple: require('@/assets/images/ic_baseline-apple.png'),
  google: require('@/assets/images/flat-color-icons_google.png'),
};

const styles = StyleSheet.create({
  circleButton: {
    alignItems: 'center',
    borderColor: '#CFCFCF',
    borderRadius: 999,
    borderWidth: 1,
    height: 48,
    justifyContent: 'center',
    width: 48,
  },
  circleIcon: {
    height: 24,
    width: 24,
  },
  wideButton: {
    alignItems: 'center',
    borderColor: '#CFCFCF',
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 14,
    height: 44,
    justifyContent: 'center',
    width: '100%',
  },
  wideIcon: {
    height: 24,
    width: 24,
  },
  wideLabel: {
    color: Color.boldText,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 17,
    lineHeight: 24,
  },
});
