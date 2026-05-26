import { StyleSheet, Text } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';

type OnboardingTitleProps = {
  afterHighlight?: string;
  beforeHighlight: string;
  highlight: string;
};

export function OnboardingTitle({
  afterHighlight,
  beforeHighlight,
  highlight,
}: OnboardingTitleProps) {
  return (
    <Text style={styles.title}>
      {beforeHighlight}
      <Text style={styles.highlight}>{highlight}</Text>
      {afterHighlight}
    </Text>
  );
}

const styles = StyleSheet.create({
  title: {
    color: '#151526',
    fontFamily: FontFamily.poppins.bold,
    fontSize: 26,
    letterSpacing: 0,
    lineHeight: 34,
  },
  highlight: {
    color: Color.primary,
  },
});
