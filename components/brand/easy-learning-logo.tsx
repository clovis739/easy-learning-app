import { StyleSheet, Text, View } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';

type EasyLearningLogoProps = {
  color?: string;
  size?: 'sm' | 'md' | 'lg';
};

export function EasyLearningLogo({ color = Color.primary, size = 'md' }: EasyLearningLogoProps) {
  const textStyle = size === 'lg' ? styles.largeText : styles.mediumText;
  const badgeStyle = size === 'lg' ? styles.largeBadge : styles.mediumBadge;
  const resolvedTextStyle = size === 'sm' ? styles.smallText : textStyle;
  const resolvedBadgeStyle = size === 'sm' ? styles.smallBadge : badgeStyle;

  return (
    <View style={styles.row} accessibilityRole="image" accessibilityLabel="EasyLearning">
      <Text style={[styles.text, resolvedTextStyle, { color }]}>EasyLearn</Text>
      <View style={[styles.badge, resolvedBadgeStyle]}>
        <Text style={[styles.text, resolvedTextStyle, styles.badgeText]}>ing</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  text: {
    fontFamily: FontFamily.readexPro.bold,
    letterSpacing: 0,
  },
  smallText: {
    fontSize: 34,
    lineHeight: 42,
  },
  mediumText: {
    fontSize: 42,
    lineHeight: 52,
  },
  largeText: {
    fontSize: 56,
    lineHeight: 66,
  },
  badge: {
    alignItems: 'center',
    backgroundColor: '#FFC20A',
    borderRadius: 999,
    justifyContent: 'center',
    marginLeft: 4,
  },
  smallBadge: {
    height: 58,
    width: 58,
  },
  mediumBadge: {
    height: 72,
    width: 72,
  },
  largeBadge: {
    height: 96,
    width: 96,
  },
  badgeText: {
    color: '#343434',
    marginLeft: 2,
  },
});
