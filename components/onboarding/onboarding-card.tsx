import { StyleSheet, Text, View } from 'react-native';

import { NextSlideButton } from '@/components/onboarding/next-slide-button';
import { OnboardingTitle } from '@/components/onboarding/onboarding-title';
import { PaginationDots } from '@/components/onboarding/pagination-dots';
import { Color, FontFamily } from '@/constants/theme';

type OnboardingCardProps = {
  activeIndex: number;
  body: string;
  highlight: string;
  onNext: () => void;
  slideCount: number;
  titleAfterHighlight?: string;
  titleBeforeHighlight: string;
  variant: 'bottom' | 'top';
};

export function OnboardingCard({
  activeIndex,
  body,
  highlight,
  onNext,
  slideCount,
  titleAfterHighlight,
  titleBeforeHighlight,
  variant,
}: OnboardingCardProps) {
  return (
    <View style={[styles.card, variant === 'top' ? styles.topCard : styles.bottomCard]}>
      <View style={styles.copy}>
        <OnboardingTitle
          afterHighlight={titleAfterHighlight}
          beforeHighlight={titleBeforeHighlight}
          highlight={highlight}
        />
        <Text style={styles.body}>{body}</Text>
      </View>

      <View style={styles.controls}>
        <PaginationDots activeIndex={activeIndex} count={slideCount} />
        <NextSlideButton onPress={onNext} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Color.background,
    paddingHorizontal: 20,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: -12 },
    shadowOpacity: 0.1,
    shadowRadius: 28,
  },
  topCard: {
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    minHeight: 414,
    paddingBottom: 76,
    paddingTop: 132,
  },
  bottomCard: {
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    minHeight: 330,
    paddingBottom: 48,
    paddingTop: 46,
  },
  copy: {
    gap: 9,
  },
  body: {
    color: '#ADADAD',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 15,
    lineHeight: 22,
  },
  controls: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 50,
  },
});
