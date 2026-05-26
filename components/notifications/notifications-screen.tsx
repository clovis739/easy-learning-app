import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { NotificationHeader } from '@/components/notifications/notification-header';
import { NotificationMenu } from '@/components/notifications/notification-menu';
import { NotificationSection } from '@/components/notifications/notification-section';
import {
  notificationGroups,
  notificationItems,
  profileAvatar,
  type NotificationGroupKey,
  type NotificationItem,
} from '@/constants/notifications';
import { Color, FontFamily } from '@/constants/theme';

export function NotificationsScreen() {
  const [items, setItems] = useState(notificationItems);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Record<NotificationGroupKey, boolean>>({
    new: true,
    earlier: true,
    'this-week': true,
  });

  // Keep grouping outside the render markup so backend data can be dropped into the same shape.
  const groupedNotifications = useMemo(() => {
    return notificationGroups.map((group) => ({
      ...group,
      items: items.filter((item) => item.group === group.key),
    }));
  }, [items]);

  function markNotificationRead(notification: NotificationItem) {
    setItems((current) =>
      current.map((item) => (item.id === notification.id ? { ...item, isUnread: false } : item)),
    );
  }

  function toggleSection(groupKey: NotificationGroupKey) {
    setExpandedSections((current) => ({ ...current, [groupKey]: !current[groupKey] }));
  }

  return (
    <View style={styles.screen}>
      <NotificationHeader avatar={profileAvatar} title="Notifications" />

      <View style={styles.toolbar}>
        <Text style={styles.toolbarTitle}>New</Text>
        <Pressable
          accessibilityLabel={isMenuOpen ? 'Close notification actions' : 'Open notification actions'}
          accessibilityRole="button"
          onPress={() => setIsMenuOpen((current) => !current)}
          style={styles.menuButton}>
          <FontAwesome color="#111827" name={isMenuOpen ? 'times' : 'ellipsis-v'} size={30} />
        </Pressable>
      </View>

      {isMenuOpen ? (
        <>
          <Pressable
            accessibilityLabel="Close notification actions"
            accessibilityRole="button"
            onPress={() => setIsMenuOpen(false)}
            style={styles.menuBackdrop}
          />
          <NotificationMenu
            onDelete={() => {
              setItems([]);
              setIsMenuOpen(false);
            }}
            onMarkAllRead={() => {
              setItems((current) => current.map((item) => ({ ...item, isUnread: false })));
              setIsMenuOpen(false);
            }}
            onSettings={() => setIsMenuOpen(false)}
          />
        </>
      ) : null}

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {groupedNotifications.map((group) => (
          <NotificationSection
            key={group.key}
            isCollapsible={group.key !== 'new'}
            isExpanded={group.key === 'new' ? true : expandedSections[group.key]}
            notifications={group.items}
            onNotificationPress={markNotificationRead}
            onToggle={() => toggleSection(group.key)}
            showStackPreview={group.key === 'earlier'}
            title={group.key === 'new' ? '' : group.title}
          />
        ))}

        {items.length === 0 ? <Text style={styles.emptyText}>No notifications yet.</Text> : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: Color.background,
    flex: 1,
  },
  toolbar: {
    alignItems: 'center',
    backgroundColor: Color.background,
    elevation: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 94,
    paddingHorizontal: 24,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    zIndex: 4,
  },
  toolbarTitle: {
    color: Color.black,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 25,
    lineHeight: 34,
  },
  menuButton: {
    alignItems: 'center',
    height: 48,
    justifyContent: 'center',
    width: 48,
  },
  content: {
    paddingBottom: 42,
    paddingHorizontal: 16,
    paddingTop: 18,
  },
  menuBackdrop: {
    backgroundColor: 'rgba(255, 255, 255, 0.64)',
    bottom: 0,
    left: 0,
    position: 'absolute',
    right: 0,
    top: 284,
    zIndex: 3,
  },
  emptyText: {
    color: Color.bodyText,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 16,
    lineHeight: 24,
    marginTop: 42,
    textAlign: 'center',
  },
});
