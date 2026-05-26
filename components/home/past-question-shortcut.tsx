import { Image, type ImageSource } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';

type PastQuestionShortcutProps = {
  icon: ImageSource;
  isActive: boolean;
  onPress: () => void;
  title: string;
};

export function PastQuestionShortcut({ icon, isActive, onPress, title }: PastQuestionShortcutProps) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.wrap}>
      <View style={[styles.iconCircle, isActive ? styles.activeCircle : undefined]}>
        <Image contentFit="contain" source={icon} style={styles.icon} />
      </View>
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        ellipsizeMode="clip"
        minimumFontScale={0.78}
        style={[styles.label, isActive ? styles.activeLabel : undefined]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    gap: 10,
    width: 104,
  },
  icon: {
    height: 38,
    width: 38,
  },
  iconCircle: {
    alignItems: 'center',
    backgroundColor: '#F5F1F1',
    borderRadius: 999,
    height: 82,
    justifyContent: 'center',
    width: 82,
  },
  activeCircle: {
    backgroundColor: '#D6ECFF',
  },
  label: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 13,
    includeFontPadding: false,
    lineHeight: 20,
    textAlign: 'center',
    width: '100%',
  },
  activeLabel: {
    fontFamily: FontFamily.poppins.bold,
  },
});
