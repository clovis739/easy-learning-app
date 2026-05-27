import { Pressable, StyleSheet, Text, View } from 'react-native';

import { courseContentTabs, type CourseContentTab } from '@/constants/course-content';
import { Color, FontFamily } from '@/constants/theme';
import { useAppPreferences } from '@/contexts/app-preferences-context';

type CourseContentTabsProps = {
  activeTab: CourseContentTab;
  onTabChange: (tab: CourseContentTab) => void;
};

export function CourseContentTabs({ activeTab, onTabChange }: CourseContentTabsProps) {
  const { t } = useAppPreferences();

  return (
    <View style={styles.row}>
      {courseContentTabs.map((tab) => {
        const isActive = tab.key === activeTab;

        return (
          <Pressable
            accessibilityRole="button"
            key={tab.key}
            onPress={() => onTabChange(tab.key)}
            style={[styles.tab, isActive ? styles.activeTab : undefined]}>
            <Text style={[styles.label, isActive ? styles.activeLabel : undefined]}>{t(tab.label)}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 24,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  tab: {
    alignItems: 'center',
    borderColor: Color.primary,
    borderRadius: 999,
    borderWidth: 1,
    flex: 1,
    height: 28,
    justifyContent: 'center',
  },
  activeTab: {
    backgroundColor: Color.primary,
  },
  label: {
    color: Color.primary,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 11,
    lineHeight: 16,
  },
  activeLabel: {
    color: Color.white,
  },
});
