import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Color, FontFamily } from '@/constants/theme';
import { useAppPreferences, useAppThemeColors } from '@/contexts/app-preferences-context';

type PapersHeaderProps = {
  notificationCount?: number;
  onMenuPress: () => void;
  onNotificationsPress: () => void;
  title: string;
};

export function PapersHeader({ notificationCount = 0, onMenuPress, onNotificationsPress, title }: PapersHeaderProps) {
  const insets = useSafeAreaInsets();
  const { t } = useAppPreferences();
  const theme = useAppThemeColors();

  return (
    <View style={[styles.header, { backgroundColor: theme.background, paddingTop: insets.top + 42 }]}>
      <Pressable accessibilityLabel="Go back" accessibilityRole="button" onPress={() => router.back()} style={styles.backButton}>
        <FontAwesome color={Color.white} name="long-arrow-left" size={30} />
      </Pressable>

      <Text numberOfLines={1} style={[styles.title, { color: theme.text }]}>
        {t(title)}
      </Text>

      <View style={styles.actions}>
        <Pressable
          accessibilityLabel={`${notificationCount} notifications`}
          accessibilityRole="button"
          onPress={onNotificationsPress}
          style={styles.iconButton}>
          <FontAwesome color={theme.text} name="bell-o" size={30} />
          {notificationCount > 0 ? <View style={styles.notificationDot} /> : null}
        </Pressable>
        <Pressable accessibilityLabel="Open paper options" accessibilityRole="button" onPress={onMenuPress} style={styles.iconButton}>
          <FontAwesome color={theme.text} name="ellipsis-v" size={30} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    backgroundColor: Color.background,
    elevation: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 38,
    paddingHorizontal: 24,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    zIndex: 2,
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
    fontSize: 30,
    lineHeight: 40,
    paddingHorizontal: 18,
    textAlign: 'center',
  },
  actions: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  iconButton: {
    alignItems: 'center',
    height: 42,
    justifyContent: 'center',
    width: 34,
  },
  notificationDot: {
    backgroundColor: '#FF4B0A',
    borderRadius: 999,
    height: 14,
    position: 'absolute',
    right: -1,
    top: 3,
    width: 14,
  },
});
