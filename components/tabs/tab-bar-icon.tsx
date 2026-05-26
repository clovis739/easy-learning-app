import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { IconSymbol } from '@/components/ui/icon-symbol';
import { Color } from '@/constants/theme';

type TabBarIconProps = {
  color: string;
  focused: boolean;
  name: React.ComponentProps<typeof IconSymbol>['name'];
};

export function TabBarIcon({ color, focused, name }: TabBarIconProps) {
  const focusProgress = useSharedValue(focused ? 1 : 0);

  useEffect(() => {
    focusProgress.value = withTiming(focused ? 1 : 0, { duration: 180 });
  }, [focusProgress, focused]);

  const wrapStyle = useAnimatedStyle(() => ({
    transform: [{ scale: withSpring(focused ? 1.08 : 1, { damping: 13, stiffness: 180 }) }],
  }));

  const lineStyle = useAnimatedStyle(() => ({
    opacity: focusProgress.value,
    transform: [{ scaleX: focusProgress.value }],
  }));

  return (
    <Animated.View style={[styles.wrap, wrapStyle]}>
      <Animated.View style={[styles.activeLine, lineStyle]} />
      <IconSymbol color={color} name={name} size={24} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 32,
    width: 64,
  },
  activeLine: {
    backgroundColor: Color.primary,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    height: 4,
    position: 'absolute',
    top: -9,
    width: 56,
  },
});
