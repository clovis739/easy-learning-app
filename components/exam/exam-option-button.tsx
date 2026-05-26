import { Pressable, StyleSheet, Text } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';

type ExamOptionButtonProps = {
  isActive: boolean;
  label: string;
  onPress: () => void;
};

export function ExamOptionButton({ isActive, label, onPress }: ExamOptionButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isActive }}
      onPress={onPress}
      style={[styles.button, isActive ? styles.activeButton : styles.inactiveButton]}>
      <Text style={[styles.label, isActive ? styles.activeLabel : styles.inactiveLabel]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: 8,
    height: 74,
    justifyContent: 'center',
    width: 140,
  },
  activeButton: {
    backgroundColor: '#3EA0EE',
    borderColor: '#3EA0EE',
    borderWidth: 1,
  },
  inactiveButton: {
    backgroundColor: Color.background,
    borderColor: '#CFCFCF',
    borderWidth: 2,
  },
  label: {
    fontFamily: FontFamily.poppins.bold,
    fontSize: 24,
    lineHeight: 32,
  },
  activeLabel: {
    color: Color.white,
  },
  inactiveLabel: {
    color: Color.boldText,
  },
});
