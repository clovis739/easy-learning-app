import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PageTitleHeader } from '@/components/navigation/page-title-header';
import { Color, FontFamily } from '@/constants/theme';
import { type AppLanguage, useAppPreferences, useAppThemeColors } from '@/contexts/app-preferences-context';

const languages = [
  { id: 'en' as AppLanguage, label: 'English', badge: 'EN' },
  { id: 'fr' as AppLanguage, label: 'Francais', badge: 'FR' },
] as const;

export function AppLanguageScreen() {
  const { language, setLanguage, t } = useAppPreferences();
  const theme = useAppThemeColors();

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <PageTitleHeader title="App Language" />
      <View style={styles.content}>
        {languages.map((languageOption) => {
          const isSelected = language === languageOption.id;

          return (
            <Pressable accessibilityRole="button" key={languageOption.id} onPress={() => setLanguage(languageOption.id)} style={styles.row}>
              <View style={[styles.flagBadge, languageOption.id === 'fr' ? styles.frBadge : undefined]}>
                <Text style={styles.flagText}>{languageOption.badge}</Text>
              </View>
              <Text style={[styles.label, { color: theme.text }]}>{t(languageOption.label)}</Text>
              <FontAwesome color={Color.primary} name={isSelected ? 'dot-circle-o' : 'circle-o'} size={20} />
            </Pressable>
          );
        })}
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
    paddingHorizontal: 18,
    paddingTop: 24,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: 48,
  },
  flagBadge: {
    alignItems: 'center',
    backgroundColor: '#1E3A8A',
    borderRadius: 999,
    height: 24,
    justifyContent: 'center',
    marginRight: 18,
    width: 24,
  },
  frBadge: {
    backgroundColor: '#EF4444',
  },
  flagText: {
    color: Color.white,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 9,
  },
  label: {
    color: Color.black,
    flex: 1,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 15,
    lineHeight: 22,
  },
});
