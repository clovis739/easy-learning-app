import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Pressable, StyleSheet, View } from 'react-native';

import { Color } from '@/constants/theme';

type NextSlideButtonProps = {
  onPress: () => void;
};

export function NextSlideButton({ onPress }: NextSlideButtonProps) {
  return (
    <Pressable
      accessibilityLabel="Next onboarding slide"
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.outerRing, pressed ? styles.pressed : undefined]}>
      <View style={styles.button}>
        <FontAwesome color={Color.white} name="long-arrow-right" size={20} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  outerRing: {
    alignItems: 'center',
    borderColor: Color.primary,
    borderRadius: 999,
    borderRightWidth: 2,
    borderTopWidth: 2,
    height: 50,
    justifyContent: 'center',
    width: 50,
  },
  button: {
    alignItems: 'center',
    backgroundColor: Color.primary,
    borderRadius: 999,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  pressed: {
    opacity: 0.72,
  },
});
