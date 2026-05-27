import { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';

import { PageTitleHeader } from '@/components/navigation/page-title-header';
import { Color, FontFamily } from '@/constants/theme';
import { useAppPreferences, useAppThemeColors } from '@/contexts/app-preferences-context';

const sections = [
  { title: 'Common', items: ['General Notification', 'Sound', 'Vibrate'] },
  { title: 'System & services update', items: ['App updates', 'Bill Reminder', 'Payment Request'] },
  { title: 'Others', items: ['New Service Available', 'New Tips Available'] },
];

export function NotificationSettingsScreen() {
  const { t } = useAppPreferences();
  const theme = useAppThemeColors();
  const [settings, setSettings] = useState<Record<string, boolean>>({
    'General Notification': true,
    Sound: true,
    Vibrate: true,
    'Bill Reminder': true,
    'New Service Available': true,
    'New Tips Available': true,
  });

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <PageTitleHeader title="Notifications" />
      <View style={styles.content}>
        {sections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={[styles.heading, { color: theme.text }]}>{t(section.title)}</Text>
            {section.items.map((item) => (
              <View key={item} style={styles.row}>
                <Text style={[styles.label, { color: theme.text }]}>{t(item)}</Text>
                <Switch
                  onValueChange={(value) => setSettings((current) => ({ ...current, [item]: value }))}
                  thumbColor={Color.white}
                  trackColor={{ false: '#D1CDCD', true: Color.primary }}
                  value={Boolean(settings[item])}
                />
              </View>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: Color.background,
    flex: 1,
  },
  content: {
    paddingHorizontal: 34,
    paddingTop: 20,
  },
  section: {
    borderBottomColor: '#EFEFEF',
    borderBottomWidth: 1,
    paddingBottom: 14,
    paddingTop: 16,
  },
  heading: {
    color: Color.black,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 18,
    lineHeight: 26,
    marginBottom: 12,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 44,
  },
  label: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 16,
    lineHeight: 24,
  },
});
