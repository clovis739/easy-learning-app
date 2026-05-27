import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PageTitleHeader } from '@/components/navigation/page-title-header';
import { helpOptions } from '@/constants/profile';
import { Color, FontFamily } from '@/constants/theme';
import { useAppPreferences, useAppThemeColors } from '@/contexts/app-preferences-context';

const helpRoutes: Record<string, Href> = {
  FAQ: '/faq',
  'About Us': '/about-us',
  'Privacy policies': '/privacy-policies',
  'Contact Us': '/contact-chat',
  'Terms & Conditions': '/terms-conditions',
};

export function HelpSupportScreen() {
  const { t } = useAppPreferences();
  const theme = useAppThemeColors();

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <PageTitleHeader title="Help & Support" />
      <View style={styles.content}>
        {helpOptions.map((item) => (
          <Pressable
            accessibilityRole="button"
            key={item}
            onPress={() => router.push(helpRoutes[item])}
            style={styles.row}>
            <Text style={[styles.label, { color: theme.text }]}>{t(item)}</Text>
            <FontAwesome color={Color.primary} name="angle-right" size={28} />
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
    paddingHorizontal: 36,
    paddingTop: 54,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 50,
  },
  label: {
    color: Color.black,
    fontFamily: FontFamily.poppins.semiBold,
    fontSize: 15,
    lineHeight: 22,
  },
});
