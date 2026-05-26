import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { NotificationItem } from '@/constants/notifications';
import { Color, FontFamily } from '@/constants/theme';

type NotificationCardProps = {
  notification: NotificationItem;
  stacked?: boolean;
  onPress?: (notification: NotificationItem) => void;
};

export function NotificationCard({ notification, onPress, stacked = false }: NotificationCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onPress?.(notification)}
      style={[styles.card, stacked ? styles.stackedCard : undefined]}>
      <Image contentFit="cover" source={notification.avatar} style={styles.avatar} />

      <View style={styles.body}>
        <Text numberOfLines={2} style={styles.message}>
          {notification.message}
        </Text>
        <Text style={styles.time}>{notification.time}</Text>
      </View>

      {notification.isUnread ? <View style={styles.unreadDot} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: '#E8EBF0',
    borderRadius: 12,
    flexDirection: 'row',
    minHeight: 104,
    overflow: 'visible',
    paddingHorizontal: 22,
    paddingVertical: 18,
  },
  stackedCard: {
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 8,
  },
  avatar: {
    borderRadius: 999,
    height: 62,
    width: 62,
  },
  body: {
    flex: 1,
    marginLeft: 24,
    paddingRight: 10,
  },
  message: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 18,
    lineHeight: 26,
  },
  time: {
    color: '#5F6775',
    fontFamily: FontFamily.poppins.medium,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 4,
  },
  unreadDot: {
    backgroundColor: Color.primary,
    borderRadius: 999,
    height: 18,
    position: 'absolute',
    right: -4,
    top: -7,
    width: 18,
  },
});
