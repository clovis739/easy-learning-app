import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';

type AuthFooterLinkProps = {
  actionLabel: string;
  label: string;
  onPress: () => void;
};

export function AuthFooterLink({ actionLabel, label, onPress }: AuthFooterLinkProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Pressable accessibilityRole="button" onPress={onPress}>
        <Text style={styles.action}>{actionLabel}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  label: {
    color: Color.boldText,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 16,
    lineHeight: 24,
  },
  action: {
    color: Color.primary,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 16,
    lineHeight: 24,
    textDecorationLine: 'underline',
  },
});
