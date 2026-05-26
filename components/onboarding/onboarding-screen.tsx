import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { OnboardingSlide } from '@/components/onboarding/onboarding-slide';
import { Color, FontFamily } from '@/constants/theme';
import { onboardingSlides } from '@/constants/onboarding';

const AUTO_SLIDE_MS = 5000;

export function OnboardingScreen() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = onboardingSlides[activeIndex];
  const isLastSlide = activeIndex === onboardingSlides.length - 1;

  const finishOnboarding = useCallback(() => {
    router.replace('/welcome');
  }, []);

  const handleNext = useCallback(() => {
    if (isLastSlide) {
      finishOnboarding();
      return;
    }

    setActiveIndex((currentIndex) => currentIndex + 1);
  }, [finishOnboarding, isLastSlide]);

  useEffect(() => {
    // If the user pauses, continue the onboarding carousel after five seconds.
    const timer = setTimeout(handleNext, AUTO_SLIDE_MS);

    return () => clearTimeout(timer);
  }, [activeIndex, handleNext]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.skipWrap}>
        <Pressable accessibilityRole="button" onPress={finishOnboarding} hitSlop={12}>
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>
      </View>

      <OnboardingSlide
        activeIndex={activeIndex}
        onNext={handleNext}
        slide={activeSlide}
        slideCount={onboardingSlides.length}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: Color.background,
    flex: 1,
  },
  skipWrap: {
    alignItems: 'flex-end',
    left: 0,
    paddingHorizontal: 22,
    paddingTop: 54,
    position: 'absolute',
    right: 0,
    top: 0,
    zIndex: 10,
  },
  skipText: {
    color: Color.boldText,
    fontFamily: FontFamily.poppins.semiBold,
    fontSize: 16,
    lineHeight: 24,
  },
});
