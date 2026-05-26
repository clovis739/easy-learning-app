import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';

type PrimaryButtonProps = {
  children: ReactNode;
  disabled?: boolean;
  onPress: () => void;
};

export function PrimaryButton({ children, disabled = false, onPress }: PrimaryButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        disabled ? styles.disabled : undefined,
        pressed ? styles.pressed : undefined,
      ]}>
      <Text style={styles.label}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: Color.primary,
    borderRadius: 999,
    justifyContent: 'center',
    minHeight: 52,
    paddingHorizontal: 24,
  },
  label: {
    color: Color.white,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 20,
    letterSpacing: 0,
    lineHeight: 28,
  },
  pressed: {
    opacity: 0.76,
  },
  disabled: {
    opacity: 0.52,
  },
});
