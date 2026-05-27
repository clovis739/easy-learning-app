import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState } from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import { PageTitleHeader } from '@/components/navigation/page-title-header';
import { Color, FontFamily } from '@/constants/theme';

const toggleRows = ['Biometric ID', 'Face ID', 'SMS Authenticator', 'Google Authenticator'] as const;
const actionRows = [
  { title: 'Change Password' },
  { title: 'Deactivate Account', note: 'Temporarily deactivate your account\nEasy activate it when needed again.' },
  { title: 'Delete Account', note: 'Permanently delete your account and\ndata, proceed with caution.', danger: true },
] as const;

export function AccountSecurityScreen() {
  const [enabledRows, setEnabledRows] = useState<Record<string, boolean>>({ 'Face ID': true });

  return (
    <View style={styles.screen}>
      <PageTitleHeader title="Account Security" />
      <View style={styles.content}>
        {toggleRows.map((row) => (
          <View key={row} style={styles.row}>
            <Text style={styles.label}>{row}</Text>
            <Switch
              onValueChange={(value) => setEnabledRows((current) => ({ ...current, [row]: value }))}
              thumbColor={Color.white}
              trackColor={{ false: '#D1CDCD', true: Color.primary }}
              value={Boolean(enabledRows[row])}
            />
          </View>
        ))}

        {actionRows.map((row) => (
          <Pressable accessibilityRole="button" key={row.title} style={styles.actionRow}>
            <View style={styles.actionCopy}>
              <Text style={[styles.label, 'danger' in row && row.danger ? styles.dangerText : undefined]}>
                {row.title}
              </Text>
              {'note' in row ? <Text style={styles.note}>{row.note}</Text> : null}
            </View>
            <FontAwesome color="#53627A" name="angle-right" size={24} />
          </Pressable>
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
    paddingHorizontal: 24,
    paddingTop: 28,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 54,
  },
  label: {
    color: Color.black,
    fontFamily: FontFamily.poppins.semiBold,
    fontSize: 15,
    lineHeight: 22,
  },
  actionRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 64,
  },
  actionCopy: {
    flex: 1,
  },
  note: {
    color: '#9B9B9B',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 2,
  },
  dangerText: {
    color: '#FF3B0A',
  },
});
