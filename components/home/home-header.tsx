import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router, type Href } from 'expo-router';
import { Image, type ImageSource } from 'expo-image';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Color, FontFamily } from '@/constants/theme';
import { useAppPreferences, useAppThemeColors } from '@/contexts/app-preferences-context';

type HomeHeaderProps = {
  avatar?: ImageSource;
  initials: string;
  name: string;
  notificationCount?: number;
  onNotificationsPress?: () => void;
  welcomeMessage: string;
};

const menuItems = [
  { color: '#0B3B79', icon: 'user-circle-o' as const, label: 'Profile', route: '/profile' as Href },
  { color: '#0B3B79', icon: 'gear' as const, label: 'Settings', route: '/profile-settings' as Href },
  { color: '#0B3B79', icon: 'question-circle-o' as const, label: 'Help', route: '/help-support' as Href },
  { color: '#FF3D16', icon: 'sign-out' as const, label: 'Logout', route: '/sign-in' as Href },
];

export function HomeHeader({
  avatar,
  initials,
  name,
  notificationCount = 0,
  onNotificationsPress,
  welcomeMessage,
}: HomeHeaderProps) {
  const insets = useSafeAreaInsets();
  const { t } = useAppPreferences();
  const theme = useAppThemeColors();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <View style={[styles.header, { backgroundColor: theme.background, paddingTop: insets.top + 24 }]}>
      <View style={styles.profile}>
        <View style={styles.avatar}>
          {avatar ? (
            <Image contentFit="cover" source={avatar} style={styles.avatarImage} />
          ) : (
            <Text accessibilityLabel={`${initials} profile image placeholder`} style={styles.avatarText}>
              {initials}
            </Text>
          )}
        </View>
        <View>
          <Text style={[styles.welcome, { color: theme.mutedText }]}>{t(welcomeMessage)}</Text>
          <Text style={[styles.name, { color: theme.text }]}>{name}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable
          accessibilityLabel={`${notificationCount} notifications`}
          accessibilityRole="button"
          onPress={onNotificationsPress}
          style={styles.iconButton}>
          <FontAwesome color={theme.text} name="bell-o" size={30} />
          {notificationCount > 0 ? (
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationBadgeText}>{notificationCount > 99 ? '99+' : notificationCount}</Text>
            </View>
          ) : null}
        </Pressable>
        <Pressable
          accessibilityLabel={isMenuOpen ? 'Close options' : 'More options'}
          accessibilityRole="button"
          onPress={() => setIsMenuOpen((current) => !current)}
          style={[styles.iconButton, isMenuOpen ? styles.closeButton : undefined]}>
          <FontAwesome color={theme.text} name={isMenuOpen ? 'times' : 'ellipsis-v'} size={isMenuOpen ? 22 : 30} />
        </Pressable>
      </View>

      {isMenuOpen ? (
        <View style={[styles.menu, { backgroundColor: theme.card }]}>
          {menuItems.map((item) => (
            <Pressable
              accessibilityRole="button"
              key={item.label}
              onPress={() => {
                setIsMenuOpen(false);

                if (item.label === 'Logout') {
                  router.replace(item.route);
                  return;
                }

                router.push(item.route);
              }}
              style={styles.menuItem}>
              <FontAwesome color={item.color} name={item.icon} size={22} style={styles.menuIcon} />
              <Text style={[styles.menuItemText, { color: theme.text }, item.label === 'Logout' ? styles.logoutText : undefined]}>
                {t(item.label)}
              </Text>
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    backgroundColor: Color.background,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 24,
    paddingHorizontal: 24,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 6,
    zIndex: 2,
  },
  profile: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 16,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: '#E5E7EB',
    borderRadius: 999,
    height: 72,
    justifyContent: 'center',
    overflow: 'hidden',
    width: 72,
  },
  avatarImage: {
    height: '100%',
    width: '100%',
  },
  avatarText: {
    color: Color.primary,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 24,
    lineHeight: 32,
  },
  welcome: {
    color: Color.bodyText,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 16,
    lineHeight: 24,
  },
  name: {
    color: Color.boldText,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 34,
    lineHeight: 42,
  },
  actions: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 16,
    zIndex: 3,
  },
  iconButton: {
    alignItems: 'center',
    height: 42,
    justifyContent: 'center',
    width: 34,
  },
  closeButton: {
    backgroundColor: '#EDF7FF',
    borderRadius: 999,
    height: 50,
    width: 50,
    zIndex: 4,
  },
  notificationBadge: {
    alignItems: 'center',
    backgroundColor: '#FF4B0A',
    borderRadius: 999,
    minWidth: 19,
    height: 19,
    justifyContent: 'center',
    paddingHorizontal: 4,
    position: 'absolute',
    right: -7,
    top: 1,
  },
  notificationBadgeText: {
    color: Color.white,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 10,
    lineHeight: 13,
  },
  menu: {
    backgroundColor: Color.background,
    borderRadius: 10,
    minWidth: 166,
    marginTop: Platform.OS === 'web' ? 18 : 76,
    paddingHorizontal: 16,
    paddingVertical: 12,
    position: 'absolute',
    right: Platform.OS === 'web' ? 18 : 24,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 14,
    elevation: 9,
    top: Platform.OS === 'web' ? 108 : '100%',
    zIndex: 1,
  },
  menuItem: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 16,
    paddingVertical: 9,
  },
  menuIcon: {
    width: 28,
  },
  menuItemText: {
    color: Color.boldText,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 18,
    lineHeight: 26,
  },
  logoutText: {
    color: '#FF3D16',
  },
});
