import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';

type RecoveryFooterProps = {
  actionLabel: string;
  label: string;
  onPress: () => void;
};

export function RecoveryFooter({ actionLabel, label, onPress }: RecoveryFooterProps) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.or}>Or</Text>
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <Pressable accessibilityRole="button" onPress={onPress}>
          <Text style={styles.action}>{actionLabel}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    gap: 18,
  },
  or: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 16,
    lineHeight: 24,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  label: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 15,
    lineHeight: 22,
  },
  action: {
    color: Color.primary,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 15,
    lineHeight: 22,
    textDecorationLine: 'underline',
  },
});
