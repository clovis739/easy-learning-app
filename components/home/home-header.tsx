import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image, type ImageSource } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Color, FontFamily } from '@/constants/theme';

type HomeHeaderProps = {
  avatar?: ImageSource;
  initials: string;
  name: string;
  notificationCount?: number;
  onDownloadsPress?: () => void;
  onNotificationsPress?: () => void;
  welcomeMessage: string;
};

const menuItems = ['My account', 'Downloads', 'Settings'];

export function HomeHeader({
  avatar,
  initials,
  name,
  notificationCount = 0,
  onDownloadsPress,
  onNotificationsPress,
  welcomeMessage,
}: HomeHeaderProps) {
  const insets = useSafeAreaInsets();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <View style={[styles.header, { paddingTop: insets.top + 24 }]}>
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
          <Text style={styles.welcome}>{welcomeMessage}</Text>
          <Text style={styles.name}>{name}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable
          accessibilityLabel={`${notificationCount} notifications`}
          accessibilityRole="button"
          onPress={onNotificationsPress}
          style={styles.iconButton}>
          <FontAwesome color={Color.black} name="bell-o" size={30} />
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
          style={styles.iconButton}>
          <FontAwesome color={Color.black} name={isMenuOpen ? 'times' : 'ellipsis-v'} size={30} />
        </Pressable>
      </View>

      {isMenuOpen ? (
        <View style={styles.menu}>
          {menuItems.map((item) => (
            <Pressable
              accessibilityRole="button"
              key={item}
              onPress={() => {
                if (item === 'Downloads') {
                  onDownloadsPress?.();
                  setIsMenuOpen(false);
                }
              }}
              style={styles.menuItem}>
              <Text style={styles.menuItemText}>{item}</Text>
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
  },
  iconButton: {
    alignItems: 'center',
    height: 42,
    justifyContent: 'center',
    width: 34,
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
    borderRadius: 12,
    minWidth: 172,
    paddingVertical: 8,
    position: 'absolute',
    right: 24,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 7,
    top: '78%',
  },
  menuItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  menuItemText: {
    color: Color.boldText,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 14,
    lineHeight: 20,
  },
});
