import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from 'expo-router';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

import { PageTitleHeader } from '@/components/navigation/page-title-header';
import { Color, FontFamily } from '@/constants/theme';

const themeOptions = ['Default', 'Dark mode', 'Light mode'] as const;

export function AppAppearanceScreen() {
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState<(typeof themeOptions)[number]>('Default');
  const [pendingTheme, setPendingTheme] = useState(selectedTheme);

  function openThemeModal() {
    setPendingTheme(selectedTheme);
    setIsThemeOpen(true);
  }

  return (
    <View style={styles.screen}>
      <PageTitleHeader title="App Appearance" />
      <View style={styles.content}>
        <Pressable accessibilityRole="button" onPress={openThemeModal} style={styles.row}>
          <Text style={styles.label}>Theme</Text>
          <FontAwesome color="#53627A" name="angle-right" size={26} />
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => router.push('/app-language')} style={styles.row}>
          <Text style={styles.label}>App Language</Text>
          <FontAwesome color="#53627A" name="angle-right" size={26} />
        </Pressable>
      </View>

      <Modal animationType="slide" onRequestClose={() => setIsThemeOpen(false)} transparent visible={isThemeOpen}>
        <View style={styles.modalBackdrop}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Choose Theme</Text>
            {themeOptions.map((option) => (
              <Pressable accessibilityRole="button" key={option} onPress={() => setPendingTheme(option)} style={styles.optionRow}>
                <Text style={styles.optionText}>{option}</Text>
                <FontAwesome color={Color.primary} name={pendingTheme === option ? 'dot-circle-o' : 'circle-o'} size={22} />
              </Pressable>
            ))}
            <View style={styles.actions}>
              <Pressable accessibilityRole="button" onPress={() => setIsThemeOpen(false)} style={styles.cancelButton}>
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setSelectedTheme(pendingTheme);
                  setIsThemeOpen(false);
                }}
                style={styles.okButton}>
                <Text style={styles.okText}>Ok</Text>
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
