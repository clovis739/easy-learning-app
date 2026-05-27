import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { PageTitleHeader } from '@/components/navigation/page-title-header';
import { contactOptions } from '@/constants/profile';
import { Color, FontFamily } from '@/constants/theme';
import { useAppPreferences, useAppThemeColors } from '@/contexts/app-preferences-context';

export function ContactUsScreen() {
  const { t } = useAppPreferences();
  const theme = useAppThemeColors();

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <PageTitleHeader title="Contact Us" />
      <View style={styles.content}>
        {contactOptions.map((option) => (
          <Pressable
            accessibilityRole="button"
            key={option.id}
            onPress={() => Linking.openURL('https://easylearning.example/contact')}
            style={styles.contactRow}>
            <FontAwesome color="#1F45B8" name={option.icon} size={20} />
            <Text style={[styles.label, { color: theme.text }]}>{t(option.label)}</Text>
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
    gap: 10,
    paddingHorizontal: 30,
    paddingTop: 34,
  },
  contactRow: {
    alignItems: 'center',
    backgroundColor: '#F7F7F7',
    borderRadius: 16,
    flexDirection: 'row',
    gap: 22,
    height: 60,
    paddingHorizontal: 22,
  },
  label: {
    color: Color.black,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 15,
    lineHeight: 22,
  },
});
