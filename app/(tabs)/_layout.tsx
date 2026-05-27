import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { TabBarIcon } from '@/components/tabs/tab-bar-icon';
import { Color, FontFamily } from '@/constants/theme';
import { useAppPreferences, useAppThemeColors } from '@/contexts/app-preferences-context';

export default function TabLayout() {
  const { t } = useAppPreferences();
  const theme = useAppThemeColors();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Color.primary,
        tabBarInactiveTintColor: theme.text,
        animation: 'shift',
        transitionSpec: {
          animation: 'timing',
          config: {
            duration: 220,
          },
        },
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarLabelStyle: {
          fontFamily: FontFamily.poppins.medium,
          fontSize: 13,
          lineHeight: 18,
        },
        tabBarStyle: {
          backgroundColor: theme.background,
          borderTopColor: theme.border,
          height: 86,
          paddingBottom: 12,
          paddingTop: 10,
        },
        tabBarItemStyle: {
          position: 'relative',
        },
        sceneStyle: {
          backgroundColor: theme.background,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: t('Home'),
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon color={color} focused={focused} name="house.fill" />
          ),
        }}
      />
      <Tabs.Screen
        name="courses"
        options={{
          title: t('Courses'),
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon color={color} focused={focused} name="book.fill" />
          ),
        }}
      />
      <Tabs.Screen
        name="papers"
        options={{
          title: t('Papers'),
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon color={color} focused={focused} name="doc.text.fill" />
          ),
        }}
      />
      <Tabs.Screen
        name="corrections"
        options={{
          title: t('Corrections'),
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon color={color} focused={focused} name="checkmark.seal.fill" />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: t('Profile'),
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon color={color} focused={focused} name="person.fill" />
          ),
        }}
      />
    </Tabs>
  );
}
