import { StyleSheet, Text, View } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';

type AuthDividerProps = {
  label?: string;
};

export function AuthDivider({ label = 'Or' }: AuthDividerProps) {
  return (
    <View style={styles.row}>
      <View style={styles.line} />
      <Text style={styles.label}>{label}</Text>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 24,
  },
  line: {
    backgroundColor: '#D3D3D3',
    flex: 1,
    height: 1,
  },
  label: {
    color: Color.boldText,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 16,
    lineHeight: 24,
  },
});
