import { Image } from 'expo-image';
import { Pressable, StyleSheet } from 'react-native';

import { Color } from '@/constants/theme';

type FloatingAssistantButtonProps = {
  onPress?: () => void;
};

export function FloatingAssistantButton({ onPress }: FloatingAssistantButtonProps) {
  return (
    <Pressable accessibilityLabel="Open assistant" accessibilityRole="button" onPress={onPress} style={styles.button}>
      <Image contentFit="contain" source={require('@/assets/icons/Chatbot.png')} style={styles.icon} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: Color.primary,
    borderRadius: 999,
    bottom: 88,
    height: 76,
    justifyContent: 'center',
    position: 'absolute',
    right: 26,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
    width: 76,
    elevation: 8,
  },
  icon: {
    height: 42,
    width: 42,
  },
});
