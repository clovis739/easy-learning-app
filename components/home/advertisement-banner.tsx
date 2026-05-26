import { StyleSheet, Text, View } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';

export function AdvertisementBanner() {
  return (
    <View style={styles.banner}>
      <Text style={styles.text}>Panneau publicitaire</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    alignItems: 'center',
    backgroundColor: Color.primary,
    borderRadius: 24,
    height: 210,
    justifyContent: 'center',
    marginTop: 56,
  },
  text: {
    color: Color.white,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 29,
    lineHeight: 38,
    textAlign: 'center',
  },
});
