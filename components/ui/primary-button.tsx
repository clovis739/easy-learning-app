import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';
import { useAppPreferences } from '@/contexts/app-preferences-context';

type PrimaryButtonProps = {
  children: ReactNode;
  disabled?: boolean;
  labelStyle?: StyleProp<TextStyle>;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
};

export function PrimaryButton({ children, disabled = false, labelStyle, onPress, style }: PrimaryButtonProps) {
  const { t } = useAppPreferences();

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        style,
        disabled ? styles.disabled : undefined,
        pressed ? styles.pressed : undefined,
      ]}>
      <Text style={[styles.label, labelStyle]}>{typeof children === 'string' ? t(children) : children}</Text>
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
