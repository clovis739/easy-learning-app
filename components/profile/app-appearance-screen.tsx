import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from 'expo-router';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

import { PageTitleHeader } from '@/components/navigation/page-title-header';
import { Color, FontFamily } from '@/constants/theme';
import { type AppThemeMode, useAppPreferences, useAppThemeColors } from '@/contexts/app-preferences-context';

const themeOptions: { id: AppThemeMode; label: string }[] = [
  { id: 'system', label: 'Default' },
  { id: 'dark', label: 'Dark mode' },
  { id: 'light', label: 'Light mode' },
];

export function AppAppearanceScreen() {
  const { setThemeMode, t, themeLabel, themeMode } = useAppPreferences();
  const theme = useAppThemeColors();
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [pendingTheme, setPendingTheme] = useState<AppThemeMode>(themeMode);

  function openThemeModal() {
    setPendingTheme(themeMode);
    setIsThemeOpen(true);
  }

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <PageTitleHeader title="App Appearance" />
      <View style={styles.content}>
        <Pressable accessibilityRole="button" onPress={openThemeModal} style={styles.row}>
          <Text style={[styles.label, { color: theme.text }]}>{t('Theme')}</Text>
          <Text style={styles.value}>{t(themeLabel)}</Text>
          <FontAwesome color="#53627A" name="angle-right" size={26} />
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => router.push('/app-language')} style={styles.row}>
          <Text style={[styles.label, { color: theme.text }]}>{t('App Language')}</Text>
          <FontAwesome color="#53627A" name="angle-right" size={26} />
        </Pressable>
      </View>

      <Modal animationType="slide" onRequestClose={() => setIsThemeOpen(false)} transparent visible={isThemeOpen}>
        <View style={styles.modalBackdrop}>
          <View style={[styles.sheet, { backgroundColor: theme.background }]}>
            <Text style={[styles.sheetTitle, { color: theme.text }]}>{t('Choose Theme')}</Text>
            {themeOptions.map((option) => (
              <Pressable accessibilityRole="button" key={option.id} onPress={() => setPendingTheme(option.id)} style={styles.optionRow}>
                <Text style={[styles.optionText, { color: theme.text }]}>{t(option.label)}</Text>
                <FontAwesome color={Color.primary} name={pendingTheme === option.id ? 'dot-circle-o' : 'circle-o'} size={22} />
              </Pressable>
            ))}
            <View style={styles.actions}>
              <Pressable accessibilityRole="button" onPress={() => setIsThemeOpen(false)} style={styles.cancelButton}>
                <Text style={styles.cancelText}>{t('Cancel')}</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setThemeMode(pendingTheme);
                  setIsThemeOpen(false);
                }}
                style={styles.okButton}>
                <Text style={styles.okText}>{t('Ok')}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: Color.background,
    flex: 1,
  },
  content: {
    paddingHorizontal: 30,
    paddingTop: 32,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 70,
  },
  label: {
    color: Color.black,
    fontFamily: FontFamily.poppins.semiBold,
    fontSize: 16,
    lineHeight: 24,
  },
  value: {
    color: '#9EA7FF',
    fontFamily: FontFamily.poppins.medium,
    fontSize: 14,
    lineHeight: 20,
    marginRight: 12,
  },
  modalBackdrop: {
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Color.background,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingBottom: 46,
    paddingHorizontal: 28,
    paddingTop: 36,
  },
  sheetTitle: {
    color: Color.black,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 21,
    lineHeight: 30,
    marginBottom: 34,
    textAlign: 'center',
  },
  optionRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 48,
    paddingHorizontal: 24,
  },
  optionText: {
    color: Color.black,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 16,
    lineHeight: 24,
  },
  actions: {
    flexDirection: 'row',
    gap: 28,
    marginTop: 34,
  },
  cancelButton: {
    alignItems: 'center',
    borderColor: Color.primary,
    borderRadius: 999,
    borderWidth: 1,
    flex: 1,
    height: 48,
    justifyContent: 'center',
  },
  cancelText: {
    color: Color.primary,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 16,
  },
  okButton: {
    alignItems: 'center',
    backgroundColor: Color.primary,
    borderRadius: 999,
    flex: 1,
    height: 48,
    justifyContent: 'center',
  },
  okText: {
    color: Color.white,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 16,
  },
});
