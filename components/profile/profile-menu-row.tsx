import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';
import { useAppPreferences, useAppThemeColors } from '@/contexts/app-preferences-context';

type ProfileMenuRowProps = {
  danger?: boolean;
  icon: React.ComponentProps<typeof FontAwesome>['name'];
  onPress: () => void;
  title: string;
  value?: string;
};

export function ProfileMenuRow({ danger = false, icon, onPress, title, value }: ProfileMenuRowProps) {
  const { t } = useAppPreferences();
  const theme = useAppThemeColors();

  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.row, { borderBottomColor: theme.border }]}>
      <View style={[styles.iconCircle, { backgroundColor: theme.iconSurface }]}>
        <FontAwesome color={danger ? '#FF3B0A' : Color.primary} name={icon} size={24} />
      </View>
      <Text style={[styles.title, { color: theme.text }, danger ? styles.dangerText : undefined]}>{t(title)}</Text>
      {value ? <Text style={styles.value}>{t(value)}</Text> : null}
      <FontAwesome color={Color.primary} name="angle-right" size={28} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    borderBottomColor: '#EAF1F8',
    borderBottomWidth: 1,
    flexDirection: 'row',
    minHeight: 68,
    paddingHorizontal: 26,
  },
  iconCircle: {
    alignItems: 'center',
    backgroundColor: '#EEF6FF',
    borderRadius: 999,
    height: 46,
    justifyContent: 'center',
    width: 46,
  },
  title: {
    color: Color.black,
    flex: 1,
    fontFamily: FontFamily.poppins.semiBold,
    fontSize: 17,
    lineHeight: 24,
    marginLeft: 20,
  },
  value: {
    color: '#9EA7FF',
    fontFamily: FontFamily.poppins.medium,
    fontSize: 16,
    lineHeight: 22,
    marginRight: 12,
  },
  dangerText: {
    color: '#FF3B0A',
  },
});
