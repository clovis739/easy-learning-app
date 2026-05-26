import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image, type ImageSource } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Color, FontFamily } from '@/constants/theme';

type NotificationHeaderProps = {
  avatar: ImageSource;
  title: string;
};

export function NotificationHeader({ avatar, title }: NotificationHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.header, { paddingTop: insets.top + 42 }]}>
      <Pressable accessibilityLabel="Go back" accessibilityRole="button" onPress={() => router.back()} style={styles.backButton}>
        <FontAwesome color={Color.white} name="long-arrow-left" size={30} />
      </Pressable>

      <Text numberOfLines={1} style={styles.title}>
        {title}
      </Text>

      <Image contentFit="cover" source={avatar} style={styles.avatar} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    backgroundColor: Color.background,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 44,
    paddingHorizontal: 24,
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: Color.primary,
    borderRadius: 999,
    height: 58,
    justifyContent: 'center',
    width: 58,
  },
  title: {
    color: Color.black,
    flex: 1,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 32,
    lineHeight: 42,
    paddingHorizontal: 18,
    textAlign: 'center',
  },
  avatar: {
    borderRadius: 999,
    height: 58,
    width: 58,
  },
});
