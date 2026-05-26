import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { NotificationCard } from '@/components/notifications/notification-card';
import type { NotificationItem } from '@/constants/notifications';
import { Color, FontFamily } from '@/constants/theme';

type NotificationSectionProps = {
  isCollapsible?: boolean;
  isExpanded: boolean;
  notifications: NotificationItem[];
  onNotificationPress?: (notification: NotificationItem) => void;
  onToggle?: () => void;
  showStackPreview?: boolean;
  title: string;
};

export function NotificationSection({
  isCollapsible = true,
  isExpanded,
  notifications,
  onNotificationPress,
  onToggle,
  showStackPreview = false,
  title,
}: NotificationSectionProps) {
  if (notifications.length === 0) {
    return null;
  }

  return (
    <View style={styles.section}>
      {title ? (
        <Pressable
          accessibilityRole={isCollapsible ? 'button' : undefined}
          disabled={!isCollapsible}
          onPress={onToggle}
          style={styles.headingRow}>
          <Text style={styles.heading}>{title}</Text>
          {isCollapsible ? (
            <FontAwesome color="#111827" name={isExpanded ? 'angle-up' : 'angle-down'} size={30} />
          ) : null}
        </Pressable>
      ) : null}

      {isExpanded ? (
        <View style={[styles.list, title ? undefined : styles.listWithoutHeading]}>
          {notifications.map((notification, index) => (
            <View key={notification.id} style={styles.cardSlot}>
              {showStackPreview && index === 0 ? (
                <View pointerEvents="none" style={styles.stackPreview}>
                  <View style={[styles.stackLayer, styles.stackLayerOne]} />
                  <View style={[styles.stackLayer, styles.stackLayerTwo]} />
                </View>
              ) : null}
              <NotificationCard
                notification={notification}
                onPress={onNotificationPress}
                stacked={showStackPreview && index === 0}
              />
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 32,
  },
  headingRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 16,
    paddingHorizontal: 6,
  },
  heading: {
    color: Color.black,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 25,
    lineHeight: 34,
  },
  list: {
    gap: 24,
    marginTop: 26,
  },
  listWithoutHeading: {
    marginTop: 0,
  },
  cardSlot: {
    position: 'relative',
  },
  stackPreview: {
    bottom: -28,
    left: 28,
    position: 'absolute',
    right: 28,
  },
  stackLayer: {
    backgroundColor: '#E8EBF0',
    borderRadius: 12,
    height: 36,
    position: 'absolute',
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    width: '100%',
  },
  stackLayerOne: {
    top: 18,
  },
  stackLayerTwo: {
    left: 20,
    right: 20,
    top: 36,
    width: '90%',
  },
});
