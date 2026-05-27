import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useState } from 'react';

import { AdvertisementBanner } from '@/components/home/advertisement-banner';
import { CourseGrid } from '@/components/courses/course-grid';
import { FloatingAssistantButton } from '@/components/home/floating-assistant-button';
import { HomeHeader } from '@/components/home/home-header';
import { PastQuestionShortcut } from '@/components/home/past-question-shortcut';
import { homeLearner, pastQuestionCategories, popularCourses } from '@/constants/home';
import { Color, FontFamily } from '@/constants/theme';
import { useAppPreferences, useAppThemeColors } from '@/contexts/app-preferences-context';

export default function HomeScreen() {
  const { t } = useAppPreferences();
  const theme = useAppThemeColors();
  const [openMenuCourseId, setOpenMenuCourseId] = useState<string | null>(null);

  return (
    <View style={[styles.screen, { backgroundColor: theme.pageBackground }]}>
      <HomeHeader
        initials={homeLearner.initials}
        name={homeLearner.name}
        notificationCount={homeLearner.notificationCount}
        onNotificationsPress={() => router.push('/notifications')}
        welcomeMessage={homeLearner.welcomeMessage}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <AdvertisementBanner />

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>{t('Past questions')}</Text>
          <ScrollView
            contentContainerStyle={styles.shortcutRow}
            horizontal
            showsHorizontalScrollIndicator={false}>
            {pastQuestionCategories.map((category) => (
              <PastQuestionShortcut
                key={category.id}
                icon={category.icon}
                isActive={category.isActive}
                onPress={() => {
                  router.push({
                    pathname: '/past-question',
                    params: { categoryId: category.id, title: category.title },
                  });
                }}
                title={category.title}
              />
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>{t('Popular courses')}</Text>
            <Text onPress={() => router.push('/courses')} style={styles.viewAll}>
              {t('View All')}
            </Text>
          </View>
          <CourseGrid
            courses={popularCourses}
            menuCourseId={openMenuCourseId}
            onDownloadComplete={() => router.push('/downloads')}
            onMenuCourseChange={setOpenMenuCourseId}
            style={styles.courseGrid}
          />
        </View>
      </ScrollView>

      <FloatingAssistantButton onPress={() => router.push('/chatbot')} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#F4F7FB',
    flex: 1,
  },
  content: {
    paddingBottom: 120,
    paddingHorizontal: 24,
  },
  section: {
    marginTop: 32,
  },
  sectionTitle: {
    color: Color.boldText,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 21,
    lineHeight: 30,
  },
  shortcutRow: {
    gap: 8,
    marginTop: 24,
    paddingRight: 12,
  },
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  viewAll: {
    color: Color.primary,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 18,
    lineHeight: 26,
  },
  courseGrid: {
    marginTop: 24,
  },
});
