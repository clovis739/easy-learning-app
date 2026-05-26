import { useEffect } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

type AnimatedLetterProps = {
  color: string;
  delay: number;
  fontFamily: string;
  isLast?: boolean;
  letter: string;
  onComplete?: () => void;
};

const LETTER_HOLD_MS = 450;

export function AnimatedLetter({
  color,
  delay,
  fontFamily,
  isLast = false,
  letter,
  onComplete,
}: AnimatedLetterProps) {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.3);
  const translateY = useSharedValue(18);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1, { duration: 90 }));
    translateY.value = withDelay(
      delay,
      withSequence(
        withSpring(-12, { damping: 7, stiffness: 220 }),
        withSpring(0, { damping: 8, stiffness: 180 })
      )
    );
    scale.value = withDelay(
      delay,
      withSequence(
        withSpring(1.18, { damping: 6, stiffness: 220 }),
        withSpring(1, { damping: 9, stiffness: 180 }, (finished) => {
          if (finished && isLast && onComplete) {
            runOnJS(onComplete)();
          }
        })
      )
    );
  }, [delay, isLast, onComplete, opacity, scale, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
  }));

  if (letter === ' ') {
    return <Text style={styles.space}> </Text>;
  }

  return (
    <Animated.Text style={[styles.letter, { color, fontFamily }, animatedStyle]}>
      {letter}
    </Animated.Text>
  );
}

export function getSplashAnimationDuration(letterCount: number) {
  return (letterCount - 1) * 95 + LETTER_HOLD_MS;
}

const styles = StyleSheet.create({
  letter: {
    fontSize: 44,
    letterSpacing: 0,
    lineHeight: 58,
  },
  space: {
    width: 8,
  },
});
