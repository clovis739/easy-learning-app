import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
} from 'react-native-reanimated';

import { AnimatedLetter, getSplashAnimationDuration } from '@/components/splash/animated-letter';
import { Color, FontFamily } from '@/constants/theme';

type BrandSplashLogoProps = {
  onAnimationComplete: () => void;
};

const WORD_PREFIX = 'EasyLearn';
const WORD_SUFFIX = 'ing';
const LETTER_DELAY_MS = 95;

export function BrandSplashLogo({ onAnimationComplete }: BrandSplashLogoProps) {
  const circleScale = useSharedValue(0);
  const letters = [...WORD_PREFIX, ...WORD_SUFFIX];
  const circleDelay = WORD_PREFIX.length * LETTER_DELAY_MS - 30;

  useAnimatedCircle(circleScale, circleDelay);

  const circleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: circleScale.value }],
  }));

  return (
    <View style={styles.logoRow} accessibilityRole="image" accessibilityLabel="EasyLearning">
      <View style={styles.prefix}>
        {WORD_PREFIX.split('').map((letter, index) => (
          <AnimatedLetter
            key={`${letter}-${index}`}
            color={Color.primary}
            delay={index * LETTER_DELAY_MS}
            fontFamily={FontFamily.readexPro.bold}
            letter={letter}
          />
        ))}
      </View>

      <Animated.View style={[styles.circle, circleStyle]}>
        <View style={styles.suffix}>
          {WORD_SUFFIX.split('').map((letter, index) => {
            const absoluteIndex = WORD_PREFIX.length + index;

            return (
              <AnimatedLetter
                key={`${letter}-${absoluteIndex}`}
                color={Color.white}
                delay={absoluteIndex * LETTER_DELAY_MS}
                fontFamily={FontFamily.readexPro.bold}
                isLast={absoluteIndex === letters.length - 1}
                letter={letter}
                onComplete={() => {
                  setTimeout(onAnimationComplete, getSplashAnimationDuration(1));
                }}
              />
            );
          })}
        </View>
      </Animated.View>
    </View>
  );
}

function useAnimatedCircle(circleScale: SharedValue<number>, delay: number) {
  useEffect(() => {
    // The circle enters just before the final letters so the word and badge feel connected.
    circleScale.value = withDelay(delay, withSpring(1, { damping: 9, stiffness: 170 }));
  }, [circleScale, delay]);
}

const styles = StyleSheet.create({
  logoRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  prefix: {
    flexDirection: 'row',
    zIndex: 1,
  },
  circle: {
    alignItems: 'center',
    backgroundColor: '#FFC20A',
    borderRadius: 999,
    height: 78,
    justifyContent: 'center',
    marginLeft: -8,
    width: 78,
  },
  suffix: {
    flexDirection: 'row',
    marginLeft: 2,
  },
});
