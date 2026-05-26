import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import Animated, { SlideInRight, SlideOutLeft } from 'react-native-reanimated';

import { OnboardingCard } from '@/components/onboarding/onboarding-card';
import type { OnboardingSlide as OnboardingSlideData } from '@/constants/onboarding';

type OnboardingSlideProps = {
  activeIndex: number;
  onNext: () => void;
  slide: OnboardingSlideData;
  slideCount: number;
};

export function OnboardingSlide({
  activeIndex,
  onNext,
  slide,
  slideCount,
}: OnboardingSlideProps) {
  const card = (
    <OnboardingCard
      activeIndex={activeIndex}
      body={slide.body}
      highlight={slide.highlight}
      onNext={onNext}
      slideCount={slideCount}
      titleAfterHighlight={slide.titleAfterHighlight}
      titleBeforeHighlight={slide.titleBeforeHighlight}
      variant={slide.imagePlacement === 'bottom' ? 'top' : 'bottom'}
    />
  );

  const image = (
    <View style={slide.imagePlacement === 'bottom' ? styles.bottomImageWrap : styles.topImageWrap}>
      <Image
        contentFit="contain"
        source={slide.image}
        style={slide.imagePlacement === 'bottom' ? styles.bottomImage : styles.topImage}
      />
    </View>
  );

  return (
    <Animated.View
      key={activeIndex}
      entering={SlideInRight.springify().damping(18).stiffness(120)}
      exiting={SlideOutLeft.duration(220)}
      style={styles.slide}>
      {slide.imagePlacement === 'bottom' ? (
        <>
          {card}
          {image}
        </>
      ) : (
        <>
          {image}
          {card}
        </>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  slide: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topImageWrap: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 18,
  },
  topImage: {
    height: '78%',
    maxHeight: 390,
    width: '100%',
  },
  bottomImageWrap: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 22,
  },
  bottomImage: {
    height: '96%',
    width: '100%',
  },
});
