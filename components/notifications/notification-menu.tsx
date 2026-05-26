import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';

type NotificationMenuProps = {
  onDelete: () => void;
  onMarkAllRead: () => void;
  onSettings: () => void;
};

export function NotificationMenu({ onDelete, onMarkAllRead, onSettings }: NotificationMenuProps) {
  return (
    <View style={styles.menu}>
      <Pressable accessibilityRole="button" onPress={onDelete} style={styles.menuItem}>
        <Text style={styles.menuText}>Delete</Text>
      </Pressable>
      <View style={styles.divider} />
      <Pressable accessibilityRole="button" onPress={onMarkAllRead} style={styles.menuItem}>
        <Text style={styles.menuText}>Mark all as Read</Text>
      </Pressable>
      <View style={styles.divider} />
      <Pressable accessibilityRole="button" onPress={onSettings} style={styles.menuItem}>
        <Text style={styles.menuText}>Settings</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  menu: {
    backgroundColor: Color.background,
    borderRadius: 18,
    elevation: 20,
    paddingHorizontal: 22,
    paddingVertical: 18,
    position: 'absolute',
    right: 42,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.22,
    shadowRadius: 32,
    top: 304,
    width: 250,
    zIndex: 5,
  },
  menuItem: {
    alignItems: 'center',
    minHeight: 48,
    justifyContent: 'center',
  },
  menuText: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 24,
    lineHeight: 34,
  },
  divider: {
    backgroundColor: '#E2E7EE',
    height: 1,
  },
});
