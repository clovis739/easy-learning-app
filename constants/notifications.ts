import type { ImageSource } from 'expo-image';

export type NotificationGroupKey = 'new' | 'earlier' | 'this-week';

export type NotificationItem = {
  id: string;
  group: NotificationGroupKey;
  message: string;
  time: string;
  isUnread: boolean;
  avatar: ImageSource;
};

export type NotificationGroup = {
  key: NotificationGroupKey;
  title: string;
  defaultExpanded: boolean;
};

export const notificationAvatar = require('@/assets/images/slide2.png');

export const profileAvatar = require('@/assets/images/slide2.png');

export const notificationGroups: NotificationGroup[] = [
  { key: 'new', title: 'New', defaultExpanded: true },
  { key: 'earlier', title: 'Earlier', defaultExpanded: true },
  { key: 'this-week', title: 'This Week', defaultExpanded: true },
];

// Mock records follow the API shape the screen expects, so a backend response can replace this array later.
export const notificationItems: NotificationItem[] = [
  {
    id: 'new-1',
    group: 'new',
    message: 'New past questions for C Programming available!',
    time: '20 Sec',
    isUnread: false,
    avatar: notificationAvatar,
  },
  {
    id: 'new-2',
    group: 'new',
    message: 'New past questions for C Programming available!',
    time: '4 days ago',
    isUnread: true,
    avatar: notificationAvatar,
  },
  {
    id: 'earlier-1',
    group: 'earlier',
    message: 'New past questions for C Programming available!',
    time: '4 days ago',
    isUnread: true,
    avatar: notificationAvatar,
  },
  {
    id: 'this-week-1',
    group: 'this-week',
    message: 'New past questions for C Programming available!',
    time: '4 days ago',
    isUnread: true,
    avatar: notificationAvatar,
  },
  {
    id: 'this-week-2',
    group: 'this-week',
    message: 'New past questions for C Programming available!',
    time: '4 days ago',
    isUnread: true,
    avatar: notificationAvatar,
  },
  {
    id: 'this-week-3',
    group: 'this-week',
    message: 'New past questions for C Programming available!',
    time: '4 days ago',
    isUnread: true,
    avatar: notificationAvatar,
  },
];
