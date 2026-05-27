import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Color, FontFamily } from '@/constants/theme';
import { useAppPreferences, useAppThemeColors } from '@/contexts/app-preferences-context';

type PageTitleHeaderProps = {
  title: string;
};

export function PageTitleHeader({ title }: PageTitleHeaderProps) {
  const insets = useSafeAreaInsets();
  const { t } = useAppPreferences();
  const theme = useAppThemeColors();

  return (
    <View style={[styles.header, { backgroundColor: theme.background, paddingTop: insets.top + 30 }]}>
      <Pressable accessibilityLabel="Go back" accessibilityRole="button" onPress={() => router.back()} style={styles.backButton}>
        <FontAwesome color={Color.white} name="long-arrow-left" size={10} />
      </Pressable>

      <Text numberOfLines={1} style={[styles.title, { color: theme.text }]}>
        {t(title)}
      </Text>

      <View style={styles.rightSpacer} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    backgroundColor: Color.background,
    elevation: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 24,
    paddingHorizontal: 24,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    zIndex: 2,
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: Color.primary,
    borderRadius: 999,
    height: 26,
    justifyContent: 'center',
    width: 26,
  },
  title: {
    color: Color.black,
    flex: 1,
    fontFamily: FontFamily.poppins.semiBold,
    fontSize: 21,
    lineHeight: 30,
    paddingHorizontal: 18,
    textAlign: 'center',
  },
  rightSpacer: {
    height: 26,
    width: 26,
  },
});
