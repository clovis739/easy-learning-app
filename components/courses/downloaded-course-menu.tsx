import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';
import { useAppPreferences } from '@/contexts/app-preferences-context';

type DownloadedCourseMenuProps = {
  onDelete: () => void;
  onSettings: () => void;
  onShare: () => void;
};

export function DownloadedCourseMenu({ onDelete, onSettings, onShare }: DownloadedCourseMenuProps) {
  const { t } = useAppPreferences();

  return (
    <View style={styles.menu}>
      <Pressable accessibilityRole="button" onPress={onShare} style={styles.item}>
        <FontAwesome color="#5F6775" name="share-alt" size={20} />
        <Text style={styles.itemText}>{t('Share')}</Text>
      </Pressable>
      <Pressable accessibilityRole="button" onPress={onSettings} style={styles.item}>
        <FontAwesome color="#5F6775" name="gear" size={20} />
        <Text style={styles.itemText}>{t('Settings')}</Text>
      </Pressable>
      <Pressable accessibilityRole="button" onPress={onDelete} style={styles.item}>
        <FontAwesome color="#FF3B0A" name="trash-o" size={22} />
        <Text style={[styles.itemText, styles.deleteText]}>{t('Delete')}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  menu: {
    backgroundColor: Color.background,
    borderRadius: 6,
    elevation: 12,
    gap: 12,
    paddingHorizontal: 18,
    paddingVertical: 14,
    position: 'absolute',
    right: 34,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 18,
    top: 290,
    width: 140,
    zIndex: 6,
  },
  item: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 16,
    minHeight: 24,
  },
  itemText: {
    color: '#9B9B9B',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  deleteText: {
    color: '#FF3B0A',
  },
});
