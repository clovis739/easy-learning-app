import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PageTitleHeader } from '@/components/navigation/page-title-header';
import { Color, FontFamily } from '@/constants/theme';
import { useAppPreferences, useAppThemeColors } from '@/contexts/app-preferences-context';

const settingsItems = [
  { title: 'Profile', icon: 'user-circle-o', route: '/edit-profile' },
  { title: 'Notifications', icon: 'bell-o', route: '/notification-settings' },
  { title: 'App Appearance', icon: 'eye', route: '/app-appearance' },
  { title: 'Help & Support', icon: 'question-circle-o', route: '/help-support' },
  { title: 'Delete Account', icon: 'user-times', route: '/account-security', danger: true },
] as const;

export function SettingsScreen() {
  const { t } = useAppPreferences();
  const theme = useAppThemeColors();

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <PageTitleHeader title="Settings" />
      <View style={styles.content}>
        {settingsItems.map((item) => (
          <Pressable accessibilityRole="button" key={item.title} onPress={() => router.push(item.route)} style={styles.row}>
            <View style={[styles.iconCircle, { backgroundColor: theme.iconSurface }]}>
              <FontAwesome color={'danger' in item && item.danger ? '#FF3B0A' : Color.primary} name={item.icon} size={19} />
            </View>
            <Text style={[styles.label, { color: theme.text }, 'danger' in item && item.danger ? styles.dangerText : undefined]}>
              {t(item.title)}
            </Text>
            <FontAwesome color={Color.primary} name="angle-right" size={24} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export function RateUsScreen() {
  const theme = useAppThemeColors();

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <PageTitleHeader title="Rate Us" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: Color.background,
    flex: 1,
  },
  content: {
    paddingHorizontal: 28,
    paddingTop: 42,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: 58,
  },
  iconCircle: {
    alignItems: 'center',
    backgroundColor: '#EEF6FF',
    borderRadius: 999,
    height: 34,
    justifyContent: 'center',
    marginRight: 26,
    width: 34,
  },
  label: {
    color: Color.black,
    flex: 1,
    fontFamily: FontFamily.poppins.semiBold,
    fontSize: 14,
    lineHeight: 20,
  },
  dangerText: {
    color: '#FF3B0A',
  },
});
